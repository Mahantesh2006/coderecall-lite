import { NextResponse } from 'next/server';
import { generateGeminiExplanation } from '@/lib/gemini';
import { generateDetailedFallback } from '@/lib/aiEnrich';
import { updateProblemDetails } from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const {
      id,
      title,
      problemId,
      difficulty,
      code,
      language,
      description: rawDescription,
      constraints: rawConstraints,
      slug,
      topics: rawTopics,
      pattern: rawPattern,
      save,
      apiKey: customApiKey,
    } = await request.json();

    let description = rawDescription;
    let constraints = rawConstraints;
    let probTitle = title;
    let probId = problemId;
    let topics = rawTopics;
    let pattern = rawPattern;

    if (slug && (!description || description.length < 30 || description.includes('LeetCode Problem Description') || !topics || topics.length === 0 || !constraints)) {
      try {
        const { fetchQuestionDetails, stripHtml } = await import('@/lib/leetcode');
        const details = await fetchQuestionDetails(slug);
        if (details) {
          if (details.content && (!description || description.length < 30)) description = stripHtml(details.content);
          if (details.constraints && (!constraints || constraints.length === 0)) constraints = details.constraints;
          if (!probTitle) probTitle = details.title;
          if (!probId && details.questionFrontendId) probId = parseInt(details.questionFrontendId, 10);
          if ((!topics || topics.length === 0) && details.topicTags) {
            topics = details.topicTags.map((t) => t.name);
            if (!pattern) pattern = details.topicTags[0]?.name;
          }
        }
      } catch (e) {}
    }

    const { inferPatternFromDescription } = await import('@/lib/aiEnrich');
    const resolvedPattern = inferPatternFromDescription(probTitle || '', description || '', pattern, topics, language);

    // Compute detailed fallback as baseline and safety net
    const fallback = generateDetailedFallback({
      title: probTitle || 'LeetCode Problem',
      leetcodeId: typeof probId === 'number' ? probId : parseInt(String(probId), 10) || 1,
      code,
      language,
      description,
      topics,
      pattern: resolvedPattern,
    }) as unknown as Record<string, unknown>;

    let explanationData: Record<string, unknown> | null = null;
    let provider = 'gemini';

    const effectiveApiKey = (customApiKey || process.env.GEMINI_API_KEY)?.trim();
    if (effectiveApiKey || process.env.GROQ_API_KEY?.trim()) {
      try {
        explanationData = await generateGeminiExplanation({
          title: probTitle,
          problemId: probId,
          difficulty,
          code,
          language,
          description,
          constraints,
          topics,
          pattern: resolvedPattern,
          apiKey: effectiveApiKey,
        }) as unknown as Record<string, unknown>;
        provider = 'gemini';
      } catch (err) {
        console.warn('Gemini/Groq API call failed, falling back to detailed synthesizer:', err);
      }
    }

    if (explanationData) {
      // Validate and heal model response against hallucinated boilerplate or code leaks
      const dryRunStr = typeof explanationData.dryRun === 'string' ? explanationData.dryRun : '';
      const hasCodeLeak = /^\s*(public|private|protected)\s*:/m.test(dryRunStr) ||
        /^\s*class\s+\w+/m.test(dryRunStr) ||
        /^\s*vector\s*</m.test(dryRunStr) ||
        /^\s*#include/m.test(dryRunStr);

      if (!dryRunStr || hasCodeLeak || dryRunStr.length < 10) {
        explanationData.dryRun = fallback.dryRun;
      }
      if (!Array.isArray(explanationData.strategy) || explanationData.strategy.length === 0) {
        explanationData.strategy = fallback.strategy;
      }
      if (!explanationData.intuition || (typeof explanationData.intuition === 'string' && explanationData.intuition.includes('state analysis to eliminate redundant'))) {
        explanationData.intuition = fallback.intuition;
      }
      explanationData.pattern = resolvedPattern;
    } else {
      explanationData = { ...fallback, pattern: resolvedPattern };
      provider = 'synthesis-engine';
    }

    // Auto-save to database if requested or if problem identifier is present
    const targetSaveId = id || (typeof probId === 'string' ? probId : slug);
    if (save !== false && targetSaveId) {
      try {
        await updateProblemDetails(String(targetSaveId), {
          ...explanationData,
          pattern: resolvedPattern,
          isCustomExplanation: true,
          aiExplained: true,
        });
      } catch (saveErr) {
        console.warn('[api/ai/explain] Auto-save warning:', saveErr);
      }
    }

    return NextResponse.json({
      success: true,
      provider,
      data: { ...explanationData, pattern: resolvedPattern },
      saved: Boolean(targetSaveId),
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'AI explanation generation failed';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

