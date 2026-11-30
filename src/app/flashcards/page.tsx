'use client';

export const dynamic = 'force-dynamic';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { Flashcard } from '@/components/Flashcard';
import { problemStore } from '@/lib/store';
import { Problem } from '@/lib/types';
import { toFlashcard } from '@/lib/flashcards';
import { enhanceProblemWithKnownSolution } from '@/lib/problemLibrary';
import { ChevronLeft, ChevronRight, CheckCircle, ArrowLeft } from 'lucide-react';

function FlashcardsContent() {
  const searchParams = useSearchParams();
  const targetId = searchParams.get('id');

  const [problems, setProblems] = useState<Problem[]>(() => {
    const list = problemStore.getProblems().map((p) => enhanceProblemWithKnownSolution(p));
    return list;
  });
  const [currentIndex, setCurrentIndex] = useState(() => {
    if (!targetId) return 0;
    const list = problemStore.getProblems();
    const found = list.findIndex(
      (p) => p.id === targetId || p.slug === targetId || String(p.leetcodeId) === targetId
    );
    return found !== -1 ? found : 0;
  });
  const [metrics, setMetrics] = useState(() => problemStore.getTelemetryMetrics());

  const loadData = async () => {
    try {
      const res = await fetch('/api/problems?filter=due');
      const json = await res.json();
      if (json.success) {
        let list: Problem[] = json.data;
        if (list.length === 0) {
          const allRes = await fetch('/api/problems');
          const allJson = await allRes.json();
          if (allJson.success) list = allJson.data;
        }
        if (list.length > 0) {
          const enhancedList = list.map((p) => enhanceProblemWithKnownSolution(p));
          setProblems(enhancedList);
          if (json.metrics) setMetrics(json.metrics);

          if (targetId) {
            const foundIdx = enhancedList.findIndex(
              (p) => p.id === targetId || p.slug === targetId || String(p.leetcodeId) === targetId
            );
            if (foundIdx !== -1) setCurrentIndex(foundIdx);
          }
        }
        return;
      }
    } catch {
      /* fall through to local store */
    }

    const list = problemStore.getProblems().map((p) => enhanceProblemWithKnownSolution(p));
    setProblems(list);
    setMetrics(problemStore.getTelemetryMetrics());
    if (targetId) {
      const foundIdx = list.findIndex(
        (p) => p.id === targetId || p.slug === targetId || String(p.leetcodeId) === targetId
      );
      if (foundIdx !== -1) setCurrentIndex(foundIdx);
    }
  };

  useEffect(() => {
    loadData();
  }, [targetId]);

  const handleSM2Rating = async (quality: number) => {
    if (!currentProblem) return;

    try {
      await fetch(`/api/problems/${currentProblem.id}/review`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quality }),
      });
    } catch {
      problemStore.updateSM2(currentProblem.id, quality);
    }

    await loadData();
    setCurrentIndex((prevIndex) => (prevIndex < problems.length - 1 ? prevIndex + 1 : prevIndex));
  };

  const currentProblem: Problem | undefined = problems[currentIndex];

  if (!currentProblem) {
    return (
      <div className="min-h-screen flex flex-col bg-[#000000] text-slate-100">
        <Navbar dueCount={metrics.dueToday} />
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20 mb-4">
            <CheckCircle className="w-8 h-8 text-purple-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Flashcard Queue Completed!</h2>
          <p className="text-gray-400 max-w-md mb-6">
            You have reviewed all available flashcards in your active recall vault for today.
          </p>
          <Link
            href="/"
            className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold shadow-lg shadow-purple-600/30 transition-all flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Dashboard</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-slate-100">
      <Navbar dueCount={metrics.dueToday} />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-6 flex flex-col">
        {/* Navigation & Progress Header */}
        <div className="flex items-center justify-between mb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-white transition-colors bg-white/5 px-3 py-1.5 rounded-lg border border-white/10"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-400 font-mono">
              Flashcard {currentIndex + 1} of {problems.length}
            </span>
            <div className="flex gap-1">
              <button
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex(currentIndex - 1)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 disabled:opacity-30 border border-white/10"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                disabled={currentIndex === problems.length - 1}
                onClick={() => setCurrentIndex(currentIndex + 1)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 disabled:opacity-30 border border-white/10"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Dedicated Flashcard Component */}
        <Flashcard
          problem={currentProblem}
          flashcard={toFlashcard(currentProblem)}
          onRating={handleSM2Rating}
          showRatingControls={true}
        />
      </main>
    </div>
  );
}

export default function FlashcardsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#000000] text-white flex items-center justify-center font-mono">
          Loading Flashcards...
        </div>
      }
    >
      <FlashcardsContent />
    </Suspense>
  );
}
