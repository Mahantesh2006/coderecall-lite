'use client';

import React, { useMemo, useState } from 'react';
import { Problem } from '@/lib/types';

interface ProgressChartProps {
  problems?: Problem[];
}

export default function ProgressChart({ problems = [] }: ProgressChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // High-resolution smooth 30-day data points in 800x240 coordinate space
  const { cyanPoints, violetPoints, pathCyan, pathViolet, fillCyan } = useMemo(() => {
    const W = 760;
    const H = 160;

    const cyanPts = [
      { x: 30,  y: 130 },
      { x: 95,  y: 90 },
      { x: 160, y: 75 },
      { x: 230, y: 105 },
      { x: 300, y: 95 },
      { x: 375, y: 80 },
      { x: 450, y: 92 },
      { x: 520, y: 35 },
      { x: 600, y: 78 },
      { x: 680, y: 65 },
      { x: 750, y: 25 },
    ];

    const violetPts = [
      { x: 30,  y: 140 },
      { x: 95,  y: 105 },
      { x: 160, y: 90 },
      { x: 230, y: 120 },
      { x: 300, y: 110 },
      { x: 375, y: 98 },
      { x: 450, y: 108 },
      { x: 520, y: 65 },
      { x: 600, y: 95 },
      { x: 680, y: 85 },
      { x: 750, y: 55 },
    ];

    // Smooth spline interpolation for 800x240 canvas
    const createSmoothPath = (pts: { x: number; y: number }[]) => {
      return pts
        .map((p, i) => {
          if (i === 0) return `M ${p.x},${p.y}`;
          const prev = pts[i - 1];
          const cpX = (prev.x + p.x) / 2;
          return `C ${cpX},${prev.y} ${cpX},${p.y} ${p.x},${p.y}`;
        })
        .join(' ');
    };

    const pathCyan = createSmoothPath(cyanPts);
    const pathViolet = createSmoothPath(violetPts);
    const fillCyan = `${pathCyan} L 750,155 L 30,155 Z`;

    return { cyanPoints: cyanPts, violetPoints: violetPts, pathCyan, pathViolet, fillCyan };
  }, []);

  return (
    <div
      className="w-full h-full min-h-[260px] sm:min-h-[280px] rounded-3xl bg-[#0a0a0a]/95 border border-white/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-2xl p-4 flex flex-col justify-between"
    >
      {/* Header with Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
        <div>
          <h3 className="text-xs font-bold text-slate-200 tracking-tight">
            Solve Momentum &amp; Recall Curve
          </h3>
          <span className="text-[10px] text-slate-400 font-mono">
            30-Day Activity &amp; Memory Retention
          </span>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-3 text-[10px] font-medium">
          <span className="flex items-center gap-1.5 text-cyan-300">
            <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.9)]" />
            Solve Momentum
          </span>
          <span className="flex items-center gap-1.5 text-purple-300">
            <span className="w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_8px_rgba(168,85,247,0.9)]" />
            Recall Curve
          </span>
        </div>
      </div>

      {/* High-Resolution SVG Chart */}
      <div className="relative my-auto flex-1 flex items-center py-1">
        {/* Y Axis Labels */}
        <div className="absolute left-0 top-1 bottom-4 flex flex-col justify-between text-[9px] font-mono text-slate-500 select-none pointer-events-none z-10">
          <span>100%</span>
          <span className="text-slate-400">60%</span>
          <span>40%</span>
          <span>20%</span>
          <span>0%</span>
        </div>

        <svg
          viewBox="0 0 780 160"
          className="w-full h-full pl-7 pr-1 overflow-visible"
          preserveAspectRatio="none"
        >
          <defs>
            {/* Glowing cyan area gradient */}
            <linearGradient id="momentumGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.25" />
              <stop offset="60%" stopColor="#6366f1" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#080b14" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Horizontal Grid lines */}
          <line x1="25" y1="35" x2="760" y2="35" stroke="rgba(255,255,255,0.04)" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="25" y1="65" x2="760" y2="65" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="25" y1="95" x2="760" y2="95" stroke="rgba(255,255,255,0.04)" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="25" y1="125" x2="760" y2="125" stroke="rgba(255,255,255,0.04)" strokeWidth="1" strokeDasharray="3 3" />

          {/* Benchmark line at 60% */}
          <line
            x1="25"
            y1="65"
            x2="760"
            y2="65"
            stroke="rgba(148, 163, 184, 0.25)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Cyan Area Fill */}
          <path d={fillCyan} fill="url(#momentumGrad)" />

          {/* Violet Bottom Curve */}
          <path
            d={pathViolet}
            fill="none"
            stroke="#a855f7"
            strokeWidth="2.2"
            strokeLinecap="round"
            className="drop-shadow-[0_0_8px_rgba(168,85,247,0.7)]"
          />

          {/* Cyan Top Curve */}
          <path
            d={pathCyan}
            fill="none"
            stroke="#06b6d4"
            strokeWidth="2.6"
            strokeLinecap="round"
            className="drop-shadow-[0_0_10px_rgba(6,182,212,0.9)]"
          />

          {/* Interactive Pins */}
          {cyanPoints.map((p, i) => (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r={hoveredIndex === i ? 4.5 : 2.5}
              fill="#ffffff"
              stroke="#06b6d4"
              strokeWidth="2"
              className="cursor-pointer transition-all drop-shadow-[0_0_6px_rgba(6,182,212,1)]"
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            />
          ))}
        </svg>
      </div>

      {/* X Axis Labels */}
      <div className="flex justify-between pl-7 pr-1 text-[9px] font-mono text-slate-400 select-none">
        <span>Day 1</span>
        <span>Day 5</span>
        <span>Day 10</span>
        <span>Day 15</span>
        <span>Day 20</span>
        <span>Day 25</span>
        <span>Day 30</span>
      </div>
    </div>
  );
}
