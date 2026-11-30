import { NextResponse } from 'next/server';
import { syncFromLeetCode, getAllProblems } from '@/lib/db';

export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const maxDuration = 60;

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

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const username = (body.username || process.env.LEETCODE_USERNAME || '').trim();
    if (!username) {
      return NextResponse.json({ success: false, error: 'LeetCode username is required' }, { status: 400, headers: corsHeaders() });
    }
    const oldUsername = body.oldUsername?.trim();
    const leetcodeSession = body.leetcodeSession?.trim() || process.env.LEETCODE_SESSION?.trim() || undefined;
    const leetcodeCsrf = body.leetcodeCsrf?.trim() || process.env.LEETCODE_CSRF?.trim() || undefined;
    const limit = Math.min(Number(body.limit) || (leetcodeSession ? 200 : 50), 500);
    const sinceTimestamp = body.sinceTimestamp || body.cursor;
    const githubToken = body.githubToken;
    const githubRepo = body.githubRepo;
    const offset = Number(body.offset) || 0;
    console.log('[api/leetcode/sync] Initiating sync:', { username, limit, offset, sinceTimestamp, githubRepo, hasSession: !!leetcodeSession });

    const result = await syncFromLeetCode(username, {
      oldUsername,
      limit,
      sinceTimestamp,
      githubToken,
      githubRepo,
      leetcodeSession,
      leetcodeCsrf,
      offset,
    });

    const allProblems = await getAllProblems();
    return NextResponse.json({ success: true, ...result, problems: allProblems }, { headers: corsHeaders() });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'LeetCode sync failed';
    console.error('[leetcode/sync]', message);
    return NextResponse.json({ success: false, error: message }, { status: 502, headers: corsHeaders() });
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = (searchParams.get('username') || process.env.LEETCODE_USERNAME || '').trim();
  if (!username) {
    return NextResponse.json({ success: false, error: 'Username is required' }, { status: 400, headers: corsHeaders() });
  }

  try {
    const { fetchLeetCodeProfile } = await import('@/lib/leetcode');
    const profile = await fetchLeetCodeProfile(username);
    return NextResponse.json(
      {
        success: true,
        username,
        solvedByDifficulty: profile.submitStats.acSubmissionNum,
      },
      { headers: corsHeaders() }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'LeetCode profile fetch failed';
    return NextResponse.json({ success: false, error: message }, { status: 502, headers: corsHeaders() });
  }
}

