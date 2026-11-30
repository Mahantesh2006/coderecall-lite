import { NextResponse } from 'next/server';
import {
  getAllProblems,
  addProblem,
  findExistingSubmission,
  getTelemetryMetrics,
  getWeakTopics,
  syncFromLeetCode,
} from '@/lib/db';
import { enhanceProblemWithKnownSolution, isCodeStub, isSyntheticHallucinatedCode } from '@/lib/problemLibrary';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const maxDuration = 60;

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS, DELETE',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Cache-Control': 'public, max-age=5, stale-while-revalidate=30',
  };
}


export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders() });
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const filter = searchParams.get('filter');
  const search = searchParams.get('search')?.toLowerCase();
  const autoSync = searchParams.get('autosync');

  if (autoSync === 'true') {
    try {
      const syncUser = process.env.LEETCODE_USERNAME;
      if (syncUser) {
        await syncFromLeetCode(syncUser, { limit: 50 });
      }
    } catch (err) {
      console.warn('[api/problems] Background LeetCode auto-sync warning:', err);
    }
  }

  let problems = await getAllProblems();

  // Always default to latest solved/updated/synced first
  problems = [...problems].sort((a, b) => {
    const aTime = new Date(a.solvedAt || a.createdAt || a.updatedAt || 0).getTime();
    const bTime = new Date(b.solvedAt || b.createdAt || b.updatedAt || 0).getTime();
    return bTime - aTime;
  });

  if (search) {
    problems = problems.filter(
      (p) =>
        p.title.toLowerCase().includes(search) ||
        p.pattern.toLowerCase().includes(search) ||
        (p.topics && p.topics.some((t) => t.toLowerCase().includes(search))) ||
        String(p.leetcodeId).includes(search)
    );
  }

  if (filter === 'due') {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    problems = problems.filter((p) => {
      const nextDate = new Date(p.nextReview);
      nextDate.setHours(0, 0, 0, 0);
      return nextDate <= now;
    });
  } else if (filter === 'EASY' || filter === 'MEDIUM' || filter === 'HARD') {
    problems = problems.filter((p) => p.difficulty === filter);
  } else if (filter === 'recent') {
    problems = [...problems].sort(
      (a, b) =>
        new Date(b.solvedAt || b.createdAt || 0).getTime() -
        new Date(a.solvedAt || a.createdAt || 0).getTime()
    );
  }

  const enhancedProblems = problems.map((p) => enhanceProblemWithKnownSolution(p));

  return NextResponse.json(
    {
      success: true,
      data: enhancedProblems,
      metrics: await getTelemetryMetrics(),
      weakTopics: await getWeakTopics(),
    },
    { headers: corsHeaders() }
  );
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    let leetcodeId = Number(body.leetcodeId);
    let title = body.title;

    if ((!leetcodeId || isNaN(leetcodeId) || leetcodeId <= 0 || !title) && body.slug) {
      try {
        const { fetchQuestionDetails } = await import('@/lib/leetcode');
        const details = await fetchQuestionDetails(body.slug);
        if (details?.questionFrontendId) {
          leetcodeId = parseInt(details.questionFrontendId, 10);
        }
        if (!title && details?.title) {
          title = details.title;
        }
      } catch (e) {}
    }

    if (!title || !leetcodeId || isNaN(leetcodeId) || leetcodeId <= 0) {
      return NextResponse.json(
        { success: false, error: 'Valid problem title and numeric LeetCode ID (> 0) are required' },
        { status: 400, headers: corsHeaders() }
      );
    }

    const payload = {
      ...body,
      title,
      leetcodeId,
    };

    console.log('[api/problems] Received submission payload:', { title: payload.title, codeLength: payload.code?.length || 0 });

    if (payload.submissionId) {
      const existingSub = await findExistingSubmission(payload.submissionId, undefined);
      const incomingHasRealCode = payload.code && !isCodeStub(payload.code) && !isSyntheticHallucinatedCode(payload.code);
      const existingHasRealCode = existingSub?.code && !isCodeStub(existingSub.code) && !isSyntheticHallucinatedCode(existingSub.code);

      if (existingSub && existingSub.submissionId === payload.submissionId && existingHasRealCode && !incomingHasRealCode) {
        return NextResponse.json(
          {
            success: true,
            message: 'Duplicate submission detected. Submission already synchronized.',
            isDuplicate: true,
            data: existingSub,
          },
          { headers: corsHeaders() }
        );
      }
    }

    const ghToken = (body.githubToken || process.env.GITHUB_TOKEN || process.env.GITHUB_PAT || process.env.GH_TOKEN)?.trim();
    const ghRepo = (body.githubRepo || process.env.GITHUB_REPO || 'coderecall-solutions').trim();

    const saved = await addProblem({
      ...payload,
      githubToken: ghToken,
      githubRepo: ghRepo,
    });


    return NextResponse.json(
      {
        success: true,
        message: 'Accepted LeetCode submission successfully synchronized with CodeRecall.',
        isDuplicate: false,
        data: saved,
      },
      { status: 201, headers: corsHeaders() }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to save problem';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500, headers: corsHeaders() }
    );
  }
}


