import { Problem } from './types';
import { enhanceProblemWithKnownSolution, isCodeStub, isSyntheticHallucinatedCode } from './problemLibrary';

export function getFileExtension(lang?: string): string {
  const l = (lang || 'cpp').toLowerCase();
  if (l.includes('python') || l === 'py') return 'py';
  if (l.includes('typescript') || l === 'ts') return 'ts';
  if (l.includes('javascript') || l === 'js') return 'js';
  if (l.includes('java')) return 'java';
  if (l.includes('c#') || l.includes('csharp')) return 'cs';
  if (l.includes('go') || l.includes('golang')) return 'go';
  if (l.includes('rust') || l === 'rs') return 'rs';
  return 'cpp'; // default
}

export const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function chunkArray<T>(items: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
}

export async function commitFileToGitHub(params: {
  owner: string;
  repoName: string;
  token: string;
  path: string;
  content: string;
  message: string;
  retries?: number;
}): Promise<{ success: boolean; url?: string; error?: string }> {
  const { owner, repoName, token, path, content, message, retries = 2 } = params;
  const apiUrl = `https://api.github.com/repos/${owner}/${repoName}/contents/${path}`;
  const contentBase64 = Buffer.from(content, 'utf-8').toString('base64');
  const headers = {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
    Accept: 'application/vnd.github.v3+json',
    'User-Agent': 'CodeRecall-App',
  };

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      // GET existing sha (for updates)
      let sha: string | undefined;
      try {
        const checkRes = await fetch(apiUrl, { headers, cache: 'no-store' });
        if (checkRes.ok) {
          const existing = await checkRes.json();
          sha = existing.sha;
        }
      } catch {
        // Ignore read failure and attempt initial commit
      }

      const putRes = await fetch(apiUrl, {
        method: 'PUT',
        headers,
        body: JSON.stringify({ message, content: contentBase64, sha }),
        cache: 'no-store',
      });

      if (putRes.ok) {
        const resData = await putRes.json();
        return {
          success: true,
          url: resData.content?.html_url ?? `https://github.com/${owner}/${repoName}/blob/main/${path}`,
        };
      }

      // Handle Rate Limiting / Secondary Rate Limiting
      if (putRes.status === 403 || putRes.status === 429) {
        const retryAfterSec = parseInt(putRes.headers.get('retry-after') || '2', 10);
        console.warn(`[githubSync] Rate limit hit on ${path}, waiting ${retryAfterSec}s before attempt ${attempt + 1}`);
        await delay(Math.max(retryAfterSec * 1000, 2000));
        continue;
      }

      // Handle SHA conflict (409)
      if (putRes.status === 409 && attempt < retries) {
        console.warn(`[githubSync] SHA conflict (409) for ${path}, retrying with refreshed SHA...`);
        await delay(300);
        continue;
      }

      const errData = await putRes.json().catch(() => ({ message: putRes.statusText }));
      return { success: false, error: errData.message || `GitHub HTTP ${putRes.status}` };
    } catch (err: unknown) {
      if (attempt >= retries) {
        const msg = err instanceof Error ? err.message : 'GitHub API request failed';
        return { success: false, error: msg };
      }
      await delay(500);
    }
  }

  return { success: false, error: 'Exceeded maximum commit retries' };
}

