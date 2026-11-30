'use client';

import React from 'react';
import { Problem } from '@/lib/types';
import { Layers } from 'lucide-react';

interface PatternKeystonesProps {
  problems?: Problem[];
  activeFilter?: string;
  onSelectPattern: (pattern: string) => void;
}

const KEYSTONES = [
  { name: 'Two Pointers', key: 'Two Pointers', icon: '⇄' },
  { name: 'Sliding Window', key: 'Sliding Window', icon: '⊟' },
  { name: 'DP', key: 'Dynamic Programming', icon: '{}' },
  { name: 'Trees', key: 'Trees', icon: '🌲' },
  { name: 'Graphs', key: 'Graphs', icon: '☍' },
  { name: 'Binary Search', key: 'Binary Search', icon: '🔍' },
  { name: 'Hash Map', key: 'Hash Table', icon: '⌗' },
  { name: 'Heap / PQ', key: 'Heap', icon: '⛰' },
  { name: 'Backtracking', key: 'Backtracking', icon: '↩' },
  { name: 'Greedy', key: 'Greedy', icon: '⚡' },
  { name: 'Union Find', key: 'Union Find', icon: '⊕' },
];

export default function PatternKeystones({
  problems = [],
  activeFilter = '',
  onSelectPattern,
}: PatternKeystonesProps) {
  const countForKey = (key: string) =>
    problems.filter(
      (p) =>
        p.pattern?.toLowerCase() === key.toLowerCase() ||
        (p.topics && p.topics.some((t) => t.toLowerCase() === key.toLowerCase()))
    ).length;

  return (
    <div
      className="w-full rounded-3xl p-4 sm:p-5 border border-white/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-2xl bg-[#0a0a0a]/95"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3.5">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-lg bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center">
            <Layers className="w-3 h-3 text-indigo-400" />
          </div>
          <h3 className="text-xs font-bold text-slate-200 tracking-tight">
            DSA Pattern Keystones
          </h3>
          <span className="text-[10px] text-slate-500 font-mono hidden sm:inline">
            Click to filter problem library
          </span>
        </div>

        {activeFilter && (
          <button
            onClick={() => onSelectPattern('')}
            className="text-[10px] font-bold text-indigo-400 hover:text-indigo-300 underline transition-colors"
          >
            Clear Filter ({activeFilter})
          </button>
        )}
      </div>

      {/* 3D beveled keystones grid */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        {KEYSTONES.map((k) => {
          const isActive =
            activeFilter.toLowerCase() === k.key.toLowerCase() ||
            activeFilter.toLowerCase() === k.name.toLowerCase();
          const count = countForKey(k.key);
          const pct = Math.min(100, Math.round((count / Math.max(1, problems.length)) * 100));

          return (
            <button
              key={k.key}
              onClick={() => onSelectPattern(isActive ? '' : k.key)}
              className={`
                relative flex flex-col justify-between p-3 rounded-2xl
                transition-all duration-200 active:scale-95 group min-h-[76px] text-left
                ${isActive
                  ? 'border-indigo-500/80 shadow-[0_0_20px_rgba(99,102,241,0.35)]'
                  : 'border-white/[0.08] hover:border-indigo-500/40 hover:bg-white/[0.03]'
                }
              `}
              style={{
                background: isActive
                  ? 'linear-gradient(180deg, rgba(30, 42, 70, 0.95) 0%, rgba(14, 26, 46, 0.95) 100%)'
                  : 'linear-gradient(180deg, rgba(20, 24, 38, 0.7) 0%, rgba(12, 16, 26, 0.8) 100%)',
                border: isActive
                  ? '1px solid rgba(99, 102, 241, 0.8)'
                  : '1px solid rgba(255,255,255,0.08)',
                boxShadow: '0 8px 24px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.12)',
              }}
            >
              {/* Specular top highlight */}
              <div className="absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

              <div className="flex items-center justify-between w-full">
                <span className="text-xs font-mono opacity-60 group-hover:opacity-100 transition-opacity">
                  {k.icon}
                </span>
                <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-full ${
                  isActive ? 'bg-indigo-500/30 text-indigo-200' : 'bg-white/[0.06] text-slate-400 group-hover:text-white'
                }`}>
                  {count}
                </span>
              </div>

              <div className="mt-1">
                <span
                  className={`text-[11px] font-bold tracking-tight line-clamp-1 transition-colors ${
                    isActive ? 'text-indigo-200' : 'text-slate-200 group-hover:text-white'
                  }`}
                >
                  {k.name}
                </span>

                {/* Progress bar */}
                <div className="w-full h-1 rounded-full bg-slate-800/80 mt-1.5 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isActive ? 'bg-indigo-400 shadow-[0_0_6px_rgba(99,102,241,0.9)]' : 'bg-slate-600 group-hover:bg-indigo-400'
                    }`}
                    style={{ width: `${Math.max(8, pct)}%` }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
