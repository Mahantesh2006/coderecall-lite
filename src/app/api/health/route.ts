import { NextResponse } from 'next/server';
import { isDatabaseConfigured, prisma } from '@/lib/prisma';
import { getAllProblems } from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const revalidate = 0;

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Cache-Control': 'no-store, max-age=0, must-revalidate',
  };
}

export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders() });
}

export async function GET() {
  let dbConnected = false;
  let problemCount = 0;

  if (isDatabaseConfigured()) {
    try {
      problemCount = await prisma.problem.count();
      dbConnected = true;
    } catch (err) {
      console.error('[api/health] Database health check failed:', err);
      dbConnected = false;
    }
  }

  if (!dbConnected) {
    const problems = await getAllProblems();
    problemCount = problems.length;
  }

  const geminiConfigured = Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim() !== '');
  const leetcodeSessionSet = Boolean(process.env.LEETCODE_SESSION && process.env.LEETCODE_SESSION.trim() !== '');
  const geminiReachable = geminiConfigured;

  return NextResponse.json(
    {
      success: true,
      dbConnected,
      geminiConfigured,
      geminiReachable,
      leetcodeSessionSet,
      problemCount,
      environment: process.env.NODE_ENV || 'production',
      timestamp: new Date().toISOString(),
    },
    { headers: corsHeaders() }
  );
}