export function buildMarkdownNotes(prob: Problem): string {
  const cleanTitle = prob.title.replace(/^\d+\.\s*/, '').trim();
  const slug = (prob.slug || cleanTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')).toLowerCase();
  
  return `# LeetCode #${prob.leetcodeId}: ${cleanTitle}

- **Difficulty**: ${prob.difficulty}
- **Pattern**: ${prob.pattern || 'Algorithm'}
- **Time Complexity**: ${prob.timeComplexity || 'O(N)'}
- **Space Complexity**: ${prob.spaceComplexity || 'O(1)'}
- **LeetCode URL**: https://leetcode.com/problems/${slug}/

## Intuition
${prob.intuition || 'No intuition recorded yet.'}

## Strategy
${(prob.strategy || []).map((s) => `- ${s}`).join('\n')}

## Optimal Solution
${prob.optimalSolution || 'Refer to solution code implementation.'}

## Complexity Analysis
- **Time**: \`${prob.timeComplexity || 'O(N)'}\`
- **Space**: \`${prob.spaceComplexity || 'O(1)'}\`

---
*Synced automatically via [CodeRecall](https://code-recall-one.vercel.app)*
`;
}

/**
 * Syncs a single problem to GitHub with safe sequential execution and standardized paths:
 * `solutions/0409-longest-palindrome.cpp` and `solutions/0409-longest-palindrome.md`
 */
export async function syncProblemToGitHub(
  rawProb: Problem,
  token?: string,
  repo?: string
): Promise<{ success: boolean; error?: string; url?: string }> {
  const ghToken = (token || process.env.GITHUB_TOKEN || process.env.GITHUB_PAT || process.env.GH_TOKEN)?.trim();
  const targetRepo = (repo || process.env.GITHUB_REPO || 'coderecall-solutions').trim();

  if (!ghToken) {
    return { success: false, error: 'GitHub Token is not configured.' };
  }

  const [owner, repoName] = targetRepo.split('/');
  if (!owner || !repoName) {
    return { success: false, error: `Invalid repository format: "${targetRepo}". Expected "owner/repo".` };
  }

  try {
    const prob = enhanceProblemWithKnownSolution(rawProb);
    const paddedId = String(prob.leetcodeId || 0).padStart(4, '0');
    const cleanSlug = (prob.slug || prob.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')).toLowerCase();
    const ext = getFileExtension(prob.language);
    
    // Standardized paths
    const codeFileName = `${paddedId}-${cleanSlug}.${ext}`;
    const codeFilePath = `solutions/${codeFileName}`;
    const mdFileName = `${paddedId}-${cleanSlug}.md`;
    const mdFilePath = `solutions/${mdFileName}`;

    const getCleanCode = (c?: string) => (c && !isCodeStub(c) && !isSyntheticHallucinatedCode(c)) ? c.trim() : '';
    const userCode = getCleanCode(prob.code);
    const pyCode = getCleanCode((prob.solutionCode && typeof prob.solutionCode === 'object' && (prob.solutionCode as Record<string, string>).python) || '');
    const cppCode = getCleanCode((prob.solutionCode && typeof prob.solutionCode === 'object' && (prob.solutionCode as Record<string, string>).cpp) || '');
    const tsCode = getCleanCode((prob.solutionCode && typeof prob.solutionCode === 'object' && (prob.solutionCode as Record<string, string>).typescript) || '');
    const javaCode = getCleanCode((prob.solutionCode && typeof prob.solutionCode === 'object' && (prob.solutionCode as Record<string, string>).java) || '');

    const codeContent = userCode || cppCode || pyCode || tsCode || javaCode || `// Solution for ${prob.title}`;
    const header = buildHeaderComment(prob, ext);
    const finalContent = `${header}\n\n${codeContent}`;

    // 1. Commit solution code file
    const codeResult = await commitFileToGitHub({
      owner,
      repoName,
      token: ghToken,
      path: codeFilePath,
      content: finalContent,
      message: `feat: add LeetCode #${prob.leetcodeId} ${prob.title} (${ext})`,
    });

    // 2. 200ms pause to respect GitHub rate limits
    await delay(200);

    // 3. Commit markdown notes file (graceful error capture)
    try {
      const mdContent = buildMarkdownNotes(prob);
      await commitFileToGitHub({
        owner,
        repoName,
        token: ghToken,
        path: mdFilePath,
        content: mdContent,
        message: `docs: add LeetCode #${prob.leetcodeId} notes (${cleanSlug}.md)`,
      });
    } catch (mdErr) {
      console.warn(`[githubSync] Non-blocking markdown note sync warning for #${prob.leetcodeId}:`, mdErr);
    }

    return codeResult;
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error syncing problem to GitHub';
    return { success: false, error: msg };
  }
}

export function buildHeaderComment(prob: Problem, ext: string): string {
  const sep = '/'.repeat(60);
  const commentChar = ext === 'py' ? '#' : '//';
  const lines = [
    `${commentChar} ${sep}`,
    `${commentChar} LeetCode #${prob.leetcodeId}: ${prob.title}`,
    `${commentChar} Difficulty : ${prob.difficulty}`,
    `${commentChar} Pattern    : ${prob.pattern || 'Algorithm'}`,
    `${commentChar} Time       : ${prob.timeComplexity || 'O(N)'}`,
    `${commentChar} Space      : ${prob.spaceComplexity || 'O(1)'}`,
    `${commentChar} URL        : https://leetcode.com/problems/${prob.slug}/`,
    `${commentChar} Synced via : CodeRecall (https://code-recall-one.vercel.app)`,
    `${commentChar} ${sep}`,
  ];
  return lines.join('\n');
}
