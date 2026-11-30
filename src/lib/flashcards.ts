import { Problem } from './types';
import { stripHtml, formatLatexMath } from './leetcode';

/**
 * Checks whether a text string contains a valid, non-empty problem description/statement.
 * Ignores HTML comments, empty tags, and placeholder strings.
 */
export function isMeaningfulStatement(text: string | null | undefined): boolean {
  if (!text || typeof text !== 'string') return false;

  const clean = stripHtml(text)
    .replace(/<!--[\s\S]*?-->/g, '')
    .trim();

  if (clean.length < 15) return false;

  const lower = clean.toLowerCase();
  if (
    lower.includes('see problem statement') ||
    lower.includes('problem description for') ||
    lower.includes('accepted submission for') ||
    lower.includes('solved by user') ||
    lower.includes('standard leetcode inputs') ||
    lower === 'input data' ||
    lower === 'expected result'
  ) {
    return false;
  }

  return true;
}

/**
 * Synthesizes a structured fallback statement using problem metadata when no valid statement exists.
 * Appends high-level AI intuition/summary if available.
 */
export function synthesizeFlashcardStatement(problem: Partial<Problem>): string {
  const title = (problem.title || 'Algorithmic Problem').replace(/^\d+\.\s*/, '').trim();
  const difficulty = problem.difficulty || 'MEDIUM';
  const pattern =
    problem.pattern ||
    (problem.topics && problem.topics.length > 0 ? problem.topics.join(', ') : 'Algorithm Pattern');

  let intuitionHeader = '';
  const rawIntuition = problem.aiExplanation || problem.intuition;
  if (
    rawIntuition &&
    typeof rawIntuition === 'string' &&
    rawIntuition.trim().length > 15 &&
    !rawIntuition.includes('Accepted submission for')
  ) {
    intuitionHeader = `**Aha! Intuition Summary:**\n${stripHtml(rawIntuition).trim()}\n\n---\n\n`;
  } else if (
    problem.summary &&
    typeof problem.summary === 'string' &&
    problem.summary.trim().length > 15 &&
    !problem.summary.includes('LeetCode #')
  ) {
    intuitionHeader = `**Problem Overview:**\n${stripHtml(problem.summary).trim()}\n\n---\n\n`;
  }

  const structuredFallback = `**Problem:** ${title} (${difficulty})\n**Pattern:** ${pattern}\n\n**Key Challenge:** Explain the core algorithmic approach, time/space complexity, and key edge cases for this problem.`;

  return `${intuitionHeader}${structuredFallback}`;
}

/**
 * Guarantees a non-empty, formatted statement string for flashcard display.
 */
export function getFlashcardStatement(problem: Partial<Problem>): string {
  const rawStatement = problem.statement || problem.description;

  if (isMeaningfulStatement(rawStatement)) {
    return stripHtml(rawStatement!).trim();
  }

  return synthesizeFlashcardStatement(problem);
}

export interface FlashcardData {
  id: string;
  problemId: string;
  leetcodeId: number;
  title: string;
  difficulty: string;
  pattern: string;
  statement: string;
  description: string;
  intuition: string;
  code: string;
  solutionCode: Record<string, string>;
  timeComplexity: string;
  spaceComplexity: string;
  strategy: string[];
  edgeCases: string[];
  nextReview: string;
  interval: number;
  repetition: number;
  efactor: number;
  status: string;
}

/**
 * Converts a Problem into a guaranteed non-empty FlashcardData object.
 */
export function toFlashcard(problem: Problem): FlashcardData {
  const statement = getFlashcardStatement(problem);

  return {
    id: problem.id,
    problemId: problem.id,
    leetcodeId: problem.leetcodeId,
    title: problem.title.replace(/^\d+\.\s*/, '').trim(),
    difficulty: problem.difficulty,
    pattern: problem.pattern || 'Algorithm',
    statement,
    description: statement,
    intuition: formatLatexMath(problem.intuition) || 'Core pattern invariant analysis',
    code: problem.code || '',
    solutionCode: (problem.solutionCode as Record<string, string>) || {},
    timeComplexity: formatLatexMath(problem.timeComplexity || 'O(N)'),
    spaceComplexity: formatLatexMath(problem.spaceComplexity || 'O(1)'),
    strategy: (problem.strategy || []).map((s) => formatLatexMath(s)),
    edgeCases: (problem.edgeCases || []).map((e) => formatLatexMath(e)),
    nextReview: problem.nextReview,
    interval: problem.interval,
    repetition: problem.repetition,
    efactor: problem.efactor,
    status: problem.status,
  };
}
