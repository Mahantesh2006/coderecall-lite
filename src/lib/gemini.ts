import { GoogleGenerativeAI } from '@google/generative-ai';
import { isCodeStub } from './problemLibrary';

export interface CodeWalkthroughStep {
  step: number;
  snippet: string;
  purpose: string;
  whyNeeded: string;
}

export interface GeminiExplanationResponse {
  intuition: string;
  bruteForce?: string;
  betterApproach?: string;
  optimalSolution?: string;
  dryRun?: string;
  strategy: string[];
  timeComplexity: string;
  spaceComplexity: string;
  edgeCases: string[];
  commonMistakes?: string[];
  keyLearningPoints?: string[];
  patternRecognition?: string;
  interviewDiscussion?: string;
  codeWalkthrough?: CodeWalkthroughStep[];
  solutionCode?: {
    python?: string;
    typescript?: string;
    java?: string;
    cpp?: string;
    [key: string]: unknown;
  };
}

function sanitizeDryRun(dryRun: string | undefined): string | undefined {
  if (!dryRun || typeof dryRun !== 'string') return undefined;
  const badPatterns = [
    /^\s*(public|private|protected)\s*:/m,
    /^\s*class\s+\w+/m,
    /^\s*vector\s*</m,
    /^\s*#include/m,
    /^\s*using namespace/m,
    /^\s*def\s+\w+\s*\(/m,
    /Trace the first example:\s*Step 1:\s*`public:`/,
  ];
  if (badPatterns.some(p => p.test(dryRun))) {
    return undefined;
  }
  return dryRun.trim();
}

function cleanJsonText(rawText: string): string {
  let cleaned = rawText.trim();
  if (cleaned.startsWith('```json')) {
    cleaned = cleaned.replace(/^```json\s*/, '').replace(/\s*```$/, '');
  } else if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```\s*/, '').replace(/\s*```$/, '');
  }
  return cleaned.trim();
}

function formatCodeWalkthroughToMarkdown(steps: CodeWalkthroughStep[]): string {
  if (!Array.isArray(steps) || steps.length === 0) return '';
  return steps
    .map(
      (s) =>
        `**Step ${s.step}** (\`${s.snippet}\`)\n- **Purpose**: ${s.purpose}\n- **Why Needed**: ${s.whyNeeded}`
    )
    .join('\n\n');
}

/**
 * Call Groq API as tertiary fallback model (llama-3.3-70b-versatile)
 */
async function callGroqFallback(prompt: string, isSQLCode = false): Promise<GeminiExplanationResponse | null> {
  const groqApiKey = process.env.GROQ_API_KEY?.trim();
  if (!groqApiKey) return null;

  try {
    console.log('[ai/fallback] Querying tertiary model: groq/llama-3.3-70b-versatile');
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${groqApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'system',
            content: isSQLCode
              ? 'You are an expert SQL and database engineer. Explain the submitted SQL query in detail. Output strictly valid JSON without markdown wrapping.'
              : 'You are an expert DSA mentor. Output strictly valid JSON without markdown wrapping.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.2,
        response_format: { type: 'json_object' },
      }),
    });

    if (!res.ok) {
      console.warn(`[ai/fallback] Groq API returned status ${res.status}: ${await res.text()}`);
      return null;
    }

    const data = await res.json();
    const content = data.choices?.[0]?.message?.content;
    if (!content) return null;

    const parsed = JSON.parse(cleanJsonText(content)) as GeminiExplanationResponse;
    if (parsed) {
      parsed.dryRun = sanitizeDryRun(parsed.dryRun);
    }
    return parsed;
  } catch (err) {
    console.warn('[ai/fallback] Groq fallback failed:', err);
    return null;
  }
}

export interface GenerateExplanationParams {
  title: string;
  problemId?: number | string;
  difficulty?: string;
  code?: string;
  language?: string;
  description?: string;
  constraints?: string[] | string;
  topics?: string[];
  pattern?: string;
  apiKey?: string;
}

