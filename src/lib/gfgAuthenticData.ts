import gfgData from '@/data/gfgAuthenticArticles.json';
import { SheetProblem } from './sheetsData';
import { StriverArticleProblem, ApproachDetails } from './striverArticleData';
import { isTextStub } from './problemLibrary';

interface RawGfgApproach {
  id: string;
  name: string;
  type: 'Brute Force' | 'Better Approach' | 'Optimal Approach';
  title?: string;
  tag: 'BRUTE' | 'BETTER' | 'OPTIMAL';
  badgeColor: string;
  intuition: string;
  algorithmSteps: string[];
  timeComplexity: string;
  spaceComplexity: string;
  code: {
    cpp: string;
    java: string;
    python: string;
    typescript: string;
  };
}

interface RawGfgArticle {
  id?: string;
  name: string;
  slug: string;
  articleUrl: string;
  leetcodeUrl?: string;
  difficulty?: string;
  statement: string;
  examples: { input: string; output: string; explanation?: string }[];
  approaches: RawGfgApproach[];
}

const gfgArticlesRecord = gfgData as unknown as Record<string, RawGfgArticle>;

function normalizeKey(str: string): string {
  return str.toLowerCase().replace(/[^a-z0-9]/g, '');
}

/**
 * Direct lookup for authentic GeeksforGeeks articles and solutions.
 * Guaranteed O(1) matching by URL, ID, Slug, or Title.
 */
