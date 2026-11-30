'use client';

import React, { useState, useEffect } from 'react';
import { Lightbulb, X } from 'lucide-react';

const TIPS = [
  { tip: 'Use a hash map to reduce lookup from O(N) to O(1). This is the single most common optimization in array problems.', pattern: 'Hash Map' },
  { tip: 'When a problem asks for the maximum or minimum subarray, think Kadane\'s algorithm. Maintain a running max ending here.', pattern: 'Dynamic Programming' },
  { tip: 'Two pointer works when the array is sorted or when you need to find a pair that satisfies some condition. Start from both ends.', pattern: 'Two Pointers' },
  { tip: 'Use a monotonic stack when you need the "next greater element" or "previous smaller element" efficiently.', pattern: 'Monotonic Stack' },
  { tip: 'BFS is better for shortest paths in unweighted graphs. DFS is better for exhaustive search, cycle detection, or topological sort.', pattern: 'Graph Traversal' },
  { tip: 'Sliding window is powerful when you need to track a contiguous subarray of variable or fixed length. Grow right, shrink left.', pattern: 'Sliding Window' },
  { tip: 'Binary search works on any monotonic function — not just sorted arrays. Think: "can I binary search on the answer?"', pattern: 'Binary Search' },
  { tip: 'For tree problems, think recursively. Define clearly: what does my function return, and what are the base cases?', pattern: 'Tree / Recursion' },
  { tip: 'Interval problems: sort by start time, then greedily merge or check for overlaps.', pattern: 'Intervals' },
  { tip: 'When stuck on a DP problem, draw the recurrence first. Identify states (what changes) and transitions (how you move between states).', pattern: 'Dynamic Programming' },
  { tip: 'Prefix sums let you compute subarray sums in O(1). Precompute once, query many times.', pattern: 'Prefix Sum' },
  { tip: 'Backtracking = make a choice, recurse, undo the choice. Use a visited set to prune repeated paths early.', pattern: 'Backtracking' },
];

export default function DailyTip() {
  const [dismissed, setDismissed] = useState(false);
  const [tip, setTip] = useState(TIPS[0]);

  useEffect(() => {
    // Pick today's tip deterministically by day of year
    const dayOfYear = Math.floor(
      (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
    );
    setTip(TIPS[dayOfYear % TIPS.length]);

    // Check if dismissed today
    const key = `coderecall_tip_dismissed_${new Date().toDateString()}`;
    if (typeof window !== 'undefined' && localStorage.getItem(key)) {
      setDismissed(true);
    }
  }, []);

  const handleDismiss = () => {
    setDismissed(true);
    const key = `coderecall_tip_dismissed_${new Date().toDateString()}`;
    if (typeof window !== 'undefined') localStorage.setItem(key, '1');
  };

  if (dismissed) return null;

  return (
    <div className="relative rounded-2xl border overflow-hidden group"
      style={{
        background: 'linear-gradient(135deg, rgba(245,158,11,0.04) 0%, rgba(99,102,241,0.04) 100%)',
        borderColor: 'rgba(245,158,11,0.25)',
      }}>
      {/* Gradient accent left border */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-amber-400 via-orange-400 to-indigo-500" />

      <div className="pl-5 pr-10 py-4 flex items-start gap-3">
        <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
          <Lightbulb className="w-4 h-4 text-amber-400" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-black text-amber-400 uppercase tracking-widest">Daily DSA Insight</span>
            <span className="text-[9px] font-bold text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-1.5 py-0.5 rounded">
              {tip.pattern}
            </span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">{tip.tip}</p>
        </div>
      </div>

      <button
        onClick={handleDismiss}
        className="absolute top-3 right-3 w-6 h-6 flex items-center justify-center rounded-lg text-slate-600 hover:text-slate-400 hover:bg-slate-800/60 transition-all"
        title="Dismiss for today"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