export async function generateGeminiExplanation(
  params: GenerateExplanationParams
): Promise<GeminiExplanationResponse> {
  const sourceCode = params.code?.trim() || '';
  const hasUserCode = Boolean(sourceCode && sourceCode.length > 10 && !isCodeStub(sourceCode));

  const lang = (params.language || 'cpp').toLowerCase();
  const topicsStr = params.topics && params.topics.length > 0 ? params.topics.join(', ') : 'Data Structures & Algorithms';
  const patternStr = params.pattern || (params.topics?.[0]) || 'Algorithm';

  const constraintsList: string[] = Array.isArray(params.constraints)
    ? params.constraints
    : typeof params.constraints === 'string' && params.constraints.trim()
    ? [params.constraints.trim()]
    : [];

  const constraintsText = constraintsList.length > 0
    ? constraintsList.map((c) => `- ${c}`).join('\n')
    : 'Standard LeetCode problem constraints.';

  const codeSection = hasUserCode
    ? `=== THIS IS THE SUBMITTED CODE YOU MUST EXPLAIN ===
Language: ${lang}
\`\`\`${lang}
${sourceCode}
\`\`\``
    : `=== NOTE ON CODE ===
User has not yet provided custom code. You MUST provide the optimal, idiomatic solution in ${lang} in the "solutionCode.${lang}" field and explain it step-by-step.`;

  const prompt = `You are a Principal Software Engineer explaining how this LeetCode problem is solved optimally, in plain English that any developer can follow.

${codeSection}

=== PROBLEM CONTEXT ===
Title: ${params.title} (LeetCode #${params.problemId || 'N/A'}, ${params.difficulty || 'MEDIUM'})
Pattern: ${patternStr}
Topics: ${topicsStr}
Description:
${params.description || '(See problem title above)'}

Constraints:
${constraintsText}

=== YOUR TASK ===
Explain the optimal solution for this problem in detail. Every field in your JSON response MUST reference actual variable names, function names, loop structures, and return values from the code — NOT generic placeholder text. Do NOT hallucinate; stick strictly to standard LeetCode specifications for "${params.title}".

CRITICAL RULES — violating any of these will make the response useless:
1. "strategy" steps MUST mention actual variable names from the code (e.g. \`left\`, \`right\`, \`res\`, \`dp\`, \`map\`, \`r\`, \`c\`, \`q\`). NEVER write generic steps like "Initialize tracking variables" or "Apply Array pattern logic".
2. "intuition" MUST explain the KEY INSIGHT specific to this problem and pattern (${patternStr}) — what makes this approach smarter than brute force.
3. "dryRun" MUST trace the algorithm step-by-step on Example 1 from the problem using concrete variable states and values across line breaks:
   - For Arrays / Two Pointers: trace pointer indices and values (e.g. \`left=0(val=1), right=8(val=7), area=49\`).
   - For Matrix / Grid / DFS / BFS (e.g. Flood Fill, Islands): trace cell coordinates and values (e.g. \`Start at (1,1) with oldColor=1 -> fill with 2 -> visit neighbor (0,1)...\`).
   - For Trees: trace node values and recursive calls (e.g. \`visit node 4 -> recurse left child 2 -> recurse right child 7\`).
   - For DP: trace table/memo states (e.g. \`dp[0]=1, dp[1]=2, dp[2]=3\`).
   - For Stack / Monotonic Stack: trace stack elements pushed and popped.
   CRITICAL: NEVER output raw code lines, language keywords (such as \`public:\`, \`class\`, \`vector\`), or placeholder text in "dryRun". It MUST be a readable simulation of the data values.
4. "codeWalkthrough" MUST quote exact snippets from the submitted code above, not invented pseudocode.
5. DO NOT include step numbers (1., 2., etc.) inside the "strategy" array strings — the UI adds numbers automatically.
6. "timeComplexity" and "spaceComplexity" MUST be derived from the actual algorithm logic with clear justification.

Output ONLY valid JSON in this exact shape:
{
  "intuition": "1–3 sentences: what is the KEY INSIGHT that makes this solution efficient? Reference the actual algorithm used.",
  "bruteForce": "Describe the naive O(N²) or O(2^N) brute-force approach and why it's too slow.",
  "betterApproach": "Describe any intermediate optimization before the optimal.",
  "optimalSolution": "2–4 sentences explaining step-by-step how the submitted code works. Use variable names from the code.",
  "dryRun": "Concrete step-by-step trace on Example 1 with variables/states/coordinates across line breaks.",
  "strategy": [
    "Step description referencing actual variable names from the code — no generic text",
    "Step description ...",
    "Step description ..."
  ],
  "timeComplexity": "$O(N)$ — one pass through the array of length N; each element processed once",
  "spaceComplexity": "$O(1)$ — only a constant number of pointer variables allocated",
  "edgeCases": ["Specific edge case for this problem", "Another specific edge case"],
  "commonMistakes": ["Specific mistake for this problem/pattern", "Another specific mistake"],
  "keyLearningPoints": ["Core principle from this solution", "When to apply this pattern"],
  "patternRecognition": "2 heuristics for recognizing when to use this approach in future problems.",
  "interviewDiscussion": "How to present this solution to an interviewer: key talking points in 3–5 bullet points.",
  "codeWalkthrough": [
    { "step": 1, "snippet": "exact line from submitted code", "purpose": "what this line does", "whyNeeded": "why it's necessary" }
  ],
  "solutionCode": { "${lang}": "the submitted code, optionally with explanatory comments added" }
}`;

  const apiKey = (params.apiKey || process.env.GEMINI_API_KEY)?.trim();
  const geminiModels = [
    'gemini-1.5-flash',
    'gemini-1.5-flash-latest',
    'gemini-2.0-flash',
    'gemini-2.0-flash-lite',
    'gemini-1.5-pro-latest',
    'gemini-1.5-pro-002',
    'gemini-pro',
  ];
  let lastError: Error | null = null;
  let isRateLimited = false;

  // 1. Primary & Secondary: Google Gemini models (Temperature: 0.2)
  if (apiKey) {
    const ai = new GoogleGenerativeAI(apiKey);

    for (const modelName of geminiModels) {
      try {
        console.log(`[gemini] Querying model: ${modelName} with temperature: 0.2`);
        const model = ai.getGenerativeModel({
          model: modelName,
          generationConfig: {
            responseMimeType: 'application/json',
            maxOutputTokens: 8192,
            temperature: 0.2,
          },
        });

        const result = await model.generateContent(prompt);
        const rawText = result.response.text();
        if (!rawText || rawText.trim().length === 0) {
          throw new Error(`Empty text response from ${modelName}`);
        }

        const parsed = JSON.parse(cleanJsonText(rawText)) as GeminiExplanationResponse;

        if (parsed && parsed.intuition) {
          const walkthroughMd =
            parsed.codeWalkthrough && parsed.codeWalkthrough.length > 0
              ? formatCodeWalkthroughToMarkdown(parsed.codeWalkthrough)
              : '';

          return {
            intuition: parsed.intuition,
            bruteForce: parsed.bruteForce,
            betterApproach: parsed.betterApproach,
            optimalSolution: parsed.optimalSolution,
            dryRun: sanitizeDryRun(parsed.dryRun),
            strategy: Array.isArray(parsed.strategy) && parsed.strategy.length > 0 ? parsed.strategy : [],
            timeComplexity: parsed.timeComplexity,
            spaceComplexity: parsed.spaceComplexity,
            edgeCases: Array.isArray(parsed.edgeCases) ? parsed.edgeCases : [],
            commonMistakes: Array.isArray(parsed.commonMistakes) ? parsed.commonMistakes : [],
            keyLearningPoints: Array.isArray(parsed.keyLearningPoints) ? parsed.keyLearningPoints : [],
            patternRecognition: parsed.patternRecognition,
            interviewDiscussion: parsed.interviewDiscussion || walkthroughMd,
            codeWalkthrough: Array.isArray(parsed.codeWalkthrough) ? parsed.codeWalkthrough : [],
            solutionCode: parsed.solutionCode,
          };
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err);
        if (msg.includes('429') || msg.includes('Quota') || msg.includes('RESOURCE_EXHAUSTED')) {
          isRateLimited = true;
        }
        console.warn(`[gemini] Model "${modelName}" call failed (${msg}). Trying next candidate...`);
        lastError = err instanceof Error ? err : new Error(msg);
      }
    }
  }

  // 2. Tertiary: Groq API (llama-3.3-70b-versatile) fallback (Temperature: 0.2)
  const isSQL = ['mysql','postgresql','mssql','oracle','sqlite'].includes((params.language || '').toLowerCase());
  const groqResult = await callGroqFallback(prompt, isSQL);
  if (groqResult && groqResult.intuition) {
    const walkthroughMd =
      groqResult.codeWalkthrough && groqResult.codeWalkthrough.length > 0
        ? formatCodeWalkthroughToMarkdown(groqResult.codeWalkthrough)
        : '';

    return {
      intuition: groqResult.intuition,
      bruteForce: groqResult.bruteForce,
      betterApproach: groqResult.betterApproach,
      optimalSolution: groqResult.optimalSolution,
      dryRun: groqResult.dryRun,
      strategy: Array.isArray(groqResult.strategy) && groqResult.strategy.length > 0 ? groqResult.strategy : [],
      timeComplexity: groqResult.timeComplexity,
      spaceComplexity: groqResult.spaceComplexity,
      edgeCases: Array.isArray(groqResult.edgeCases) ? groqResult.edgeCases : [],
      commonMistakes: Array.isArray(groqResult.commonMistakes) ? groqResult.commonMistakes : [],
      keyLearningPoints: Array.isArray(groqResult.keyLearningPoints) ? groqResult.keyLearningPoints : [],
      patternRecognition: groqResult.patternRecognition,
      interviewDiscussion: groqResult.interviewDiscussion || walkthroughMd,
      codeWalkthrough: Array.isArray(groqResult.codeWalkthrough) ? groqResult.codeWalkthrough : [],
      solutionCode: groqResult.solutionCode,
    };
  }

  if (isRateLimited) {
    throw new Error('429: Rate-limited by AI service. Please wait a moment and try again.');
  }

  throw lastError || new Error('Failed to generate AI explanation with candidate failover models');
}
