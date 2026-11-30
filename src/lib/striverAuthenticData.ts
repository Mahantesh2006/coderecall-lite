import authenticData from '@/data/striverAuthenticArticles.json';
import { SheetProblem } from './sheetsData';
import { StriverArticleProblem, ApproachDetails } from './striverArticleData';
import { STRIVER_SOLUTIONS_LIBRARY } from './striverSolutionsLibrary';

interface RawTufApproach {
  id: string;
  name: string;
  type: string;
  title: string;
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

interface RawTufArticle {
  id?: string;
  name: string;
  slug: string;
  articleUrl: string;
  youtubeUrl?: string;
  leetcodeUrl?: string;
  difficulty?: string;
  statement: string;
  examples: { input: string; output: string; explanation?: string }[];
  approaches: RawTufApproach[];
}

const articlesRecord = authenticData as unknown as Record<string, RawTufArticle>;

/**
 * Strips Next.js SSR hydration artifacts and SVG paths accidentally captured during scraping.
 */
export function cleanScrapingArtifacts(str: string | undefined): string {
  if (!str) return '';
  return str
    .replace(/self\.__next_f\.push\(\[[^\]]*\]\)/g, '')
    .replace(/self\.__next_f\.push\([^)]*\)/g, '')
    .replace(/self\.__next_f[^"]*">/g, '')
    .replace(/\s*self\.__next_f.*$/gi, '')
    .replace(/<svg[^>]*>[\s\S]*?<\/svg>/gi, '')
    .replace(/[a-zA-Z0-9_-]+\.svg/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/**
 * Clean and normalize TakeUForward examples so that Input, Output, and Explanation
 * are cleanly separated into their respective fields.
 */
export function normalizeTufExample(ex: { input: string; output: string; explanation?: string }): {
  input: string;
  output: string;
  explanation?: string;
} {
  let inStr = cleanScrapingArtifacts(ex.input || '');
  let outStr = cleanScrapingArtifacts(ex.output || '');
  let expStr = cleanScrapingArtifacts(ex.explanation || '');

  // Case 1: "Output:" is embedded inside the input string
  if (/output\s*:/i.test(inStr)) {
    const parts = inStr.split(/output\s*:/i);
    inStr = parts[0].trim();
    let remaining = parts.slice(1).join('Output:').trim();

    // Check if "Explanation:" is also embedded after Output
    if (/explanation\s*:/i.test(remaining)) {
      const expParts = remaining.split(/explanation\s*:/i);
      if (!outStr) outStr = expParts[0].trim();
      if (!expStr) expStr = expParts.slice(1).join('Explanation:').trim();
    } else {
      if (!outStr) outStr = remaining;
    }
  }

  // Clean trailing punctuation or label keywords from input/output
  inStr = inStr.replace(/^input\s*:\s*/i, '').trim();
  outStr = outStr.replace(/^output\s*:\s*/i, '').trim();
  if (expStr) expStr = expStr.replace(/^explanation\s*:\s*/i, '').trim();

  // If output is still empty, check if input has "=>" or "=" pattern
  if (!outStr && inStr.includes('=>')) {
    const parts = inStr.split('=>');
    inStr = parts[0].trim();
    outStr = parts[1].trim();
  }

  return {
    input: inStr || 'Standard input',
    output: outStr || 'Expected output',
    explanation: expStr || undefined,
  };
}

function extractPathSlug(url: string | undefined): string {
  if (!url) return '';
  try {
    const u = new URL(url.startsWith('http') ? url : `https://takeuforward.org/${url}`);
    const parts = u.pathname.split('/').filter(Boolean);
    return parts[parts.length - 1] || '';
  } catch {
    const parts = url.split('/').filter(Boolean);
    return parts[parts.length - 1] || '';
  }
}

function normalizeKey(str: string): string {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function normalizeAlphanumeric(str: string): string {
  return str.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function normalizeUrl(url: string): string {
  return url.trim().toLowerCase().replace(/\/+$/, '');
}

// Build optimized multi-strategy search indices
const byUrl = new Map<string, RawTufArticle>();
const bySlug = new Map<string, RawTufArticle>();
const byId = new Map<string, RawTufArticle>();
const byTitle = new Map<string, RawTufArticle>();
const allIndexedArticles: {
  art: RawTufArticle;
  urlNorm: string;
  pathSlugs: string[];
  nameNorm: string;
  nameAlphanum: string;
}[] = [];

for (const [url, item] of Object.entries(articlesRecord)) {
  if (!item) continue;
  const normUrl = normalizeUrl(url);
  byUrl.set(normUrl, item);
  if (item.articleUrl) {
    byUrl.set(normalizeUrl(item.articleUrl), item);
  }

  if (item.slug) {
    bySlug.set(item.slug.toLowerCase(), item);
    bySlug.set(normalizeKey(item.slug), item);
  }

  if (item.id) {
    byId.set(String(item.id), item);
  }

  if (item.name) {
    byTitle.set(normalizeKey(item.name), item);
    const clean = item.name.replace(/^\d+\.\s*/, '').replace(/['"]/g, '');
    byTitle.set(normalizeKey(clean), item);
  }

  const artPathSlug = extractPathSlug(url).toLowerCase();
  const articleUrlPathSlug = extractPathSlug(item.articleUrl).toLowerCase();
  const leetcodeSlug = extractPathSlug(item.leetcodeUrl).toLowerCase();
  const itemSlug = (item.slug || '').toLowerCase();

  allIndexedArticles.push({
    art: item,
    urlNorm: normalizeAlphanumeric(url),
    pathSlugs: [artPathSlug, articleUrlPathSlug, leetcodeSlug, itemSlug].filter(Boolean),
    nameNorm: normalizeKey(item.name),
    nameAlphanum: normalizeAlphanumeric(item.name),
  });
}

/**
 * Smart matcher: finds the exact TakeUForward article for any sheet problem using
 * multiple robust indexing strategies (exact URL, path slug, LeetCode slug, title match).
 */
export function findAuthenticTufArticle(prob: SheetProblem): StriverArticleProblem | null {
  const cleanTitle = prob.title.replace(/^\d+\.\s*/, '').trim();
  const slug = (prob.slug || normalizeKey(cleanTitle)).toLowerCase();
  const pUrlNorm = prob.articleUrl ? normalizeAlphanumeric(prob.articleUrl) : '';
  const pPathSlug = extractPathSlug(prob.articleUrl).toLowerCase();
  const pLeetcodeSlug = extractPathSlug(prob.url).toLowerCase();
  const pTitleAlphanum = normalizeAlphanumeric(cleanTitle);

  let raw: RawTufArticle | undefined;

  // 1. Exact match by Article URL
  if (prob.articleUrl) {
    const normUrl = normalizeUrl(prob.articleUrl);
    raw = byUrl.get(normUrl);
  }

  // 2. Direct Slug / LeetCode slug lookup in Map
  if (!raw && slug) {
    raw = bySlug.get(slug) || bySlug.get(normalizeKey(slug));
  }

  // 3. Match by LeetCode / problem ID
  if (!raw && prob.leetcodeId) {
    raw = byId.get(String(prob.leetcodeId));
  }

  // 4. Match by Normalized Title in Map
  if (!raw) {
    const normTitle = normalizeKey(cleanTitle);
    raw = byTitle.get(normTitle);
    if (!raw) {
      const cleanNoQuotes = cleanTitle.replace(/['"]/g, '');
      raw = byTitle.get(normalizeKey(cleanNoQuotes));
    }
  }

  // 5. Smart Path Slug / LeetCode Slug matching
  if (!raw) {
    const targetSlugs = [slug, pLeetcodeSlug, pPathSlug].filter(
      (s) => s && s !== 'strivers-a2z-dsa-course' && s.length > 2
    );

    for (const target of targetSlugs) {
      const found = allIndexedArticles.find((a) => a.pathSlugs.includes(target));
      if (found) {
        raw = found.art;
        break;
      }
    }
  }

  // 6. Alphanumeric title and substring match
  if (!raw && pTitleAlphanum.length >= 4) {
    const found = allIndexedArticles.find((a) => {
      if (a.nameAlphanum === pTitleAlphanum) return true;
      if (pTitleAlphanum.length >= 6 && (a.nameAlphanum.includes(pTitleAlphanum) || pTitleAlphanum.includes(a.nameAlphanum))) {
        return true;
      }
      return false;
    });
    if (found) {
      raw = found.art;
    }
  }

  // 7. Substring path matching
  if (!raw && slug && slug.length >= 6) {
    const found = allIndexedArticles.find((a) => a.pathSlugs.some((ps) => ps.includes(slug) || slug.includes(ps)));
    if (found) {
      raw = found.art;
    }
  }

  if (!raw || !raw.approaches || raw.approaches.length === 0) {
    return null;
  }

  const totalApps = raw.approaches.length;

  // Map and clean approaches
  const approaches: ApproachDetails[] = raw.approaches.map((app, idx) => {
    const cleanName = cleanScrapingArtifacts(app.name || app.title || app.type);
    const cleanTitleStr = cleanScrapingArtifacts(app.title);
    const cleanIntuition = cleanScrapingArtifacts(app.intuition);
    const cleanSteps = (app.algorithmSteps || []).map((s) => cleanScrapingArtifacts(s)).filter(Boolean);

    // Accurate tagging logic based on total approaches count & names
    let tag: 'BRUTE' | 'BETTER' | 'OPTIMAL' = 'OPTIMAL';
    let typeName: 'Brute Force' | 'Better Approach' | 'Optimal Approach' = 'Optimal Approach';

    const lowerName = `${cleanName} ${cleanTitleStr} ${app.type}`.toLowerCase();

    if (totalApps === 1) {
      tag = 'OPTIMAL';
      typeName = 'Optimal Approach';
    } else if (totalApps === 2) {
      if (idx === 0) {
        tag = 'BRUTE';
        typeName = 'Brute Force';
      } else {
        tag = 'OPTIMAL';
        typeName = 'Optimal Approach';
      }
    } else {
      // 3 or more approaches
      if (idx === 0 || lowerName.includes('brute')) {
        tag = 'BRUTE';
        typeName = 'Brute Force';
      } else if (idx === totalApps - 1 || lowerName.includes('optimal')) {
        tag = 'OPTIMAL';
        typeName = 'Optimal Approach';
      } else {
        tag = 'BETTER';
        typeName = 'Better Approach';
      }
    }

    // Explicit override if name indicates Optimal
    if (lowerName.includes('optimal')) {
      tag = 'OPTIMAL';
      typeName = 'Optimal Approach';
    } else if (lowerName.includes('brute') && idx !== totalApps - 1) {
      tag = 'BRUTE';
      typeName = 'Brute Force';
    }

    const badgeColor =
      tag === 'BRUTE'
        ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
        : tag === 'BETTER'
        ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
        : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';

    return {
      id: app.id || `approach-${idx}`,
      name: cleanName || `${idx + 1}. ${typeName}`,
      type: typeName,
      title: cleanTitleStr || undefined,
      tag,
      badgeColor,
      intuition: cleanIntuition,
      algorithmSteps: cleanSteps,
      timeComplexity: cleanScrapingArtifacts(app.timeComplexity) || 'O(N)',
      spaceComplexity: cleanScrapingArtifacts(app.spaceComplexity) || 'O(1)',
      code: {
        cpp: app.code?.cpp || '',
        java: app.code?.java || '',
        python: app.code?.python || '',
        typescript: app.code?.typescript || app.code?.cpp || '',
      },
    };
  });

  const bruteForce = approaches.find((a) => a.tag === 'BRUTE');
  const betterApproach = approaches.find((a) => a.tag === 'BETTER');
  const optimalSolution =
    approaches.slice().reverse().find((a) => a.tag === 'OPTIMAL') || approaches[approaches.length - 1];

  // Clean and normalize examples
  let finalExamples = (raw.examples || []).map(normalizeTufExample);

  // If raw examples are sparse, enrich from library
  if (finalExamples.length <= 1) {
    const libMatch =
      STRIVER_SOLUTIONS_LIBRARY[slug] ||
      STRIVER_SOLUTIONS_LIBRARY[normalizeKey(cleanTitle)] ||
      STRIVER_SOLUTIONS_LIBRARY[normalizeKey(raw.slug || '')];
    if (libMatch?.examples && libMatch.examples.length > finalExamples.length) {
      finalExamples = libMatch.examples.map(normalizeTufExample);
    }
  }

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
    cleanTitle.toLowerCase().includes('basic hashing');

  return {
    leetcodeId: prob.leetcodeId,
    title: cleanTitle,
    slug,
    difficulty: prob.difficulty,
    pattern: prob.pattern || 'Algorithm Strategy',
    topic: prob.topic,
    step: prob.topic,
    articleUrl: raw.articleUrl || prob.articleUrl,
    youtubeUrl: raw.youtubeUrl || prob.youtubeUrl,
    leetcodeUrl: raw.leetcodeUrl || `https://leetcode.com/problems/${slug}/`,
    statement: cleanScrapingArtifacts(raw.statement) || `Solve ${cleanTitle} using the optimal TakeUForward algorithm strategy.`,
    examples: finalExamples,
    constraints: [
      optimalSolution ? `Target Time Complexity: ${optimalSolution.timeComplexity}` : '1 <= N <= 10^5',
      optimalSolution ? `Target Space Complexity: ${optimalSolution.spaceComplexity}` : 'O(1) auxiliary space',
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
      'Extreme element values and boundary duplicates.',
    ],
    commonMistakes: [
      'Violating in-place requirements by allocating extra auxiliary arrays.',
      'Off-by-one boundary errors on pointer loops.',
    ],
  };
}
