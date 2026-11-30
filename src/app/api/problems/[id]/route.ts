import { NextResponse } from 'next/server';
import { getProblem, addProblem, deleteProblem, updateSM2, updateProblemDetails } from '@/lib/db';
import { enhanceProblemWithKnownSolution } from '@/lib/problemLibrary';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const problem = await getProblem(params.id);
  if (!problem) {
    return NextResponse.json({ success: false, error: 'Problem not found' }, { status: 404 });
  }
  return NextResponse.json({ success: true, data: enhanceProblemWithKnownSolution(problem) });
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const body = await request.json();
    if (typeof body.quality === 'number') {
      const updated = await updateSM2(params.id, body.quality);
      if (!updated) {
        return NextResponse.json({ success: false, error: 'Problem not found' }, { status: 404 });
      }
      return NextResponse.json({ success: true, data: updated });
    }

    // Update existing problem directly by id
    const updated = await updateProblemDetails(params.id, body);
    if (updated) {
      return NextResponse.json({ success: true, data: updated });
    }

    const fallback = await addProblem({ ...body, leetcodeId: body.leetcodeId || 0, title: body.title });
    return NextResponse.json({ success: true, data: fallback });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Update failed';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  const deleted = await deleteProblem(params.id);
  if (!deleted) {
    return NextResponse.json({ success: false, error: 'Problem not found' }, { status: 404 });
  }
  return NextResponse.json({ success: true, message: 'Problem deleted successfully' });
}
