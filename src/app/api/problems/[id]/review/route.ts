import { NextResponse } from 'next/server';
import { updateSM2, getTelemetryMetrics } from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request, { params }: { params: { id: string } }) {
  try {
    const { quality } = await request.json();
    if (typeof quality !== 'number' || quality < 1 || quality > 5) {
      return NextResponse.json(
        { success: false, error: 'Quality score must be between 1 and 5' },
        { status: 400 }
      );
    }

    const targetId = decodeURIComponent(params.id || '');
    const updated = await updateSM2(targetId, quality);
    if (!updated) {
      return NextResponse.json({ success: false, error: 'Problem not found' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: updated,
      metrics: await getTelemetryMetrics(),
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Review update failed';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
