'use client';

import React from 'react';
import { Brain, Sparkles, CheckCircle, ArrowRight } from 'lucide-react';

export const AICoachWidget: React.FC = () => {
  return (
    <div className="glass-card rounded-2xl p-6 shadow-xl border-purple-500/30 bg-gradient-to-br from-purple-950/30 via-slate-900/80 to-slate-950 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center border border-purple-500/30">
              <Brain className="w-4 h-4 text-purple-400" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">AI Coach Insights</h3>
              <p className="text-[11px] text-purple-300">Personalized Learning Telemetry</p>
            </div>
          </div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
            v2 Intelligence
          </span>
        </div>

        <div className="space-y-3.5 text-xs text-gray-200">
          <div className="p-3 bg-white/5 border border-white/10 rounded-xl">
            <div className="font-bold text-white mb-1 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Weekly Performance Summary</span>
            </div>
            <p className="text-gray-300 leading-relaxed">
              This week: You solved <strong>14 problems</strong> with <strong>94.8% recall accuracy</strong>. Binary Search and Two Pointers recall is excellent. Graphs need focused review.
            </p>
          </div>

          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
            <div className="font-bold text-emerald-300 mb-1 flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>Mastered Concepts</span>
            </div>
            <p className="text-emerald-100">
              Sliding Window Monotonic Queue, LRU Doubly Linked List, Hash Table Complement Search.
            </p>
          </div>

          <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-xl">
            <div className="font-bold text-indigo-300 mb-1 flex items-center gap-1.5">
              <ArrowRight className="w-3.5 h-3.5 text-indigo-400" />
              <span>Recommended Next Topic</span>
            </div>
            <p className="text-indigo-100">
              <strong>Union Find (Disjoint Set Union)</strong> & Topological Sort Kahn’s Algorithm.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
