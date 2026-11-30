import { NextResponse } from 'next/server';
import { getAllProblems, addProblem } from '@/lib/db';
import { isCodeStub } from '@/lib/problemLibrary';
import { enrichWithGemini } from '@/lib/aiEnrich';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const GENERIC_PHRASES = [
  'Initialize tracking variables and state structures tailored for',
  'Apply Array pattern logic to traverse and process the input elements efficiently',
  'Update boundaries, invariants, and intermediate results at each step',
  'Return the optimal computed result meeting all constraints',
  'state analysis to eliminate redundant evaluations',
];

function hasGenericExplanation(strategy: string[]): boolean {
  return strategy.some((s: string) => GENERIC_PHRASES.some((p: string) => s.includes(p)));
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const forceAll = body?.forceAll === true;
    // Process in small batches (max 5 per request) to stay within Vercel 10s limit
    const batchSize = Math.min(Number(body?.batchSize) || 5, 10);
    const offset = Number(body?.offset) || 0;

    const allProblems = await getAllProblems();

    // Filter: only problems that have real code AND (have generic explanation OR forceAll)
    const needsEnrichment = allProblems.filter((p) => {
      const hasCode = p.code && !isCodeStub(p.code) && p.code.trim().length > 10;
      if (!hasCode) return false;
      if (forceAll) return true;
      const isGeneric = !p.strategy || p.strategy.length === 0 || hasGenericExplanation(p.strategy);
      return isGeneric;
    });

    if (needsEnrichment.length === 0) {
      return NextResponse.json({
        success: true,
        message: 'All problems already have code-specific explanations.',
        total: allProblems.length,
        totalNeedingEnrichment: 0,
        processed: 0,
        offset: 0,
        hasMore: false,
        errors: 0,
      });
    }

    // Take only the current batch
    const batch = needsEnrichment.slice(offset, offset + batchSize);
    let enriched = 0;
    let errors = 0;
    const errorList: string[] = [];

    for (const problem of batch) {
      try {
        const result = await enrichWithGemini({
          title: problem.title,
          description: problem.description || '',
          code: problem.code,
          language: problem.language || 'cpp',
          pattern: problem.pattern,
          topics: problem.topics,
          leetcodeId: problem.leetcodeId,
        });

        await addProblem({
          ...problem,
          intuition: result.intuition || problem.intuition,
          bruteForce: result.bruteForce || problem.bruteForce,
          betterApproach: result.betterApproach || problem.betterApproach,
          optimalSolution: result.optimalSolution || problem.optimalSolution,
          dryRun: result.dryRun || problem.dryRun,
          strategy: result.strategy.length > 0 ? result.strategy : problem.strategy,
          timeComplexity: result.timeComplexity || problem.timeComplexity,
          spaceComplexity: result.spaceComplexity || problem.spaceComplexity,
          edgeCases: result.edgeCases.length > 0 ? result.edgeCases : problem.edgeCases,
          commonMistakes: result.commonMistakes,
          keyLearningPoints: result.keyLearningPoints,
          patternRecognition: result.patternRecognition || problem.patternRecognition,
          interviewDiscussion: result.interviewDiscussion || problem.interviewDiscussion,
          skipAiEnrichment: true, // already enriched above
        });

        enriched++;
        console.log(`[re-enrich-all] batch offset=${offset} — Done (${enriched}/${batch.length}): "${problem.title}"`);
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err);
        errors++;
        errorList.push(`"${problem.title}": ${msg}`);
        console.warn(`[re-enrich-all] Failed for "${problem.title}": ${msg}`);
      }
    }

    const nextOffset = offset + batchSize;
    const hasMore = nextOffset < needsEnrichment.length;

    return NextResponse.json({
      success: true,
      message: `Batch complete: ${enriched} updated, ${errors} errors. ${hasMore ? `${needsEnrichment.length - nextOffset} remaining.` : 'All done!'}`,
      total: allProblems.length,
      totalNeedingEnrichment: needsEnrichment.length,
      processed: enriched,
      offset: nextOffset,
      hasMore,
      errors,
      errorList: errorList.slice(0, 10),
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Re-enrichment failed';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
