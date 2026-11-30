import { NextResponse } from 'next/server';
import { prisma, isDatabaseConfigured, ensureTablesExist } from '@/lib/prisma';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * One-shot migration: fix existing problems in the DB that have:
 * - recallScore = 100 (never reviewed, should be 0)
 * - nextReview already in the past (all piling up as due)
 *
 * Call: POST /api/migrate/fix-metrics
 */
export async function POST() {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ success: false, error: 'Database not configured' }, { status: 500 });
  }

  try {
    await ensureTablesExist();
    const problems = await prisma.problem.findMany({
      select: { id: true, difficulty: true, recallScore: true, nextReview: true, repetition: true, reviewHistory: true },
    });

    const now = new Date();

    let fixedCount = 0;
    for (const p of problems) {
      const reviewHistory = Array.isArray(p.reviewHistory) ? p.reviewHistory : [];
      const hasBeenReviewed = p.repetition > 0 || reviewHistory.length > 0;

      // Only touch problems that have never been reviewed
      if (hasBeenReviewed) continue;

      // Stagger nextReview: EASY=3d, HARD=7d, MEDIUM=5d (randomise ±1 to spread queue)
      const baseDays =
        p.difficulty === 'EASY' ? 3 :
        p.difficulty === 'HARD' ? 7 : 5;
      const jitter = Math.floor(Math.random() * 3); // 0-2 extra days
      const nextReview = new Date(now);
      nextReview.setDate(now.getDate() + baseDays + jitter);

      await prisma.problem.update({
        where: { id: p.id },
        data: {
          recallScore: 0,
          nextReview,
        },
      });
      fixedCount++;
    }

    return NextResponse.json({
      success: true,
      message: `Fixed ${fixedCount} unreviewed problems. nextReview staggered by difficulty. recallScore reset to 0.`,
      total: problems.length,
      fixed: fixedCount,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Migration failed';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ message: 'POST to this endpoint to run the fix-metrics migration.' });
}
