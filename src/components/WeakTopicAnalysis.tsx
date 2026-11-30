'use client';

import React from 'react';
import Link from 'next/link';
import { WeakTopicInfo } from '@/lib/types';
import { AlertTriangle, BookOpen, ChevronRight, Target } from 'lucide-react';

interface WeakTopicAnalysisProps {
  weakTopics: WeakTopicInfo[];
}

export const WeakTopicAnalysis: React.FC<WeakTopicAnalysisProps> = ({ weakTopics }) => {
  return (
    <div className="glass-card rounded-2xl p-6 shadow-xl flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-rose-400" />
            <h3 className="text-base font-bold text-white">Weak Topic Analysis</h3>
          </div>
          <span className="text-xs text-rose-300 font-semibold bg-rose-500/10 border border-rose-500/20 px-2.5 py-1 rounded-lg flex items-center gap-1">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Targeted Reviews</span>
          </span>
        </div>

        <p className="text-xs text-gray-300 mb-4 leading-relaxed">
          CodeRecall auto-analyzes your SM-2 flashcard recall history to identify algorithmic patterns requiring targeted review.
        </p>

        <div className="space-y-4">
          {weakTopics.map((wt, idx) => (
            <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-4 hover:border-rose-500/30 transition-all">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <span>{wt.topic}</span>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30 font-mono">
                    Recall: {wt.recallRate}%
                  </span>
                </h4>
              </div>

              <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden mb-3 border border-white/5">
                <div
                  style={{ width: `${wt.recallRate}%` }}
                  className="h-full bg-gradient-to-r from-rose-500 to-amber-500 rounded-full"
                />
              </div>

              <div className="text-xs text-gray-300">
                <span className="font-semibold text-gray-400">Suggested Review:</span>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {wt.suggestedProblems.map((prob, pIdx) => (
                    <span key={pIdx} className="px-2 py-1 rounded bg-white/5 text-purple-300 text-[11px] font-medium border border-white/10">
                      {prob}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-white/10">
        <Link
          href="/review"
          className="w-full py-2.5 px-4 rounded-xl bg-purple-600/20 hover:bg-purple-600 text-purple-200 hover:text-white font-bold text-xs border border-purple-500/30 transition-all flex items-center justify-center gap-2 group"
        >
          <BookOpen className="w-4 h-4" />
          <span>Launch Recommended Flashcard Session</span>
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
};
