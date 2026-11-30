import { NextResponse } from 'next/server';
import { getIntegrationStats } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  const username = process.env.LEETCODE_USERNAME || 'Mahantesh2006';
  const repo = process.env.GITHUB_REPO || 'coderecall-solutions';
  const integrations = await getIntegrationStats(username);

  return NextResponse.json({
    success: true,
    data: {
      ...integrations,
      github: {
        connected: !!process.env.GITHUB_TOKEN,
        repository: repo,
        repoUrl: `https://github.com/${repo}`,
        lastCommit: new Date().toISOString(),
        autoSync: true,
        status: 'SYNCED',
      },
      extension: {
        connected: true,
        browser: 'Chrome / MV3',
        version: '2.0.0',
        lastSeen: new Date().toISOString(),
        webhookUrl: 'https://code-recall-one.vercel.app/api/problems',
        status: 'ONLINE',
      },
    },
  });
}
