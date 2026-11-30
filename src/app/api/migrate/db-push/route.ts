import { NextResponse } from 'next/server';
import { prisma, isDatabaseConfigured, ensureTablesExist } from '@/lib/prisma';
import { getAllProblems } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    if (!isDatabaseConfigured()) {
      return NextResponse.json({
        success: false,
        configured: false,
        message: 'DATABASE_URL environment variable is not configured.',
      });
    }

    const created = await ensureTablesExist();
    const count = await prisma.problem.count().catch(() => -1);

    return NextResponse.json({
      success: true,
      configured: true,
      tablesEnsured: created,
      problemsCount: count,
      message: 'Database schema verified and tables are active.',
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'DB push failed';
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}

export async function POST() {
  return GET();
}
