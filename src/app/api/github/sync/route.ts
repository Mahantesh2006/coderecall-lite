import { NextResponse } from 'next/server';
import { getAllProblems, getProblem } from '@/lib/db';
import { Problem } from '@/lib/types';
import {
  syncProblemToGitHub,
  getFileExtension,
  buildHeaderComment,
  buildMarkdownNotes,
  delay,
} from '@/lib/githubSync';
import { enhanceProblemWithKnownSolution } from '@/lib/problemLibrary';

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

export async function GET() {
  const token = (process.env.GITHUB_TOKEN || process.env.GITHUB_PAT || process.env.GH_TOKEN)?.trim();
  const repo = (process.env.GITHUB_REPO || 'coderecall-solutions').trim();
  return NextResponse.json(
    {
      success: true,
      configured: !!token,
      repo,
      message: token
        ? 'GitHub integration is configured and active.'
        : 'GitHub Token is not configured. Add GITHUB_TOKEN environment variable in Vercel or .env.local.',
      setupGuide: 'https://github.com/settings/tokens',
    },
    { headers: corsHeaders() }
  );
}

function buildReadmeContent(problems: Problem[]): string {
  const sorted = [...problems].sort((a, b) => (a.leetcodeId ?? 0) - (b.leetcodeId ?? 0));

  const rows = sorted.map((p) => {
    const id = String(p.leetcodeId ?? 0).padStart(4, '0');
    const slug = (p.slug || p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'));
    const baseName = `${id}-${slug}`;
    const ext = getFileExtension(p.language);
    const diff = p.difficulty === 'EASY' ? '🟢' : p.difficulty === 'HARD' ? '🔴' : '🟡';
    const leetcodeUrl = `https://leetcode.com/problems/${slug}/`;
    return `| ${diff} | [#${p.leetcodeId} ${p.title}](${leetcodeUrl}) | [Code](${baseName}.${ext}) · [Notes](${baseName}.md) | ${p.pattern || ''} |`;
  });

  return `# 📚 CodeRecall — Solutions Index

Auto-synced from [CodeRecall](https://code-recall-one.vercel.app) · ${problems.length} problems

| Diff | Problem | Solution | Pattern |
|------|---------|----------|---------|
${rows.join('\n')}

---
*Last updated: ${new Date().toUTCString()}*
`;
}

const BATCH_SIZE = 25;

/**
 * Commits solutions in chunked atomic batches (25 items per commit) using GitHub's Git Trees API.
 * Chains commits progressively so there is no payload truncation or timeout even for 100+ problems.
 */
async function pushAtomicBatch(
  problems: Problem[],
  token: string,
  repo: string
): Promise<{ pushedCount: number; errors: string[] }> {
  const [owner, repoName] = repo.split('/');
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github.v3+json',
    'Content-Type': 'application/json',
    'User-Agent': 'CodeRecall-App',
  };

  try {
    // 1. Get latest commit SHA of main branch
    const refRes = await fetch(`https://api.github.com/repos/${owner}/${repoName}/git/ref/heads/main`, {
      headers,
      cache: 'no-store',
    });
    if (!refRes.ok) {
      throw new Error(`Failed to fetch main branch ref: ${refRes.statusText}`);
    }
    const refData = await refRes.json();
    let currentCommitSha = refData.object.sha;

    let totalPushed = 0;
    const errors: string[] = [];
    const chunks: Problem[][] = [];
    for (let i = 0; i < problems.length; i += BATCH_SIZE) {
      chunks.push(problems.slice(i, i + BATCH_SIZE));
    }

    console.log(`[pushAtomicBatch] Syncing ${problems.length} problems across ${chunks.length} atomic chunk(s)...`);

    for (let chunkIdx = 0; chunkIdx < chunks.length; chunkIdx++) {
      const chunk = chunks[chunkIdx];
      const isLastChunk = chunkIdx === chunks.length - 1;
      const treeItems: Array<{ path: string; mode: '100644'; type: 'blob'; content: string }> = [];

      for (const rawProb of chunk) {
        const prob = enhanceProblemWithKnownSolution(rawProb);
        const paddedId = String(prob.leetcodeId || 0).padStart(4, '0');
        const cleanSlug = (prob.slug || prob.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')).toLowerCase();
        const ext = getFileExtension(prob.language);
        const fileName = `${paddedId}-${cleanSlug}.${ext}`;
        const filePath = `solutions/${fileName}`;
        const mdPath = `solutions/${paddedId}-${cleanSlug}.md`;

        const pyCode = (prob.solutionCode && typeof prob.solutionCode === 'object' && (prob.solutionCode as Record<string, string>).python) || '';
        const cppCode = (prob.solutionCode && typeof prob.solutionCode === 'object' && (prob.solutionCode as Record<string, string>).cpp) || '';
        const tsCode = (prob.solutionCode && typeof prob.solutionCode === 'object' && (prob.solutionCode as Record<string, string>).typescript) || '';
        const javaCode = (prob.solutionCode && typeof prob.solutionCode === 'object' && (prob.solutionCode as Record<string, string>).java) || '';

        const codeContent = prob.code || cppCode || pyCode || tsCode || javaCode || `// Solution for ${prob.title}`;
        const header = buildHeaderComment(prob, ext);
        const finalContent = `${header}\n\n${codeContent}`;

        treeItems.push({
          path: filePath,
          mode: '100644',
          type: 'blob',
          content: finalContent,
        });

        treeItems.push({
          path: mdPath,
          mode: '100644',
          type: 'blob',
          content: buildMarkdownNotes(prob),
        });
      }

      // Add or update README.md on the last batch containing all target problems
      if (isLastChunk) {
        const readmeContent = buildReadmeContent(problems);
        treeItems.push({
          path: 'solutions/README.md',
          mode: '100644',
          type: 'blob',
          content: readmeContent,
        });
      }

      // Create Git Tree for this chunk
      const treeRes = await fetch(`https://api.github.com/repos/${owner}/${repoName}/git/trees`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          base_tree: currentCommitSha,
          tree: treeItems,
        }),
        cache: 'no-store',
      });

      if (!treeRes.ok) {
        const err = await treeRes.json().catch(() => ({ message: treeRes.statusText }));
        throw new Error(`Git tree creation failed for chunk ${chunkIdx + 1}: ${err.message}`);
      }
      const treeData = await treeRes.json();
      const newTreeSha = treeData.sha;

      // Create Commit for this chunk
      const startNum = chunkIdx * BATCH_SIZE + 1;
      const endNum = Math.min((chunkIdx + 1) * BATCH_SIZE, problems.length);
      const commitRes = await fetch(`https://api.github.com/repos/${owner}/${repoName}/git/commits`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          message: `feat: sync solutions ${startNum}-${endNum} of ${problems.length} (batch ${chunkIdx + 1}/${chunks.length})`,
          tree: newTreeSha,
          parents: [currentCommitSha],
        }),
        cache: 'no-store',
      });

      if (!commitRes.ok) {
        const err = await commitRes.json().catch(() => ({ message: commitRes.statusText }));
        throw new Error(`Git commit creation failed for chunk ${chunkIdx + 1}: ${err.message}`);
      }
      const commitData = await commitRes.json();
      const newCommitSha = commitData.sha;

      // Advance main ref
      const updateRefRes = await fetch(`https://api.github.com/repos/${owner}/${repoName}/git/refs/heads/main`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify({
          sha: newCommitSha,
        }),
        cache: 'no-store',
      });

      if (!updateRefRes.ok) {
        const err = await updateRefRes.json().catch(() => ({ message: updateRefRes.statusText }));
        throw new Error(`Git ref update failed for chunk ${chunkIdx + 1}: ${err.message}`);
      }

      currentCommitSha = newCommitSha;
      totalPushed += chunk.length;

      // Pause briefly between chunk commits to avoid GitHub abuse detection
      if (!isLastChunk) {
        await delay(300);
      }
    }

    return { pushedCount: totalPushed, errors };
  } catch (err: unknown) {
    console.warn('[pushAtomicBatch] Chunked tree push encountered issue, initiating resilient fallback:', err);
    return pushFallbackBatch(problems, token, repo);
  }
}