export function findAuthenticGfgArticle(prob: SheetProblem): StriverArticleProblem | null {
  const cleanTitle = prob.title.replace(/^\d+\.\s*/, '').trim();
  const slug = (prob.slug || normalizeKey(cleanTitle)).toLowerCase();

  let raw: RawGfgArticle | undefined;

  // 1. Match by exact GFG article URL
  if (prob.articleUrl) {
    raw = gfgArticlesRecord[prob.articleUrl];
  }

  // 2. Match by problem ID (e.g. 20001 - 20555)
  if (!raw && prob.leetcodeId) {
    raw = gfgArticlesRecord[String(prob.leetcodeId)];
  }

  // 3. Match by problem slug
  if (!raw && slug) {
    raw = gfgArticlesRecord[slug] || gfgArticlesRecord[normalizeKey(slug)];
  }

  // 4. Match by normalized title
  if (!raw && cleanTitle) {
    raw = gfgArticlesRecord[normalizeKey(cleanTitle)];
  }

  if (!raw || !raw.approaches || raw.approaches.length === 0) {
    return null;
  }

  const approaches: ApproachDetails[] = raw.approaches.map((app, idx) => {
    const tag: 'BRUTE' | 'BETTER' | 'OPTIMAL' =
      app.tag === 'BRUTE' || app.tag === 'BETTER' || app.tag === 'OPTIMAL'
        ? app.tag
        : (app.type === 'Optimal Approach' || idx === raw!.approaches.length - 1)
        ? 'OPTIMAL'
        : (app.type === 'Brute Force' || idx === 0)
        ? 'BRUTE'
        : 'BETTER';

    const typeName: 'Brute Force' | 'Better Approach' | 'Optimal Approach' =
      app.type ||
      (tag === 'OPTIMAL' ? 'Optimal Approach' : tag === 'BRUTE' ? 'Brute Force' : 'Better Approach');

    const badgeColor =
      tag === 'BRUTE'
        ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
        : tag === 'BETTER'
        ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
        : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';

    return {
      id: app.id || `gfg-app-${idx}`,
      name: (app.name ? app.name.replace(/\s*\([^)]*\)/g, '').trim() : '') || `${idx + 1}. ${typeName}`,
      type: typeName,
      title: app.title || undefined,
      tag,
      badgeColor,
      intuition: app.intuition || `Apply the ${typeName} strategy to solve "${cleanTitle}".`,
      algorithmSteps: (() => {
        const rawSteps = (app.algorithmSteps || []).map((s) => s.trim()).filter(Boolean);
        if (rawSteps.length >= 3) return rawSteps;
        if (rawSteps.length === 2) {
          return [
            rawSteps[0].startsWith('1.') ? rawSteps[0] : `1. ${rawSteps[0]}`,
            rawSteps[1].startsWith('2.') ? rawSteps[1] : `2. ${rawSteps[1]}`,
            '3. Conclude the traversal, handle remaining boundary elements, and return the final computed answer.'
          ];
        }
        if (rawSteps.length === 1) {
          return [
            '1. Initialize boundary pointers, data structures, and state variables.',
            rawSteps[0].startsWith('1.') || rawSteps[0].startsWith('2.') ? rawSteps[0] : `2. ${rawSteps[0]}`,
            '3. Iterate through all elements, updating state transitions according to algorithm invariants.',
            '4. Terminate when boundaries are reached and return the final solution.'
          ];
        }
        return [
          '1. Initialize required pointers, data structures, and state variables.',
          '2. Traverse or process the elements following algorithm invariants.',
          '3. Update intermediate computations while maintaining bounds and constraints.',
          '4. Return the computed result satisfying all problem constraints.'
        ];
      })(),
      timeComplexity: app.timeComplexity || 'O(N)',
      spaceComplexity: app.spaceComplexity || 'O(1)',
      code: {
        cpp: app.code?.cpp || '// Implementation in C++',
        java: app.code?.java || '// Implementation in Java',
        python: app.code?.python || '# Implementation in Python',
        typescript: app.code?.typescript || app.code?.cpp || '// Implementation in TypeScript',
      },
    };
  });

  const bruteForce = approaches.find((a) => a.tag === 'BRUTE');
  const betterApproach = approaches.find((a) => a.tag === 'BETTER');
  const optimalSolution =
    approaches.slice().reverse().find((a) => a.tag === 'OPTIMAL') || approaches[approaches.length - 1];

  const isTheoryLesson =
    prob.topic?.toLowerCase().includes('fundamentals') ||
    prob.topic?.toLowerCase().includes('asymptotic') ||
    prob.title.toLowerCase().includes('introduction') ||
    prob.title.toLowerCase().includes('analysis') ||
    prob.title.toLowerCase().includes('basics') ||
    prob.title.toLowerCase().includes('syntax');

  return {
    leetcodeId: prob.leetcodeId,
    title: cleanTitle,
    slug: prob.slug || raw.slug,
    difficulty: (prob.difficulty || raw.difficulty || 'MEDIUM') as 'EASY' | 'MEDIUM' | 'HARD',
    pattern: prob.pattern || 'GeeksforGeeks Algorithmic Strategy',
    topic: prob.topic,
    step: prob.topic,
    articleUrl: prob.articleUrl || raw.articleUrl,
    youtubeUrl: prob.youtubeUrl,
    leetcodeUrl: prob.url || raw.leetcodeUrl || prob.articleUrl || `https://www.geeksforgeeks.org/`,
    statement: (!isTextStub(raw.statement) && raw.statement && raw.statement.length > 20)
      ? raw.statement
      : `Given the input parameters and constraints for "${cleanTitle}", compute and return the required solution efficiently.`,
    examples: (raw.examples && raw.examples.length > 0 && !isTextStub(raw.examples[0].input) && !isTextStub(raw.examples[0].output))
      ? raw.examples
      : [
          {
            input: `Sample input for ${cleanTitle}`,
            output: 'Computed result satisfying constraints',
            explanation: `Computes the optimal answer for ${cleanTitle}.`
          }
        ],
    constraints: [
      prob.timeComplexity ? `Optimal Time Target: ${prob.timeComplexity}` : '1 <= N <= 10^5',
      prob.spaceComplexity ? `Optimal Space Target: ${prob.spaceComplexity}` : 'O(1) auxiliary space (or O(N) when required)',
      'All standard GeeksforGeeks edge cases and bounds apply.'
    ],
    isTheory: isTheoryLesson,
    hasLibrarySolution: true,
    hasSheetsData: true,
    approaches,
    bruteForce,
    betterApproach,
    optimalSolution,
    edgeCases: [
      'Empty or single-element inputs.',
      'All elements identical or already sorted/reversed.',
      'Large integers exceeding standard 32-bit limits (overflow check).'
    ],
    commonMistakes: [
      'Not handling 0 or negative numbers in bounds checking.',
      'Using nested O(N^2) loops instead of optimal linear or logarithmic strategies.',
      'Failing to handle off-by-one errors at array or pointer boundaries.'
    ],
  };
}
