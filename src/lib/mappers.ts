import { Problem as PrismaProblem, Difficulty as PrismaDifficulty, Status as PrismaStatus } from '@prisma/client';
import { Problem, Status, Difficulty } from './types';
import { enhanceProblemWithKnownSolution } from './problemLibrary';

export function toAppProblem(record: PrismaProblem): Problem {
  const prob: Problem = {
    id: record.id,
    leetcodeId: record.leetcodeId,
    submissionId: record.submissionId ?? undefined,
    title: record.title,
    slug: record.slug,
    difficulty: record.difficulty as Difficulty,
    pattern: record.pattern,
    summary: record.summary,
    description: record.description ?? undefined,
    topics: record.topics,
    companies: record.companies,
    examples: record.examples as Problem['examples'],
    language: record.language ?? undefined,
    code: record.code ?? undefined,
    runtime: record.runtime ?? undefined,
    runtimePercentile: record.runtimePercentile ?? undefined,
    memory: record.memory ?? undefined,
    memoryPercentile: record.memoryPercentile ?? undefined,
    solvedAt: record.solvedAt.toISOString(),
    source: record.source,
    leetcodeUsername: record.leetcodeUsername ?? undefined,
    intuition: record.intuition,
    bruteForce: record.bruteForce ?? undefined,
    betterApproach: record.betterApproach ?? undefined,
    optimalSolution: record.optimalSolution ?? undefined,
    dryRun: record.dryRun ?? undefined,
    strategy: record.strategy,
    timeComplexity: record.timeComplexity,
    spaceComplexity: record.spaceComplexity,
    solutionCode: record.solutionCode as Problem['solutionCode'],
    commonMistakes: record.commonMistakes,
    edgeCases: record.edgeCases,
    interviewDiscussion: record.interviewDiscussion ?? undefined,
    keyLearningPoints: record.keyLearningPoints,
    patternRecognition: record.patternRecognition ?? undefined,
    interval: record.interval,
    repetition: record.repetition,
    efactor: record.efactor,
    nextReview: record.nextReview.toISOString(),
    status: record.status as Status,
    recallScore: record.recallScore,
    reviewHistory: record.reviewHistory as Problem['reviewHistory'],
    createdAt: record.createdAt.toISOString(),
    updatedAt: record.updatedAt.toISOString(),
  };

  return enhanceProblemWithKnownSolution(prob);
}

export function toPrismaDifficulty(value?: string): PrismaDifficulty {
  const upper = (value || 'MEDIUM').toUpperCase();
  if (upper === 'EASY') return 'EASY';
  if (upper === 'HARD') return 'HARD';
  return 'MEDIUM';
}

export function toPrismaStatus(value?: string): PrismaStatus {
  const upper = (value || 'NEW').toUpperCase();
  if (upper === 'AGAIN') return 'AGAIN';
  if (upper === 'HARD') return 'HARD';
  if (upper === 'GOOD') return 'GOOD';
  if (upper === 'EASY') return 'EASY';
  return 'NEW';
}
