-- CreateEnum
CREATE TYPE "Difficulty" AS ENUM ('EASY', 'MEDIUM', 'HARD');

-- CreateEnum
CREATE TYPE "Status" AS ENUM ('NEW', 'AGAIN', 'HARD', 'GOOD', 'EASY');

-- CreateTable
CREATE TABLE "Problem" (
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
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Problem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Pattern" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "parentPattern" TEXT,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Pattern_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Problem_leetcodeId_key" ON "Problem"("leetcodeId");

-- CreateIndex
CREATE UNIQUE INDEX "Problem_submissionId_key" ON "Problem"("submissionId");

-- CreateIndex
CREATE UNIQUE INDEX "Problem_slug_key" ON "Problem"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Pattern_name_key" ON "Pattern"("name");
