'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { BookOpen } from 'lucide-react';
import TiltCard from './TiltCard';

interface TelemetryGridProps {
  totalSolved?: number;
  dueToday?: number;
  activeStreak?: number;
  averageRecall?: number;
}

function useCountUp(target: number = 0, duration = 1200) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const validTarget = typeof target === 'number' && !isNaN(target) ? target : 0;
    let animId: number;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      if (el) {
        el.textContent = Math.round(eased * validTarget).toString();
      }
      if (t < 1) {
        animId = requestAnimationFrame(step);
      } else if (el) {
        el.textContent = validTarget.toString();
      }
    };

    animId = requestAnimationFrame(step);
    return () => {
      if (animId) cancelAnimationFrame(animId);
    };
  }, [target, duration]);

  return ref;
}

export default function TelemetryGrid({
  totalSolved = 315,
  dueToday = 14,
  activeStreak = 3,
  averageRecall = 80,
}: TelemetryGridProps) {
  const safeTotal = typeof totalSolved === 'number' && !isNaN(totalSolved) ? totalSolved : 0;
  const safeDue = typeof dueToday === 'number' && !isNaN(dueToday) ? dueToday : 0;
  const safeStreak = typeof activeStreak === 'number' && !isNaN(activeStreak) ? activeStreak : 1;
  const safeRecall = typeof averageRecall === 'number' && !isNaN(averageRecall) ? Math.round(averageRecall) : 80;

  const solvedRef = useCountUp(safeTotal);
  const dueRef = useCountUp(safeDue);
  const streakRef = useCountUp(safeStreak);
  const recallRef = useCountUp(safeRecall, 1400);

  return (
    <div
      className="w-full h-full min-h-[380px] lg:min-h-[400px] rounded-3xl border border-white/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.7)] backdrop-blur-2xl p-4 flex flex-col justify-between gap-3 bg-[#0a0a0a]/95 select-none"
    >
      {/* 2x2 Glassmorphism Cards Grid */}
      <div className="grid grid-cols-2 gap-3 w-full flex-1">

        {/* ── 1. Problems Solved (Amber Glow + Sparkline) ── */}
        <TiltCard
          glowColor="rgba(245, 158, 11, 0.25)"
          maxTilt={6}
          className="group p-3.5 flex flex-col justify-between min-h-[115px] relative overflow-hidden"
          style={{
            background: 'rgba(255, 255, 255, 0.025)',
            border: '1px solid rgba(245, 158, 11, 0.25)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold tracking-wider text-amber-300/80">
              Solved
            </span>
            <div className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shadow-[0_0_8px_rgba(245,158,11,0.2)] group-hover:scale-110 group-hover:rotate-6 transition-transform duration-200">
              <BookOpen className="w-3 h-3 text-amber-400" />
            </div>
          </div>

          <div className="flex items-end justify-between mt-2">
            <div>
              <span ref={solvedRef} className="text-3xl font-black text-white font-mono tracking-tight tabular-nums">
                {safeTotal}
              </span>
              <span className="text-[10px] text-slate-400 font-medium ml-1">nodes</span>
            </div>

            {/* Amber mini sparkline */}
            <svg className="w-12 h-5 overflow-visible" viewBox="0 0 48 20">
              <path
                d="M 2,16 Q 10,8 18,12 T 32,6 T 46,2"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2"
                strokeLinecap="round"
                className="drop-shadow-[0_0_4px_rgba(245,158,11,0.8)]"
              />
            </svg>
          </div>
        </TiltCard>

        {/* ── 2. Due Today (Rose/Emerald Pulse Radar + Sparkline) ── */}
        <TiltCard
          glowColor="rgba(244, 63, 94, 0.25)"
          maxTilt={6}
          className="group p-3.5 flex flex-col justify-between min-h-[115px] relative overflow-hidden"
          style={{
            background: 'rgba(255, 255, 255, 0.025)',
            border: '1px solid rgba(244, 63, 94, 0.25)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold tracking-wider text-rose-300/80">
              Due Today
            </span>
            <div className="relative w-6 h-6 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-transform duration-200">
              <span className="absolute w-6 h-6 rounded-full border border-rose-500/25 animate-ping" />
              <span className="absolute w-4 h-4 rounded-full border border-rose-500/50 animate-pulse" />
              <span className="w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.9)]" />
            </div>
          </div>

          <div className="flex items-end justify-between mt-2">
            <div>
              <span ref={dueRef} className="text-3xl font-black text-white font-mono tracking-tight tabular-nums">
                {safeDue}
              </span>
              <span className="text-[10px] text-slate-400 font-medium ml-1">in queue</span>
            </div>

            {/* Rose mini sparkline */}
            <svg className="w-12 h-5 overflow-visible" viewBox="0 0 48 20">
              <path
                d="M 2,18 Q 12,14 22,8 T 36,12 T 46,4"
                fill="none"
                stroke="#f43f5e"
                strokeWidth="2"
                strokeLinecap="round"
                className="drop-shadow-[0_0_4px_rgba(244,63,94,0.8)]"
              />
            </svg>
          </div>
        </TiltCard>

        {/* ── 3. Retention Rate (Violet Ring Gauge + Sparkline) ── */}
        <TiltCard
          glowColor="rgba(168, 85, 247, 0.25)"
          maxTilt={6}
          className="group p-3.5 flex flex-col justify-between min-h-[115px] relative overflow-hidden"
          style={{
            background: 'rgba(255, 255, 255, 0.025)',
            border: '1px solid rgba(168, 85, 247, 0.25)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold tracking-wider text-purple-300/80">
              Retention
            </span>
            <div className="relative w-6 h-6 flex items-center justify-center group-hover:scale-110 group-hover:-rotate-12 transition-transform duration-200">
              <svg className="w-6 h-6 -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4" />
                <circle
                  cx="18" cy="18" r="14" fill="none"
                  stroke="#a855f7"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={`${safeRecall} 100`}
                  className="drop-shadow-[0_0_6px_rgba(168,85,247,0.9)]"
                />
              </svg>
            </div>
          </div>

          <div className="flex items-end justify-between mt-2">
            <div className="flex items-baseline">
              <span ref={recallRef} className="text-3xl font-black text-white font-mono tracking-tight tabular-nums">
                {safeRecall}
              </span>
              <span className="text-sm font-bold text-purple-300 ml-0.5">%</span>
            </div>

            {/* Violet mini sparkline */}
            <svg className="w-12 h-5 overflow-visible" viewBox="0 0 48 20">
              <path
                d="M 2,14 Q 14,18 24,10 T 36,4 T 46,6"
                fill="none"
                stroke="#a855f7"
                strokeWidth="2"
                strokeLinecap="round"
                className="drop-shadow-[0_0_4px_rgba(168,85,247,0.8)]"
              />
            </svg>
          </div>
        </TiltCard>

        {/* ── 4. Daily Streak (Vibrant Fire Flame + Sparkline) ── */}
        <TiltCard
          glowColor="rgba(249, 115, 22, 0.35)"
          maxTilt={6}
          className="group p-3.5 flex flex-col justify-between min-h-[115px] relative overflow-hidden"
          style={{
            background: 'rgba(255, 255, 255, 0.025)',
            border: '1px solid rgba(249, 115, 22, 0.35)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] uppercase font-black tracking-wider text-orange-400">
                Daily Streak
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse inline-block" />
            </div>
            <div className="w-6 h-6 rounded-lg bg-orange-500/15 border border-orange-500/40 flex items-center justify-center shadow-[0_0_10px_rgba(249,115,22,0.4)] group-hover:scale-110 group-hover:rotate-12 transition-transform duration-200">
              <span className="text-xs select-none" style={{ filter: 'drop-shadow(0 0 6px rgba(249,115,22,0.95))' }}>
                🔥
              </span>
            </div>
          </div>

          <div className="flex items-end justify-between mt-2">
            <div className="flex items-baseline gap-1">
              <span ref={streakRef} className="text-3xl font-black text-white font-mono tracking-tight tabular-nums drop-shadow-[0_0_12px_rgba(249,115,22,0.4)]">
                {safeStreak}
              </span>
              <span className="text-xs text-orange-300 font-bold uppercase tracking-wider">
                {safeStreak === 1 ? 'day' : 'days'}
              </span>
            </div>

            {/* Fire mini sparkline */}
            <svg className="w-12 h-5 overflow-visible" viewBox="0 0 48 20">
              <path
                d="M 2,16 Q 12,10 24,13 T 38,5 T 46,2"
                fill="none"
                stroke="#f97316"
                strokeWidth="2"
                strokeLinecap="round"
                className="drop-shadow-[0_0_6px_rgba(249,115,22,0.9)]"
              />
            </svg>
          </div>
        </TiltCard>

      </div>

      {/* ── Action CTA Button (Inverted Clean White) ── */}
      <div className="relative group mt-1">
        <Link
          href="/review"
          className="w-full py-3 px-4 rounded-xl bg-white hover:bg-neutral-200 text-black font-bold text-xs text-center tracking-tight transition-all duration-150 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.22)] active:scale-[0.98]"
        >
          <span>Start Daily Session</span>
          {safeDue > 0 && (
            <span className="text-[10px] bg-black text-white px-2 py-0.5 rounded-full font-mono font-black">
              {safeDue} Due
            </span>
          )}
        </Link>
      </div>
    </div>
  );
}


