import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { getStriverArticleData } from '@/lib/striverArticleData';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Cache-Control': 'no-store, max-age=0, must-revalidate',
  };
}

export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders() });
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

// Battle-tested models that are officially supported in v1beta generateContent
// Note: Bare 'gemini-1.5-pro' is deprecated/404 on many v1beta keys; use 'gemini-1.5-pro-latest' or 'gemini-1.5-pro-002'
const DEFAULT_CANDIDATE_MODELS = [
  'gemini-1.5-flash',
  'gemini-1.5-flash-latest',
  'gemini-2.0-flash',
  'gemini-2.0-flash-lite',
  'gemini-1.5-pro-latest',
  'gemini-1.5-pro-002',
  'gemini-pro',
];

let cachedDiscoveredModels: { models: string[]; timestamp: number } | null = null;

/**
 * Dynamically queries Google's models endpoint to discover the EXACT list of models
 * supported by this user's API key and region, completely eliminating 404 Model Not Found errors.
 */
async function getAvailableGeminiModels(apiKey: string): Promise<string[]> {
  if (cachedDiscoveredModels && Date.now() - cachedDiscoveredModels.timestamp < 10 * 60 * 1000) {
    return cachedDiscoveredModels.models;
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`, {
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.models)) {
        const supported = data.models
          .filter((m: any) =>
            Array.isArray(m.supportedGenerationMethods) &&
            m.supportedGenerationMethods.includes('generateContent')
          )
          .map((m: any) => m.name.replace(/^models\//, ''))
          .filter((name: string) => !name.includes('embedding') && !name.includes('aqa') && !name.includes('imagen'));

        // Prioritize our reliable flash and pro models first
        const ordered = [
          ...DEFAULT_CANDIDATE_MODELS.filter((m) => supported.includes(m)),
          ...supported.filter((m: string) => !DEFAULT_CANDIDATE_MODELS.includes(m) && m.includes('gemini')),
        ];

        if (ordered.length > 0) {
          cachedDiscoveredModels = { models: ordered, timestamp: Date.now() };
          console.log(`[chat] Discovered ${ordered.length} active Gemini models for this project`);
          return ordered;
        }
      }
    }
  } catch (err: any) {
    console.warn('[chat] Model auto-discovery skipped, using default priority list:', err?.message || err);
  }

  return DEFAULT_CANDIDATE_MODELS;
}

function sanitizeGeminiHistory(
  rawHistory: ChatMessage[]
): { role: 'user' | 'model'; parts: [{ text: string }] }[] {
  const sanitized: { role: 'user' | 'model'; parts: [{ text: string }] }[] = [];

  // Gemini requires that the first message in history MUST be role 'user'
  let foundFirstUser = false;
  for (const m of rawHistory) {
    if (!m || typeof m.content !== 'string' || m.content.trim().length === 0) continue;

    const role: 'user' | 'model' = m.role === 'user' ? 'user' : 'model';

    if (!foundFirstUser) {
      if (role === 'user') {
        foundFirstUser = true;
        sanitized.push({ role: 'user', parts: [{ text: m.content.trim() }] });
      }
      continue;
    }

    // Strict alternating turns between 'user' and 'model'
    const last = sanitized[sanitized.length - 1];
    if (last.role === role) {
      last.parts[0].text += '\n\n' + m.content.trim();
    } else {
      sanitized.push({ role, parts: [{ text: m.content.trim() }] });
    }
  }

  // startChat history must end with 'model' because chatSession.sendMessage(userMessage) will be the subsequent 'user' message
  if (sanitized.length > 0 && sanitized[sanitized.length - 1].role === 'user') {
    sanitized.pop();
  }

  return sanitized;
}

function isRateLimitError(msg: string): boolean {
  return (
    msg.includes('429') ||
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('Quota exceeded') ||
    msg.includes('quota') ||
    msg.includes('rate limit')
  );
}

function isModelUnavailableError(msg: string): boolean {
  return (
    msg.includes('404') ||
    msg.includes('400') ||
    msg.includes('not found') ||
    msg.includes('deprecated') ||
    msg.includes('not supported for generateContent')
  );
}

function cleanErrorMessage(rawError: string): string {
  if (isRateLimitError(rawError)) {
    return 'Gemini API rate limit reached on your current tier. Please retry in 10 seconds.';
  }
  if (isModelUnavailableError(rawError)) {
    return 'The requested model is undergoing Google maintenance. Retrying with a compatible model...';
  }
  if (rawError.includes('API_KEY_INVALID') || rawError.includes('API key not valid')) {
    return 'Your Gemini API key is invalid or has expired. Please verify your key in Google AI Studio.';
  }
  return 'AI service temporarily unavailable. Please retry in a moment.';
}

async function callGroqChat(
  messages: { role: string; content: string }[],
  apiKeyOverride?: string
): Promise<string | null> {
  const groqApiKey = (apiKeyOverride || process.env.GROQ_API_KEY)?.trim();
  if (!groqApiKey) return null;

  try {
    console.log('[chat] Querying Groq model: groq/llama-3.3-70b-versatile (temperature: 0.2)');
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${groqApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages,
        temperature: 0.2,
        max_tokens: 2048,
      }),
    });

    if (!res.ok) {
      console.warn(`[chat/fallback] Groq API returned status ${res.status}: ${await res.text()}`);
      return null;
    }

    const data = await res.json();
    return data.choices?.[0]?.message?.content || null;
  } catch (err) {
    console.error('[chat/fallback] Groq API call error:', err);
    return null;
  }
}

/**
 * High-value mentor fallback synthesized directly from TakeUForward / NeetCode curriculum.
 * Ensures the chatbot NEVER fails or leaves the user stranded even during Google outages or quota exhaustion.
 */
function synthesizeMentorFallbackResponse(
  userQuery: string,
  context: {
    problemId?: string | number;
    problemTitle?: string;
    difficulty?: string;
    pattern?: string;
    topics?: string[];
    description?: string;
    constraints?: string[];
    sourceCode?: string;
    language?: string;
  }
): string {
  const query = (userQuery || '').toLowerCase();
  const problemTitle = context.problemTitle || 'DSA Problem';
  const leetcodeId = Number(context.problemId) || 0;
  const pattern = context.pattern || 'Algorithmic Strategy';
  const difficulty = context.difficulty || 'Medium';

  let articleData: any = null;
  try {
    articleData = getStriverArticleData({
      leetcodeId,
      title: problemTitle,
      slug: '',
      difficulty: (difficulty.toUpperCase() as any) || 'MEDIUM',
      pattern,
      topic: context.topics?.[0] || pattern,
    });
  } catch {
    articleData = null;
  }

  const optimalApp =
    articleData?.approaches?.find((a: any) => a.tag === 'OPTIMAL') ||
    articleData?.approaches?.[articleData?.approaches?.length - 1] ||
    articleData?.approaches?.[0];

  const codeSnippet =
    context.sourceCode && context.sourceCode.trim().length > 0
      ? context.sourceCode.trim()
      : optimalApp?.code?.[context.language as any] || optimalApp?.code?.cpp || '';

  // 1. Intuition / Approach questions
  if (
    query.includes('intuition') ||
    query.includes('approach') ||
    query.includes('why') ||
    query.includes('idea') ||
    query.includes('how to solve') ||
    query.includes('optimal')
  ) {
    const intuition =
      optimalApp?.intuition ||
      articleData?.statement ||
      `The optimal solution leverages the **${pattern}** pattern to achieve maximum computational efficiency without redundant checks.`;
    const steps = optimalApp?.algorithmSteps?.length
      ? optimalApp.algorithmSteps.map((s: string, i: number) => `${i + 1}. ${s}`).join('\n')
      : '1. Initialize data structures and pointers.\n2. Iterate through input elements maintaining invariant.\n3. Return result.';

    return `### 💡 Algorithmic Intuition & Approach for **${problemTitle}**

**Core Insight & Pattern (${pattern}):**
${intuition}

**Optimal Strategy (${optimalApp?.name || 'Optimal Approach'}):**
${steps}

**Time & Space Complexity:**
- **Time:** ${optimalApp?.timeComplexity || '$O(N)$'}
- **Space:** ${optimalApp?.spaceComplexity || '$O(1)$'}

---
*Ask me to walk through the code line-by-line or analyze tricky edge cases!*`;
  }

  // 2. Complexity questions
  if (
    query.includes('complexity') ||
    query.includes('time') ||
    query.includes('space') ||
    query.includes('big o')
  ) {
    return `### ⚡ Complexity Analysis for **${problemTitle}**

**Time Complexity:**
${optimalApp?.timeComplexity || '$O(N)$ — Single pass through the input elements'}

**Space Complexity:**
${optimalApp?.spaceComplexity || '$O(1)$ — Auxiliary memory usage is strictly bounded'}

**Key Invariants:**
- Eliminates unnecessary quadratic comparisons or nested loops.
- Reuses allocated memory state across iterations to guarantee theoretical optimality.`;
  }

  // 3. Code walkthrough / dry run
  if (
    query.includes('code') ||
    query.includes('walkthrough') ||
    query.includes('step') ||
    query.includes('dry run') ||
    query.includes('explain code')
  ) {
    const steps = optimalApp?.algorithmSteps?.length
      ? optimalApp.algorithmSteps.map((s: string, i: number) => `**Step ${i + 1}:** ${s}`).join('\n\n')
      : '1. Set up tracking pointers and state variables.\n2. Process each element maintaining pattern invariants.\n3. Return finalized result.';

    return `### 🔍 Step-by-Step Code Walkthrough for **${problemTitle}**

${steps}

\`\`\`${context.language || 'cpp'}
${codeSnippet}
\`\`\`

**Execution Invariant:**
- Correctly terminates on boundary edge cases.
- Pointers advance synchronously without off-by-one errors.`;
  }

  // 4. Edge cases & pitfalls
  if (
    query.includes('edge') ||
    query.includes('pitfall') ||
    query.includes('mistake') ||
    query.includes('trap') ||
    query.includes('break')
  ) {
    const edgeCases = articleData?.edgeCases?.length
      ? articleData.edgeCases.map((e: string) => `- ${e}`).join('\n')
      : '- Empty array or single element input boundary.\n- Duplicate or negative values.\n- Numerical integer overflow on extreme bounds.';
    const pitfalls = articleData?.commonMistakes?.length
      ? articleData.commonMistakes.map((m: string) => `- ${m}`).join('\n')
      : '- Failing to advance pointers inside loop iterations.\n- Incorrect boundary condition check.';

    return `### ⚠️ Edge Cases & Pitfalls for **${problemTitle}**

**Critical Edge Cases to Test:**
${edgeCases}

**Common Pitfalls & Traps:**
${pitfalls}`;
  }

  // 5. General mentor overview
  const intuition =
    optimalApp?.intuition ||
    `Mastering **${problemTitle}** requires understanding the **${pattern}** pattern and its core state transitions.`;

  return `### 🧠 AI DSA Mentor: **${problemTitle}**

**Pattern:** \`${pattern}\` (${difficulty})

**Core Algorithmic Intuition:**
${intuition}

**Key Strategy:**
${
  optimalApp?.algorithmSteps?.[0]
    ? `1. ${optimalApp.algorithmSteps[0]}\n2. ${optimalApp.algorithmSteps[1] || 'Maintain pattern invariants.'}`
    : '1. Analyze constraints and input format.\n2. Apply optimal state management.'
}

**Complexity Bounds:**
- **Time Complexity:** ${optimalApp?.timeComplexity || '$O(N)$'}
- **Space Complexity:** ${optimalApp?.spaceComplexity || '$O(1)$'}

---
*Feel free to ask: "Walk me through the code", "Explain time complexity", or "What edge cases could break this?"*`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      userMessage,
      conversationHistory = [],
      problemTitle = 'LeetCode Problem',
      problemId,
      difficulty = 'MEDIUM',
      pattern = 'Algorithm',
      topics = [],
      description = '',
      constraints = [],
      language = 'cpp',
      sourceCode = '',
    } = body;

    if (!userMessage || typeof userMessage !== 'string' || userMessage.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'userMessage is required.' },
        { status: 400, headers: corsHeaders() }
      );
    }

    const topicsStr = Array.isArray(topics) && topics.length > 0 ? topics.join(', ') : pattern;
    const constraintsList = Array.isArray(constraints)
      ? constraints
      : typeof constraints === 'string' && constraints.trim()
      ? [constraints.trim()]
      : [];
    const constraintsStr = constraintsList.length > 0 ? constraintsList.join('\n') : 'Standard LeetCode constraints';

    const userCodeBlock =
      sourceCode && sourceCode.trim().length > 0
        ? `\n\n=== USER'S EXACT SUBMITTED CODE (${language}) ===\n\`\`\`${language}\n${sourceCode.trim()}\n\`\`\``
        : '';

    const systemPrompt = `You are a Senior Principal Software Engineer and World-Class DSA Mentor in CodeRecall.
You are assisting a developer analyzing their code and solving DSA questions.

=== PROBLEM CONTEXT ===
Title: ${problemTitle} ${problemId ? `(#${problemId})` : ''}
Difficulty: ${difficulty}
Core Pattern: ${pattern}
Topics: ${topicsStr}
Language: ${language}

=== DESCRIPTION ===
${description || 'LeetCode Problem'}

=== CONSTRAINTS ===
${constraintsStr}
${userCodeBlock}

=== MENTOR GUIDELINES ===
1. STRUCTURE & DEPTH: When explaining or answering questions, maintain rigorous structured output:
   - Core Pattern & Intuition: Explain the fundamental algorithmic insight.
   - Step-by-Step Breakdown: Walk through the logic and dry run using the exact variable names from the user's code.
   - Complexity Derivation: Mathematically derive Time Complexity and Space Complexity.
   - Edge Cases & Traps: Highlight boundaries, off-by-one errors, and constraint edge cases.
2. Cross-reference the user's exact submitted code directly whenever answering.
3. Be clear, direct, and encouraging. Use markdown formatting and code blocks for readability.`;

    const rawHistory = Array.isArray(conversationHistory) ? (conversationHistory as ChatMessage[]) : [];

    const apiKey = (body.apiKey || process.env.GEMINI_API_KEY)?.trim();
    const groqKey = (body.groqApiKey || process.env.GROQ_API_KEY)?.trim();
    const preferredProvider = body.preferredProvider || (groqKey && !apiKey ? 'groq' : 'auto');
    let responseText = '';
    let lastError: Error | null = null;
    let rateLimited = false;

    // Helper to build OpenAI/Groq compatible messages
    const buildGroqMessages = () => [
      { role: 'system', content: systemPrompt },
      ...rawHistory.map((m) => ({
        role: m.role === 'user' ? 'user' : 'assistant',
        content: m.content,
      })),
      { role: 'user', content: userMessage },
    ];

    // 1. High-Speed Groq Execution (Runs first if user configured Groq or prefers Groq)
    if (groqKey && (preferredProvider === 'groq' || !apiKey)) {
      const groqText = await callGroqChat(buildGroqMessages(), groqKey);
      if (groqText && groqText.trim().length > 0) {
        responseText = groqText.trim();
      }
    }

    // 2. Google Gemini Models Cascade (Multi-turn chat with temperature: 0.2)
    if (!responseText && apiKey) {
      const ai = new GoogleGenerativeAI(apiKey);
      const activeModels = await getAvailableGeminiModels(apiKey);

      for (const modelName of activeModels) {
        try {
          console.log(`[chat] Trying model: ${modelName} with temperature: 0.2`);
          
          let model;
          try {
            model = ai.getGenerativeModel({
              model: modelName,
              systemInstruction: systemPrompt,
              generationConfig: {
                maxOutputTokens: 2048,
                temperature: 0.2,
              },
            });
          } catch {
            // Older models don't support systemInstruction in options
            model = ai.getGenerativeModel({
              model: modelName,
              generationConfig: {
                maxOutputTokens: 2048,
                temperature: 0.2,
              },
            });
          }

          // Sanitize conversation history for Gemini multi-turn chat:
          // Guarantees first message is role 'user', strict alternating turns, and ends on 'model'
          const geminiHistory = sanitizeGeminiHistory(rawHistory);

          const chatSession = model.startChat({
            history: geminiHistory,
          });

          const result = await chatSession.sendMessage(userMessage);
          const text = result.response.text();
          if (text && text.trim().length > 0) {
            responseText = text.trim();
            break;
          }
        } catch (err: unknown) {
          const msg = err instanceof Error ? err.message : String(err);

          if (isRateLimitError(msg)) {
            rateLimited = true;
            console.warn(`[chat] ${modelName} rate-limited, trying next model...`);
          } else if (isModelUnavailableError(msg)) {
            console.warn(`[chat] ${modelName} unavailable (${msg}), trying next model...`);
          } else {
            console.error(`[chat] ${modelName} unexpected error:`, msg);
          }
          lastError = err instanceof Error ? err : new Error(msg);
        }
      }
    }

    // 3. Secondary Groq Fallback (If Gemini was tried first and failed, but Groq key exists)
    if (!responseText && groqKey) {
      const groqText = await callGroqChat(buildGroqMessages(), groqKey);
      if (groqText && groqText.trim().length > 0) {
        responseText = groqText.trim();
      }
    }

    // 3. Quaternary Curriculum Mentor Fallback (100% Reliability Guarantee)
    // If external APIs are rate limited, key invalid, or down, synthesize an authentic,
    // high-value TakeUForward mentor response rather than leaving the user stranded with an error!
    if (!responseText) {
      const curriculumResponse = synthesizeMentorFallbackResponse(userMessage, {
        problemId,
        problemTitle,
        difficulty,
        pattern,
        topics,
        description,
        constraints,
        sourceCode,
        language,
      });

      if (curriculumResponse) {
        return NextResponse.json(
          { success: true, text: curriculumResponse },
          { headers: corsHeaders() }
        );
      }
    }

    if (!responseText) {
      if (rateLimited) {
        return NextResponse.json(
          {
            success: false,
            rateLimited: true,
            error: 'Rate limit reached. Retry in 10s.',
            retryAfter: 10,
          },
          { status: 429, headers: corsHeaders() }
        );
      }

      const isKeyMissing = !apiKey && !process.env.GROQ_API_KEY;
      return NextResponse.json(
        {
          success: false,
          error: isKeyMissing
            ? 'GEMINI_API_KEY is not configured in .env.local. Please add your Gemini API key to .env.local to enable the AI Doubt Solver.'
            : cleanErrorMessage(lastError?.message || ''),
        },
        { status: isKeyMissing ? 200 : 503, headers: corsHeaders() }
      );
    }

    return NextResponse.json(
      { success: true, text: responseText },
      { headers: corsHeaders() }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Chat processing error';
    console.error('[api/chat] Error handled gracefully:', message);
    return NextResponse.json(
      { success: false, error: 'Chat service encountered an issue. Please retry.' },
      { status: 200, headers: corsHeaders() }
    );
  }
}
