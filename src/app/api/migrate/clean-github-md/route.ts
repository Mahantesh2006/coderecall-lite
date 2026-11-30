import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * POST /api/migrate/clean-github-md
 * Deletes all .md files (except README.md) from solutions/ on GitHub.
 * Accepts githubToken and githubRepo in the request body (reads from localStorage via dashboard).
 */
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const token = (body.githubToken || process.env.GITHUB_TOKEN || process.env.GITHUB_PAT || '').trim();
    const repo  = (body.githubRepo  || process.env.GITHUB_REPO  || 'coderecall-solutions').trim();

    if (!token || token === 'ghp_your_copied_token_here') {
      return NextResponse.json({ success: false, error: 'GitHub token not configured. Set it in Settings.' }, { status: 400 });
    }

    const [owner, repoName] = repo.split('/');
    const headers: Record<string, string> = {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github.v3+json',
      'User-Agent': 'CodeRecall-App',
    };

    // List solutions/ directory
    const listRes = await fetch(`https://api.github.com/repos/${owner}/${repoName}/contents/solutions`, { headers });
    if (!listRes.ok) {
      const e = await listRes.json().catch(() => ({ message: listRes.statusText }));
      return NextResponse.json({ success: false, error: `Could not list solutions/: ${e.message}` }, { status: 500 });
    }

    const files: Array<{ name: string; path: string; sha: string; type: string }> = await listRes.json();
    const mdFiles = files.filter(f => f.type === 'file' && f.name.endsWith('.md') && f.name !== 'README.md');

    let deleted = 0;
    const errors: string[] = [];

    for (const file of mdFiles) {
      const delRes = await fetch(`https://api.github.com/repos/${owner}/${repoName}/contents/${file.path}`, {
        method: 'DELETE',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `chore: remove ${file.name} (code-only sync)`,
          sha: file.sha,
        }),
      });
      if (delRes.ok) {
        deleted++;
      } else {
        const e = await delRes.json().catch(() => ({ message: delRes.statusText }));
        errors.push(`${file.name}: ${e.message}`);
      }
    }

    return NextResponse.json({
      success: true,
      deleted,
      total: mdFiles.length,
      errors: errors.length ? errors : undefined,
      message: `Deleted ${deleted} of ${mdFiles.length} .md files from solutions/ in ${repo}.`,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Cleanup failed';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ message: 'POST to this endpoint to clean .md files from GitHub solutions/ folder.' });
}
