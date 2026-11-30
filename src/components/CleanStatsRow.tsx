'use client';

import React from 'react';
import { Problem } from '@/lib/types';
import { CheckCircle2, Flame, Award, Code2 } from 'lucide-react';

interface CleanStatsRowProps {
  problems: Problem[];
}

export default function CleanStatsRow({ problems }: CleanStatsRowProps) {
  const total = problems.length;
  const easy = problems.filter((p) => p.difficulty === 'EASY').length;
  const medium = problems.filter((p) => p.difficulty === 'MEDIUM').length;
  const hard = problems.filter((p) => p.difficulty === 'HARD').length;

  const easyPct = total > 0 ? Math.round((easy / total) * 100) : 0;
  const mediumPct = total > 0 ? Math.round((medium / total) * 100) : 0;
  const hardPct = total > 0 ? Math.round((hard / total) * 100) : 0;

  // Language counts
  const langCounts: Record<string, number> = {};
  problems.forEach((p) => {
    if (p.language) {
      const l = p.language.toLowerCase();
      langCounts[l] = (langCounts[l] || 0) + 1;
    }
  });

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {/* Total Solved Card */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between text-slate-500 mb-2">
          <span className="text-xs font-medium uppercase tracking-wider">Total Synced</span>
          <CheckCircle2 className="w-4 h-4 text-blue-600" />
        </div>
        <div>
          <div className="text-2xl sm:text-3xl font-bold text-slate-900">{total}</div>
          <div className="text-xs text-slate-500 mt-1">Accepted submissions</div>
        </div>
      </div>

      {/* Easy Problems */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between text-emerald-600 mb-2">
          <span className="text-xs font-medium uppercase tracking-wider">Easy</span>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
            {easyPct}%
          </span>
        </div>
        <div>
          <div className="text-2xl sm:text-3xl font-bold text-emerald-600">{easy}</div>
          <div className="text-xs text-slate-500 mt-1">Foundational problems</div>
        </div>
      </div>

      {/* Medium Problems */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between text-amber-600 mb-2">
          <span className="text-xs font-medium uppercase tracking-wider">Medium</span>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-100">
            {mediumPct}%
          </span>
        </div>
        <div>
          <div className="text-2xl sm:text-3xl font-bold text-amber-600">{medium}</div>
          <div className="text-xs text-slate-500 mt-1">Core interview problems</div>
        </div>
      </div>

      {/* Hard Problems */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between text-rose-600 mb-2">
          <span className="text-xs font-medium uppercase tracking-wider">Hard</span>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-100">
            {hardPct}%
          </span>
        </div>
        <div>
          <div className="text-2xl sm:text-3xl font-bold text-rose-600">{hard}</div>
          <div className="text-xs text-slate-500 mt-1">Advanced algorithms</div>
        </div>
      </div>
    </div>
  );
}
