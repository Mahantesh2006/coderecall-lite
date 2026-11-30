import type { SheetProblem } from './sheetsData';
import { KNOWN_PROBLEM_SOLUTIONS } from './problemLibrary';
import { synthesizeExamplesByTitle } from './leetcode';
import { STRIVER_SOLUTIONS_LIBRARY, StriverProblemData } from './striverSolutionsLibrary';
import { findAuthenticTufArticle, normalizeTufExample } from './striverAuthenticData';
import { findAuthenticGfgArticle } from './gfgAuthenticData';

export interface ApproachDetails {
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

export interface StriverArticleProblem {
  leetcodeId: number;
  title: string;
  slug: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  pattern: string;
  topic: string;
  step?: string;
  articleUrl?: string;
  youtubeUrl?: string;
  leetcodeUrl: string;
  statement: string;
  examples: { input: string; output: string; explanation?: string }[];
  constraints: string[];
  isTheory?: boolean;
  hasLibrarySolution?: boolean;
  hasSheetsData?: boolean;
  approaches: ApproachDetails[];
  bruteForce?: ApproachDetails;
  betterApproach?: ApproachDetails;
  optimalSolution?: ApproachDetails;
  edgeCases: string[];
  commonMistakes: string[];
}

/**
 * Returns a simple, short label for approach buttons without long bracket details.
 * Examples: "Brute Force", "Better", "Optimal" or "Approach 1", "Approach 2".
 */
export function getApproachButtonLabel(
  app: { name?: string; tag?: string; type?: string; title?: string },
  idx: number
): string {
  const tag =
    app.tag ||
    (app.type?.toLowerCase().includes('brute')
      ? 'BRUTE'
      : app.type?.toLowerCase().includes('better')
      ? 'BETTER'
      : app.type?.toLowerCase().includes('optimal')
      ? 'OPTIMAL'
      : '');

  if (tag === 'BRUTE') return 'Brute Force';
  if (tag === 'BETTER') return 'Better';
  if (tag === 'OPTIMAL') return 'Optimal';

  if (app.name) {
    const raw = app.name.replace(/\s*\([^)]*\)/g, '').trim();
    const lower = raw.toLowerCase();
    if (lower.includes('brute')) return 'Brute Force';
    if (lower.includes('better')) return 'Better';
    if (lower.includes('optimal')) return 'Optimal';
    const match = raw.match(/Approach\s*(\d+)/i);
    if (match) return `Approach ${match[1]}`;
  }

  return `Approach ${idx + 1}`;
}

/**
 * Returns a clean approach title without bracket details for section headers.
 */
export function getCleanApproachTitle(
  app: { name?: string; tag?: string; type?: string; title?: string },
  idx: number
): string {
  const label = getApproachButtonLabel(app, idx);
  if (app.title) {
    const cleanTitle = app.title.replace(/\s*\([^)]*\)/g, '').trim();
    if (cleanTitle && cleanTitle.toLowerCase() !== label.toLowerCase()) {
      return `${label}: ${cleanTitle}`;
    }
  }
  if (app.name) {
    const cleanName = app.name
      .replace(/\s*\([^)]*\)/g, '')
      .replace(/^(\d+[\.\)]\s*(Approach\s*\d+)?\s*:?\s*)/i, '')
      .trim();
    if (cleanName && !cleanName.toLowerCase().startsWith('approach') && cleanName.toLowerCase() !== label.toLowerCase()) {
      return `${label}: ${cleanName}`;
    }
  }
  return label;
}

