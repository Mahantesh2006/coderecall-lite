import { NextResponse } from 'next/server';
import { isDatabaseConfigured, prisma, ensureTablesExist } from '@/lib/prisma';
import { getAllProblems, addProblem } from '@/lib/db';
import { Problem } from '@/lib/types';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  };
}

export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders() });
}

/**
 * GET /api/backup
 * Downloads complete database backup (problems, solutions, spaced repetition data)
 */
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const download = searchParams.get('download') === 'true';

    const problems = await getAllProblems({ bypassCache: true });

    const userCodeMap: Record<string, string> = {};
    for (const p of problems) {
      const slug = (p.slug || p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')).toLowerCase().trim();
      if (p.code && p.code.trim().length > 10) {
        userCodeMap[slug] = p.code.trim();
      }
    }

    const payload = {
      version: '2.0.0',
      exportedAt: new Date().toISOString(),
      totalProblems: problems.length,
      databaseConfigured: isDatabaseConfigured(),
      userCode: userCodeMap,
      submissions: problems,
    };

    const headers: Record<string, string> = {
      ...corsHeaders(),
      'Content-Type': 'application/json',
    };

    if (download) {
      headers['Content-Disposition'] = `attachment; filename="coderecall_backup_${new Date().toISOString().slice(0, 10)}.json"`;
    }

    return new NextResponse(JSON.stringify(payload, null, 2), {
      status: 200,
      headers,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Backup failed';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}

/**
 * POST /api/backup
 * Restores or imports problems into active database
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const submissions: Partial<Problem>[] = Array.isArray(body.submissions)
      ? body.submissions
      : Array.isArray(body)
      ? body
      : [];

    if (submissions.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No submissions found in payload.' },
        { status: 400 }
      );
    }

    if (isDatabaseConfigured()) {
      await ensureTablesExist();
    }

    let restoredCount = 0;
    for (const sub of submissions) {
      if (!sub.title || !sub.leetcodeId) continue;
      try {
        await addProblem({
          ...sub,
          title: sub.title,
          leetcodeId: Number(sub.leetcodeId),
          skipAiEnrichment: true,
        });
        restoredCount++;
      } catch (err) {
        console.warn(`[api/backup] Failed to restore problem ${sub.title}:`, err);
      }
    }

    return NextResponse.json({
      success: true,
      restoredCount,
      totalReceived: submissions.length,
      message: `Successfully restored ${restoredCount} problems into active storage.`,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Restore failed';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
