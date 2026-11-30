'use client';

import React from 'react';
import { Problem } from '@/lib/types';
import { Tag, Eye } from 'lucide-react';

interface RecentlyReviewedProps {
  problems: Problem[];
  onSelectProblem?: (p: Problem) => void;
}

const SM2_CONFIG: Record<string, { bar: string; badge: string; label: string }> = {
  EASY:   { bar: 'bg-emerald-400', badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25', label: 'Easy' },
  GOOD:   { bar: 'bg-indigo-400',  badge: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/25',   label: 'Good' },
  HARD:   { bar: 'bg-amber-400',   badge: 'bg-amber-500/10 text-amber-300 border-amber-500/25',     label: 'Hard' },
  AGAIN:  { bar: 'bg-rose-500',    badge: 'bg-rose-500/10 text-rose-300 border-rose-500/25',         label: 'Again' },
  NEW:    { bar: 'bg-slate-500',   badge: 'bg-slate-700/40 text-slate-400 border-slate-600/40',      label: 'New' },
};

export default function RecentlyReviewed({ problems, onSelectProblem }: RecentlyReviewedProps) {
  const recent = [...problems]
    .filter((p) => p.status !== 'NEW' || (p.reviewHistory && (p.reviewHistory as unknown[]).length > 0))
    .sort((a, b) => {
      const aTime = new Date(a.updatedAt || a.solvedAt || a.createdAt || 0).getTime();
      const bTime = new Date(b.updatedAt || b.solvedAt || b.createdAt || 0).getTime();
      return bTime - aTime;
    })
    .slice(0, 4);

  if (recent.length === 0) return null;

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-bold text-white flex items-center gap-2">
          <span className="w-1.5 h-4 rounded-full bg-gradient-to-b from-indigo-400 to-purple-500 inline-block" />
          Recently Reviewed
        </h2>
        <span className="text-[10px] text-slate-500 font-medium">Last {recent.length} reviewed</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {recent.map((prob) => {
          const cfg = SM2_CONFIG[prob.status] || SM2_CONFIG.NEW;
          return (
            <button
              key={prob.id}
              onClick={() => onSelectProblem?.(prob)}
              className="relative text-left rounded-2xl bg-slate-900/70 border border-slate-800/80 overflow-hidden hover:border-indigo-500/40 hover:shadow-[0_0_16px_rgba(99,102,241,0.12)] transition-all duration-200 group"
            >
              {/* Left accent bar */}
              <div className={`absolute left-0 top-0 bottom-0 w-1 ${cfg.bar} opacity-80`} />

              <div className="pl-4 pr-4 py-3.5">
                <p className="text-xs font-bold text-white leading-snug group-hover:text-indigo-200 transition-colors line-clamp-2 mb-2">
                  {prob.title}
                </p>
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1 text-[9px] font-bold text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 px-1.5 py-0.5 rounded-md">
                    <Tag className="w-2.5 h-2.5" />
                    {prob.pattern}
                  </span>
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${cfg.badge}`}>
                    SM-2: {cfg.label}
                  </span>
                </div>
              </div>

              {/* Hover overlay icon */}
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Eye className="w-3 h-3 text-indigo-400" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