function normalizeLookupKey(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function findLibraryMatch(slug: string, cleanTitle: string): StriverProblemData | undefined {
  const s = slug.toLowerCase();
  if (STRIVER_SOLUTIONS_LIBRARY[s]) return STRIVER_SOLUTIONS_LIBRARY[s];

  const titleSlug = normalizeLookupKey(cleanTitle);
  if (STRIVER_SOLUTIONS_LIBRARY[titleSlug]) return STRIVER_SOLUTIONS_LIBRARY[titleSlug];

  const cleanSlug = normalizeLookupKey(slug);
  if (STRIVER_SOLUTIONS_LIBRARY[cleanSlug]) return STRIVER_SOLUTIONS_LIBRARY[cleanSlug];

  // Try substring / fuzzy matching
  for (const [key, val] of Object.entries(STRIVER_SOLUTIONS_LIBRARY)) {
    if (key.includes(s) || s.includes(key) || key.replace(/-/g, '') === s.replace(/-/g, '')) {
      return val;
    }
  }
  return undefined;
}

export function getStriverArticleData(prob: SheetProblem): StriverArticleProblem {
  const cleanTitle = prob.title.replace(/^\d+\.\s*/, '').trim();
  const slug = (prob.slug || normalizeLookupKey(cleanTitle)).toLowerCase();
  const pattern = prob.pattern || 'Algorithm Strategy';

  // ─────────────────────────────────────────────────────────────────────────
  // PATH 0A: Exact Authentic GeeksforGeeks Article (Direct Source of Truth for GFG)
  // ─────────────────────────────────────────────────────────────────────────
  if (
    (prob.articleUrl && prob.articleUrl.includes('geeksforgeeks.org')) ||
    (prob.leetcodeId && prob.leetcodeId >= 20000 && prob.leetcodeId < 30000)
  ) {
    const authenticGfg = findAuthenticGfgArticle(prob);
    if (authenticGfg) {
      return authenticGfg;
    }
  }

  // ─────────────────────────────────────────────────────────────────────────
  // PATH 0B: Exact Authentic TakeUForward Striver Article (Direct Source of Truth)
  // ─────────────────────────────────────────────────────────────────────────
  const authenticArticle = findAuthenticTufArticle(prob);
  if (authenticArticle) {
    return authenticArticle;
  }

  // Fallback check to GFG authentic articles if not found in TUF
  const fallbackGfg = findAuthenticGfgArticle(prob);
  if (fallbackGfg) {
    return fallbackGfg;
  }

  // ─────────────────────────────────────────────────────────────────────────
  // PATH 1: Exact Library Solution (Hand-curated & Verified Multi-Approach)
  // ─────────────────────────────────────────────────────────────────────────
  const libraryMatch = findLibraryMatch(slug, cleanTitle);

  if (libraryMatch) {
    const approaches: ApproachDetails[] = [];

    if (Array.isArray(libraryMatch.approaches) && libraryMatch.approaches.length > 0) {
      libraryMatch.approaches.forEach((app, idx) => {
        const typeStr = app.type || (idx === 0 ? 'Brute Force' : idx === 1 ? 'Better Approach' : 'Optimal Approach');
        const isBrute = typeStr.toLowerCase().includes('brute');
        const isBetter = typeStr.toLowerCase().includes('better');
        const tag: 'BRUTE' | 'BETTER' | 'OPTIMAL' = isBrute ? 'BRUTE' : isBetter ? 'BETTER' : 'OPTIMAL';
        const badgeColor = isBrute
          ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
          : isBetter
          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
          : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';

        approaches.push({
          id: `approach-${idx}`,
          name: `${idx + 1}. ${typeStr}`,
          type: (isBrute ? 'Brute Force' : isBetter ? 'Better Approach' : 'Optimal Approach') as any,
          title: app.title,
          tag,
          badgeColor,
          intuition: app.intuition,
          algorithmSteps: app.steps,
          timeComplexity: app.timeComplexity,
          spaceComplexity: app.spaceComplexity,
          code: app.code,
        });
      });
    } else {
      let approachIdx = 0;
      if (libraryMatch.bruteForce) {
        approachIdx++;
        approaches.push({
          id: 'brute',
          name: `${approachIdx}. Brute Force`,
          type: 'Brute Force',
          title: libraryMatch.bruteForce.title,
          tag: 'BRUTE',
          badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
          intuition: libraryMatch.bruteForce.intuition,
          algorithmSteps: libraryMatch.bruteForce.steps,
          timeComplexity: libraryMatch.bruteForce.timeComplexity,
          spaceComplexity: libraryMatch.bruteForce.spaceComplexity,
          code: libraryMatch.bruteForce.code,
        });
      }
      if (libraryMatch.betterApproach) {
        approachIdx++;
        approaches.push({
          id: 'better',
          name: `${approachIdx}. Better Approach`,
          type: 'Better Approach',
          title: libraryMatch.betterApproach.title,
          tag: 'BETTER',
          badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
          intuition: libraryMatch.betterApproach.intuition,
          algorithmSteps: libraryMatch.betterApproach.steps,
          timeComplexity: libraryMatch.betterApproach.timeComplexity,
          spaceComplexity: libraryMatch.betterApproach.spaceComplexity,
          code: libraryMatch.betterApproach.code,
        });
      }
      if (libraryMatch.optimalSolution) {
        approachIdx++;
        approaches.push({
          id: 'optimal',
          name: `${approachIdx}. Optimal Solution`,
          type: 'Optimal Approach',
          title: libraryMatch.optimalSolution.title,
          tag: 'OPTIMAL',
          badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
          intuition: libraryMatch.optimalSolution.intuition,
          algorithmSteps: libraryMatch.optimalSolution.steps,
          timeComplexity: libraryMatch.optimalSolution.timeComplexity,
          spaceComplexity: libraryMatch.optimalSolution.spaceComplexity,
          code: libraryMatch.optimalSolution.code,
        });
      }
    }

    const isTheoryLesson = !!libraryMatch.isTheory ||
      cleanTitle.toLowerCase().includes('introduction') ||
      cleanTitle.toLowerCase().includes('theory') ||
      cleanTitle.toLowerCase().includes('representation') ||
      cleanTitle.toLowerCase().includes('stl') ||
      cleanTitle.toLowerCase().includes('collections') ||
      cleanTitle.toLowerCase().includes('time complexity') ||
      cleanTitle.toLowerCase().includes('space complexity') ||
      cleanTitle.toLowerCase().includes('pattern');

    const bruteForce = approaches.find((a) => a.tag === 'BRUTE');
    const betterApproach = approaches.find((a) => a.tag === 'BETTER');
    const optimalSolution = approaches.find((a) => a.tag === 'OPTIMAL') || approaches[approaches.length - 1];

    return {
      leetcodeId: prob.leetcodeId,
      title: cleanTitle,
      slug,
      difficulty: prob.difficulty,
      pattern,
      topic: prob.topic,
      step: libraryMatch.step || prob.topic,
      articleUrl: prob.articleUrl,
      youtubeUrl: prob.youtubeUrl,
      leetcodeUrl: `https://leetcode.com/problems/${slug}/`,
      statement: libraryMatch.statement,
      examples: libraryMatch.examples || [],
      constraints: libraryMatch.constraints || ['1 <= N <= 10^5'],
      isTheory: isTheoryLesson,
      hasLibrarySolution: true,
      hasSheetsData: false,
      approaches,
      bruteForce,
      betterApproach,
      optimalSolution,
      edgeCases: ['Check empty or single element boundary conditions.', 'Check numerical limits and extreme integer values.', 'Check for duplicates and frequency edge cases.'],
      commonMistakes: ['Index out of bounds on array/list boundaries.', 'Not handling negative numbers or zero appropriately.'],
    };
  }

  // ─────────────────────────────────────────────────────────────────────────
  // PATH 2: Known Problem Solutions / Pattern-Aware High-Fidelity Construction
  // ─────────────────────────────────────────────────────────────────────────
  const isTheoryLesson =
    cleanTitle.toLowerCase().includes('introduction') ||
    cleanTitle.toLowerCase().includes('theory') ||
    cleanTitle.toLowerCase().includes('representation') ||
    cleanTitle.toLowerCase().includes('overview') ||
    cleanTitle.toLowerCase().includes('pre-requisite') ||
    cleanTitle.toLowerCase().includes('prerequisite') ||
    cleanTitle.toLowerCase().includes('easy and medium') ||
    cleanTitle.toLowerCase() === 'hard' ||
    cleanTitle.toLowerCase().includes('requirements needed') ||
    cleanTitle.toLowerCase().includes('stl') ||
    cleanTitle.toLowerCase().includes('collections') ||
    cleanTitle.toLowerCase().includes('time complexity') ||
    cleanTitle.toLowerCase().includes('space complexity') ||
    cleanTitle.toLowerCase().includes('pattern') ||
    cleanTitle.toLowerCase().includes('basic hashing');

  const knownSlug = normalizeLookupKey(cleanTitle);
  const known = KNOWN_PROBLEM_SOLUTIONS[slug] || KNOWN_PROBLEM_SOLUTIONS[knownSlug];

  const hasBrute = prob.bruteForce && prob.bruteForce.trim().length > 10;
  const hasBetter = prob.betterApproach && prob.betterApproach.trim().length > 10;
  const hasOptimal = prob.optimalSolution && prob.optimalSolution.trim().length > 10;

  const fnName = slug.split('-').filter(Boolean).map((part: string, idx: number) => idx === 0 ? part : part.charAt(0).toUpperCase() + part.slice(1)).join('') || 'solve';

  const approaches: ApproachDetails[] = [];
  let idx = 0;

  if (!isTheoryLesson) {
    const optimalIntuition = known?.optimalSolution || (prob.optimalSolution && prob.optimalSolution.trim().length > 10
      ? prob.optimalSolution.replace(/\.\s*Time:.*$/i, '').trim()
      : `Apply the optimal ${pattern} strategy for "${cleanTitle}" to achieve theoretical minimal time bound and optimal memory usage.`);

    const optimalSteps = known?.strategy && known.strategy.length > 0
      ? known.strategy
      : [
          `1. Initialize state variables and boundary pointers according to the ${pattern} invariant.`,
          `2. Traverse the input sequentially, transitioning states in O(1) or logarithmic step.`,
          `3. Update the optimal result and return the final computed answer.`
        ];

    const optimalCode = known?.solutionCode ? {
      cpp: (known.solutionCode.cpp as string) || `// Optimal C++ solution for ${cleanTitle}`,
      java: (known.solutionCode.java as string) || `// Optimal Java solution for ${cleanTitle}`,
      python: (known.solutionCode.python as string) || `# Optimal Python solution for ${cleanTitle}`,
      typescript: (known.solutionCode.typescript as string) || (known.solutionCode.cpp as string) || `// Optimal JS solution for ${cleanTitle}`
    } : {
      cpp: `// Optimal ${pattern} Solution for ${cleanTitle}\n// Algorithm strategy: ${pattern}\n// Time: ${known?.timeComplexity || prob.timeComplexity || 'O(N)'} | Space: ${known?.spaceComplexity || prob.spaceComplexity || 'O(1)'}`,
      java: `// Optimal ${pattern} Solution for ${cleanTitle}\n// Algorithm strategy: ${pattern}`,
      python: `# Optimal ${pattern} Solution for ${cleanTitle}\n# Algorithm strategy: ${pattern}`,
      typescript: `// Optimal ${pattern} Solution for ${cleanTitle}\n// Algorithm strategy: ${pattern}`
    };

    approaches.push({
      id: `optimal-1`,
      name: `1. Optimal Solution (${pattern})`,
      type: 'Optimal Approach',
      tag: 'OPTIMAL',
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
      intuition: optimalIntuition,
      algorithmSteps: optimalSteps,
      timeComplexity: known?.timeComplexity || prob.timeComplexity || 'O(N)',
      spaceComplexity: known?.spaceComplexity || prob.spaceComplexity || 'O(1)',
      code: optimalCode,
    });
  }

  const rawExamples = synthesizeExamplesByTitle(cleanTitle);
  const examples = rawExamples.map(normalizeTufExample);
  const statement = known?.description && known.description.length > 25
    ? known.description
    : `Given the input specifications for "${cleanTitle}", implement the optimal algorithmic solution using the "${pattern}" strategy. Optimize for minimal time and auxiliary space complexity.`;

  return {
    leetcodeId: prob.leetcodeId,
    title: cleanTitle,
    slug,
    difficulty: prob.difficulty,
    pattern,
    topic: prob.topic,
    step: prob.topic,
    articleUrl: prob.articleUrl,
    youtubeUrl: prob.youtubeUrl,
    leetcodeUrl: prob.url || (prob.articleUrl && prob.articleUrl.includes('geeksforgeeks.org') ? prob.articleUrl : `https://leetcode.com/problems/${slug}/`),
    statement,
    examples,
    constraints: [
      prob.timeComplexity ? `Optimal Time Target: ${prob.timeComplexity}` : '1 <= input.length <= 10^5',
      prob.spaceComplexity ? `Optimal Space Target: ${prob.spaceComplexity}` : '-10^9 <= value <= 10^9',
    ],
    isTheory: isTheoryLesson,
    hasLibrarySolution: Boolean(known),
    hasSheetsData: Boolean(hasBrute || hasBetter || hasOptimal),
    approaches,
    bruteForce: approaches.find((a) => a.tag === 'BRUTE'),
    betterApproach: approaches.find((a) => a.tag === 'BETTER'),
    optimalSolution: approaches.find((a) => a.tag === 'OPTIMAL') || approaches[approaches.length - 1],
    edgeCases: known?.edgeCases && known.edgeCases.length > 0 ? known.edgeCases : ['Check empty or single element input boundary.', 'Check extreme values and integer bounds.'],
    commonMistakes: known?.commonMistakes && known.commonMistakes.length > 0 ? known.commonMistakes : ['Not considering edge cases before implementing the solution.'],
  };
}
