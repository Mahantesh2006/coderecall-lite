'use client';

import React from 'react';
import Link from 'next/link';
import { Problem } from '@/lib/types';
import { Clock, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

interface DueForReviewPanelProps {
  problems: Problem[];
}

export default function DueForReviewPanel({ problems }: DueForReviewPanelProps) {
  const now = new Date();
  now.setHours(23, 59, 59, 999);

  const dueProblems = problems
    .filter((p) => {
      const d = new Date(p.nextReview);
      return d <= now;
    })
    .sort((a, b) => new Date(a.nextReview).getTime() - new Date(b.nextReview).getTime())
    .slice(0, 5);

  return (
    <div
      className="w-full h-[260px] sm:h-[280px] rounded-3xl flex flex-col border border-white/[0.08] overflow-hidden bg-[#0a0a0a]/95 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
    >
      {/* Header with Revise All shortcut */}
      <div className="flex items-center justify-between px-4 pt-4 pb-2.5 border-b border-white/[0.06]">
        <div>
          <h3 className="text-xs font-bold text-slate-200 tracking-tight flex items-center gap-1.5">
            <span>Active Recall Queue</span>
          </h3>
          <p className="text-[10px] text-slate-500 mt-0.5">Upcoming SM-2 memory nodes</p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/review?all=true"
            className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/25 text-purple-300 hover:text-white text-[10px] font-bold transition-all"
            title="Revise all vault problems"
          >
            <Sparkles className="w-2.5 h-2.5 text-purple-400" />
            <span>Revise All ({problems.length})</span>
          </Link>
          <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest hidden sm:inline">
            Difficulty
          </span>
        </div>
      </div>

      {/* Problem Rows */}
      <div className="flex-1 overflow-y-auto divide-y divide-white/[0.04]">
        {dueProblems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-6 gap-2 text-center px-5">
            <CheckCircle2 className="w-7 h-7 text-emerald-400" />
            <p className="text-xs font-bold text-emerald-300">All Memory Nodes Synced!</p>
            <p className="text-[10px] text-slate-500 mb-1">No problems due right now.</p>
            {problems.length > 0 && (
              <Link
                href="/review?all=true"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-[11px] font-bold shadow-md shadow-purple-600/25 transition-all active:scale-95"
              >
                <Sparkles className="w-3 h-3 text-cyan-300" />
                <span>Revise All {problems.length} Problems</span>
              </Link>
            )}
          </div>
        ) : (
          dueProblems.map((prob) => (
            <div
              key={prob.id}
              className="flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-white/[0.03] transition-colors group"
            >
              {/* Problem title */}
              <p className="flex-1 text-[11px] font-semibold text-slate-300 truncate group-hover:text-white transition-colors">
                {prob.title}
              </p>

              {/* Difficulty Badge */}
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-lg border font-mono ${
                prob.difficulty === 'EASY'
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                  : prob.difficulty === 'MEDIUM'
                  ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                  : 'bg-rose-500/15 text-rose-300 border-rose-500/30'
              }`}>
                {prob.difficulty}
              </span>

              {/* Review → Button */}
              <Link
                href={`/review?id=${prob.id}`}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-500/15 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-500/30 text-[10px] font-bold transition-all shrink-0 active:scale-95"
              >
                <span>Review</span>
                <ArrowRight className="w-2.5 h-2.5" />
              </Link>
            </div>
          ))
        )}
      </div>

      {/* Footer CTA (only when there are items) */}
      {dueProblems.length > 0 && (
        <div className="p-2.5 border-t border-white/[0.06] flex items-center gap-2">
          <Link
            href="/review"
            className="flex-1 flex items-center justify-center py-1.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-400 hover:to-pink-500 text-white text-[11px] font-bold transition-all gap-1.5 shadow-[0_4px_16px_rgba(244,63,94,0.35)]"
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Start Queue ({dueProblems.length} Due)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/review?all=true"
            className="px-2.5 py-1.5 rounded-xl bg-purple-500/15 hover:bg-purple-500/25 border border-purple-500/30 text-purple-300 hover:text-white text-[11px] font-bold transition-all shrink-0 flex items-center gap-1"
            title="Revise all problems"
          >
            <Sparkles className="w-3 h-3 text-purple-400" />
            <span className="hidden sm:inline">Revise All</span>
          </Link>
        </div>
      )}
    </div>
  );
}
