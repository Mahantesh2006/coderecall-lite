import { NextResponse } from 'next/server';
import { getDueProblems, updateSM2, getTelemetryMetrics } from '@/lib/db';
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
  try {
    const dueProblems = await getDueProblems();
    const enhanced = dueProblems.map((p) => enhanceProblemWithKnownSolution(p));

    return NextResponse.json(
      {
        success: true,
        count: enhanced.length,
        data: enhanced,
        metrics: await getTelemetryMetrics(),
      },
      { headers: corsHeaders() }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to fetch review queue';
    return NextResponse.json({ success: false, error: message }, { status: 500, headers: corsHeaders() });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { problemId, id, quality } = body;
    const targetId = String(problemId || id || '');

    if (!targetId) {
      return NextResponse.json(
        { success: false, error: 'problemId is required' },
        { status: 400, headers: corsHeaders() }
      );
    }

    if (typeof quality !== 'number' || quality < 1 || quality > 5) {
      return NextResponse.json(
        { success: false, error: 'Quality score must be a number between 1 and 5' },
        { status: 400, headers: corsHeaders() }
      );
    }

    const updated = await updateSM2(targetId, quality);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: 'Problem not found in review queue' },
        { status: 404, headers: corsHeaders() }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: updated,
        metrics: await getTelemetryMetrics(),
      },
      { headers: corsHeaders() }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Review submission failed';
    return NextResponse.json({ success: false, error: message }, { status: 500, headers: corsHeaders() });
  }
}