/**
 * Resilient fallback push with controlled concurrency and exponential backoff
 */
async function pushFallbackBatch(
  problems: Problem[],
  token: string,
  repo: string
): Promise<{ pushedCount: number; errors: string[] }> {
  let pushedCount = 0;
  const errors: string[] = [];

  const CONCURRENCY = 4;
  for (let i = 0; i < problems.length; i += CONCURRENCY) {
    const batch = problems.slice(i, i + CONCURRENCY);
    const results = await Promise.allSettled(
      batch.map((prob) => syncProblemToGitHub(prob, token, repo))
    );

    results.forEach((res, idx) => {
      const prob = batch[idx];
      if (res.status === 'fulfilled') {
        if (res.value.success) {
          pushedCount++;
        } else {
          errors.push(`#${prob.leetcodeId} ${prob.title}: ${res.value.error || 'unknown error'}`);
        }
      } else {
        errors.push(`#${prob.leetcodeId} ${prob.title}: ${res.reason?.message || 'request rejected'}`);
      }
    });

    if (i + CONCURRENCY < problems.length) {
      await delay(350);
    }
  }

  return { pushedCount, errors };
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { problemId, syncAll, githubToken, githubRepo } = body;

    const token = (githubToken || process.env.GITHUB_TOKEN || process.env.GITHUB_PAT || process.env.GH_TOKEN)?.trim();
    const repo = (githubRepo || process.env.GITHUB_REPO || 'coderecall-solutions').trim();

    if (!token) {
      return NextResponse.json(
        {
          success: false,
          configured: false,
          error: 'GitHub Token is not configured.',
          message:
            'Add GITHUB_TOKEN in Vercel → Project Settings → Environment Variables. Generate a Personal Access Token with repo scope.',
          setupGuide: 'https://github.com/settings/tokens',
        },
        { status: 200, headers: corsHeaders() }
      );
    }

    let targetProblems: Problem[] = [];
    if (syncAll) {
      targetProblems = await getAllProblems();
    } else if (problemId) {
      const prob = await getProblem(String(problemId));
      if (prob) targetProblems = [prob];
    } else {
      // Sync all available problems if neither syncAll nor problemId is explicitly restricted
      targetProblems = await getAllProblems();
    }

    if (targetProblems.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No problems found in the database to sync.' },
        { status: 404, headers: corsHeaders() }
      );
    }

    const { pushedCount, errors } = await pushAtomicBatch(targetProblems, token, repo);

    const success = pushedCount > 0;
    return NextResponse.json(
      {
        success,
        pushedCount,
        total: targetProblems.length,
        errors: errors.length > 0 ? errors.slice(0, 10) : undefined,
        repo,
        message: success
          ? `Successfully synced ${pushedCount} of ${targetProblems.length} problem solutions & markdown breakdowns to ${repo}.`
          : `Sync completed with errors. First error: ${errors[0] || 'unknown'}`,
      },
      { headers: corsHeaders() }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'GitHub sync failed';
    return NextResponse.json({ success: false, error: message }, { status: 500, headers: corsHeaders() });
  }
}
