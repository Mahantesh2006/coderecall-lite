import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient | undefined };

let dbFailedPermanently = false;

export function isDatabaseConfigured(): boolean {
  if (dbFailedPermanently) return false;
  const url = process.env.DATABASE_URL?.trim();
  return Boolean(url && url.length > 0 && !url.includes('your_database_url'));
}

export function markDatabaseFailed() {
  dbFailedPermanently = true;
}

function getPrismaClient(): PrismaClient {
  if (globalForPrisma.prisma) return globalForPrisma.prisma;
  if (!isDatabaseConfigured()) {
    return new Proxy({} as PrismaClient, {
      get(_target, prop) {
        if (prop === '$executeRawUnsafe' || prop === '$queryRawUnsafe') {
          return async () => 0;
        }
        return new Proxy({}, {
          get(_t, _method) {
            return async () => null;
          }
        });
      }
    });
  }

  try {
    const client = new PrismaClient({
      log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
    });
    globalForPrisma.prisma = client;
    return client;
  } catch (err) {
    console.warn('[prisma] Failed to initialize PrismaClient:', err);
    markDatabaseFailed();
    return {} as PrismaClient;
  }
}

export const prisma = new Proxy({} as PrismaClient, {
  get(_target, prop) {
    const client = getPrismaClient();
    const val = (client as unknown as Record<string | symbol, unknown>)[prop];
    if (typeof val === 'function') {
      return val.bind(client);
    }
    return val;
  },
});

let tablesInitAttempted = false;
let tablesInitSuccessful = false;

export async function ensureTablesExist(): Promise<boolean> {
  if (!isDatabaseConfigured()) return false;
  if (tablesInitAttempted) return tablesInitSuccessful;

  tablesInitAttempted = true;

  try {
    // 3-second hard timeout to protect against dead/paused Supabase database instances
    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('Database connection timed out (3s limit)')), 3000)
    );

    const initWork = (async () => {
      // 1. Difficulty Enum
      await prisma.$executeRawUnsafe(`
        DO $$ BEGIN
            CREATE TYPE "Difficulty" AS ENUM ('EASY', 'MEDIUM', 'HARD');
        EXCEPTION WHEN duplicate_object THEN null;
        END $$;
      `).catch(() => null);

      // 2. Status Enum
      await prisma.$executeRawUnsafe(`
        DO $$ BEGIN
            CREATE TYPE "Status" AS ENUM ('NEW', 'AGAIN', 'HARD', 'GOOD', 'EASY');
        EXCEPTION WHEN duplicate_object THEN null;
        END $$;
      `).catch(() => null);

      // 3. Problem Table
      await prisma.$executeRawUnsafe(`
        CREATE TABLE IF NOT EXISTS "Problem" (
            "id" TEXT NOT NULL,
            "leetcodeId" INTEGER NOT NULL,
            "submissionId" TEXT,
            "title" TEXT NOT NULL,
            "slug" TEXT NOT NULL,
            "difficulty" "Difficulty" NOT NULL,
            "pattern" TEXT NOT NULL,
            "summary" TEXT NOT NULL,
            "description" TEXT,
            "topics" TEXT[],
            "companies" TEXT[],
            "examples" JSONB NOT NULL,
            "language" TEXT,
            "code" TEXT,
            "runtime" TEXT,
            "runtimePercentile" DOUBLE PRECISION,
            "memory" TEXT,
            "memoryPercentile" DOUBLE PRECISION,
            "solvedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
            "source" TEXT NOT NULL DEFAULT 'leetcode',
            "leetcodeUsername" TEXT,
            "intuition" TEXT NOT NULL,
            "bruteForce" TEXT,
            "betterApproach" TEXT,
            "optimalSolution" TEXT,
            "dryRun" TEXT,
            "strategy" TEXT[],
            "timeComplexity" TEXT NOT NULL,
            "spaceComplexity" TEXT NOT NULL,
            "solutionCode" JSONB NOT NULL,
            "commonMistakes" TEXT[],
            "edgeCases" TEXT[],
            "interviewDiscussion" TEXT,
            "keyLearningPoints" TEXT[],
            "patternRecognition" TEXT,
            "interval" INTEGER NOT NULL DEFAULT 1,
            "repetition" INTEGER NOT NULL DEFAULT 0,
            "efactor" DOUBLE PRECISION NOT NULL DEFAULT 2.5,
            "nextReview" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
            "status" "Status" NOT NULL DEFAULT 'NEW',
            "recallScore" DOUBLE PRECISION NOT NULL DEFAULT 100.0,
            "reviewHistory" JSONB NOT NULL DEFAULT '[]',
            "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
            "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
            CONSTRAINT "Problem_pkey" PRIMARY KEY ("id")
        );
      `);

      // 4. Problem Indexes
      await prisma.$executeRawUnsafe(`CREATE UNIQUE INDEX IF NOT EXISTS "Problem_leetcodeId_key" ON "Problem"("leetcodeId");`).catch(() => null);
      await prisma.$executeRawUnsafe(`CREATE UNIQUE INDEX IF NOT EXISTS "Problem_submissionId_key" ON "Problem"("submissionId");`).catch(() => null);
      await prisma.$executeRawUnsafe(`CREATE UNIQUE INDEX IF NOT EXISTS "Problem_slug_key" ON "Problem"("slug");`).catch(() => null);

      return true;
    })();

    await Promise.race([initWork, timeoutPromise]);
    tablesInitSuccessful = true;
    return true;
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn('[prisma] Database unavailable or timed out, operating in memory/client mode:', msg);
    tablesInitSuccessful = false;
    markDatabaseFailed();
    return false;
  }
}
