'use client';

import React, { useMemo } from 'react';
import { Problem } from '@/lib/types';
import { Activity, Layers } from 'lucide-react';

interface AnalyticsChartsProps {
  problems: Problem[];
}

export const AnalyticsCharts: React.FC<AnalyticsChartsProps> = ({ problems }) => {
  // 1. Calculate pattern distribution
  const patternData = useMemo(() => {
    const counts: Record<string, number> = {};
    problems.forEach((p) => {
      let pat = p.pattern || (p.topics && p.topics[0]) || 'General';
      // Normalize common pattern names
      if (pat.toLowerCase().includes('dynamic') || pat.toLowerCase() === 'dp') pat = 'DP';
      else if (pat.toLowerCase().includes('tree')) pat = 'Trees';
      else if (pat.toLowerCase().includes('graph') || pat.toLowerCase().includes('bfs') || pat.toLowerCase().includes('dfs')) pat = 'Graphs';
      else if (pat.toLowerCase().includes('pointer') || pat.toLowerCase().includes('window')) pat = 'Two Pointers';
      else if (pat.toLowerCase().includes('hash')) pat = 'Hash Map';
      else if (pat.toLowerCase().includes('array')) pat = 'Arrays';
      else if (pat.toLowerCase().includes('string')) pat = 'Strings';
      counts[pat] = (counts[pat] || 0) + 1;
    });

    const total = problems.length || 1;
    const sorted = Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);

    const colors = [
      { stroke: '#06b6d4', text: 'text-cyan-400', bg: 'bg-cyan-400', label: 'Cyan' },
      { stroke: '#a855f7', text: 'text-purple-400', bg: 'bg-purple-400', label: 'Purple' },
      { stroke: '#f59e0b', text: 'text-amber-400', bg: 'bg-amber-400', label: 'Amber' },
      { stroke: '#10b981', text: 'text-emerald-400', bg: 'bg-emerald-400', label: 'Emerald' },
      { stroke: '#f43f5e', text: 'text-rose-400', bg: 'bg-rose-400', label: 'Rose' },
      { stroke: '#6366f1', text: 'text-indigo-400', bg: 'bg-indigo-400', label: 'Indigo' },
    ];

    let accumulatedPct = 0;
    return sorted.map(([name, count], idx) => {
      const pct = Math.round((count / total) * 100);
      const strokeDasharray = `${pct} ${100 - pct}`;
      const strokeDashoffset = -accumulatedPct;
      accumulatedPct += pct;
      const color = colors[idx % colors.length];
      return { name, count, pct, color, strokeDasharray, strokeDashoffset };
    });
  }, [problems]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-6">
      {/* ── Left: Spaced Repetition & Memory Retention Curve (7 Cols) ── */}
      <div className="lg:col-span-7 rounded-3xl bg-slate-900/60 p-6 border border-slate-800/80 backdrop-blur-xl shadow-xl flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                <Activity className="w-4 h-4 text-cyan-400" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white tracking-tight">Spaced Repetition Progress</h3>
                <p className="text-xs text-slate-400">Review Mastery vs. Memory Forgetting Curve</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs font-semibold">
              <span className="flex items-center gap-1.5 text-cyan-400">
                <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_6px_#06b6d4]" />
                Review Mastery
              </span>
              <span className="flex items-center gap-1.5 text-amber-400">
                <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_6px_#f59e0b]" />
                Forgetting Curve
              </span>
            </div>
          </div>

          {/* SVG Multi-Line Mastery Graph */}
          <div className="relative h-44 w-full pt-2">
            <svg viewBox="0 0 500 160" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="masteryAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="violetAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a855f7" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#a855f7" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1="0" y1="30" x2="500" y2="30" stroke="#1e293b" strokeDasharray="3 3" />
              <line x1="0" y1="70" x2="500" y2="70" stroke="#1e293b" strokeDasharray="3 3" />
              <line x1="0" y1="110" x2="500" y2="110" stroke="#1e293b" strokeDasharray="3 3" />
              <line x1="0" y1="150" x2="500" y2="150" stroke="#334155" />

              {/* Cyan Mastery Curve Area Fill */}
              <path
                d="M 0 140 Q 75 120, 150 60 T 300 80 T 420 30 T 500 20 L 500 150 L 0 150 Z"
                fill="url(#masteryAreaGrad)"
              />

              {/* Cyan Mastery Curve Line */}
              <path
                d="M 0 140 Q 75 120, 150 60 T 300 80 T 420 30 T 500 20"
                fill="none"
                stroke="#06b6d4"
                strokeWidth="3.5"
                strokeLinecap="round"
                className="drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]"
              />

              {/* Violet Velocity Secondary Curve */}
              <path
                d="M 0 150 Q 80 80, 180 120 T 320 50 T 440 85 T 500 70"
                fill="none"
                stroke="#a855f7"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="drop-shadow-[0_0_6px_rgba(168,85,247,0.7)]"
              />

              {/* Amber Forgetting Curve Line (Downward decay) */}
              <path
                d="M 0 40 Q 100 85, 200 115 T 350 135 T 500 140"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2.5"
                strokeDasharray="4 4"
                className="drop-shadow-[0_0_6px_rgba(245,158,11,0.7)]"
              />

              {/* Key Nodes */}
              <circle cx="150" cy="60" r="4.5" fill="#06b6d4" className="drop-shadow-[0_0_8px_#06b6d4]" />
              <circle cx="300" cy="80" r="4.5" fill="#06b6d4" className="drop-shadow-[0_0_8px_#06b6d4]" />
              <circle cx="500" cy="20" r="5" fill="#38bdf8" className="drop-shadow-[0_0_10px_#38bdf8]" />
            </svg>
          </div>
        </div>

        {/* X-Axis Labels */}
        <div className="flex justify-between text-[11px] font-semibold text-slate-500 pt-2 border-t border-slate-800/80">
          <span>Day 1</span>
          <span>Day 3</span>
          <span>Day 7 (Interval 1)</span>
          <span>Day 14 (Interval 2)</span>
          <span>Day 30 (Mastery)</span>
        </div>
      </div>

      {/* ── Right: DSA Patterns Breakdown Donut Chart (5 Cols) ── */}
      <div className="lg:col-span-5 rounded-3xl bg-slate-900/60 p-6 border border-slate-800/80 backdrop-blur-xl shadow-xl flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                <Layers className="w-4 h-4 text-purple-400" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white tracking-tight">DSA Pattern Breakdown</h3>
                <p className="text-xs text-slate-400">Distribution across your vault</p>
              </div>
            </div>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300">
              {problems.length} Problems
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-around gap-6 py-2">
            {/* SVG Donut Ring */}
            <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
              <svg className="w-36 h-36 -rotate-90 transform" viewBox="0 0 36 36">
                <circle
                  cx="18"
                  cy="18"
                  r="15.9155"
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth="4"
                />
                {patternData.map((item, idx) => (
                  <circle
                    key={idx}
                    cx="18"
                    cy="18"
                    r="15.9155"
                    fill="none"
                    stroke={item.color.stroke}
                    strokeWidth="4.5"
                    strokeDasharray={item.strokeDasharray}
                    strokeDashoffset={item.strokeDashoffset}
                    className="transition-all duration-700 hover:stroke-white"
                  />
                ))}
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-black text-white font-mono">{problems.length}</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Vault</span>
              </div>
            </div>

            {/* Pattern Legend */}
            <div className="space-y-2 flex-1 min-w-[140px]">
              {patternData.length === 0 ? (
                <p className="text-xs text-slate-500 italic">No patterns indexed yet</p>
              ) : (
                patternData.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${item.color.bg} shadow-sm`} />
                      <span className="font-semibold text-slate-300 truncate max-w-[90px]">{item.name}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-slate-500 font-mono">{item.count}</span>
                      <span className={`font-bold font-mono ${item.color.text}`}>{item.pct}%</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-800/80 text-[11px] text-slate-400 flex items-center justify-between">
          <span>Target: 15+ patterns</span>
          <span className="text-purple-400 font-semibold">{patternData.length} Patterns Active</span>
        </div>
      </div>
    </div>
  );
};
