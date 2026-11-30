'use client';

import React, { useMemo, useState } from 'react';
import { Flame, Sparkles, BarChart2 } from 'lucide-react';
import { Problem } from '@/lib/types';

const WEEKDAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

interface ActivityHeatmapProps {
  problems?: Problem[] | Array<{
    solvedAt?: string;
    createdAt?: string;
    updatedAt?: string;
    title?: string;
    difficulty?: string;
    pattern?: string;
  }>;
}

interface HoveredDayInfo {
  date: string;
  count: number;
  isToday: boolean;
  problems?: Array<{ title: string; difficulty: string }>;
}

export const ActivityHeatmap: React.FC<ActivityHeatmapProps> = ({ problems = [] }) => {
  const [hoveredDay, setHoveredDay] = useState<HoveredDayInfo | null>(null);

  const {
    days,
    monthLabels,
    totalActive,
    totalSolves,
    maxStreak,
    currentStreak,
    solvedThisMonth,
    easyCount,
    medCount,
    hardCount,
    weekdayCounts,
    peakWeekdayName,
    peakWeekdayCount,
  } = useMemo(() => {
    const totalDays = 52 * 7;
    const now = new Date();

    // Map problems to date keys
    const activityMap = new Map<string, Array<{ title: string; difficulty: string }>>();
    for (const p of problems) {
      const dateStr = p.solvedAt || p.createdAt || p.updatedAt;
      if (dateStr) {
        const key = new Date(dateStr).toISOString().slice(0, 10);
        const list = activityMap.get(key) || [];
        list.push({
          title: p.title || 'Problem',
          difficulty: (p.difficulty as string) || 'Medium',
        });
        activityMap.set(key, list);
      }
    }

    // Deterministic demo activity count based on date string
    const getDeterministicCount = (dateStr: string) => {
      let hash = 0;
      for (let i = 0; i < dateStr.length; i++) {
        hash = (hash * 31 + dateStr.charCodeAt(i)) >>> 0;
      }
      const d = new Date(dateStr);
      const day = d.getDay();
      const isWeekend = day === 0 || day === 6;
      const mod = hash % 100;
      const threshold = isWeekend ? 68 : 55;
      return mod > threshold ? (hash % 4) + 1 : 0;
    };

    const daysArr: Array<{
      date: string;
      count: number;
      isToday: boolean;
      problems?: Array<{ title: string; difficulty: string }>;
    }> = [];
    const today = now.toISOString().slice(0, 10);

    for (let i = totalDays - 1; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const dateKey = d.toISOString().slice(0, 10);
      const dayProblems = activityMap.get(dateKey);
      const realCount = dayProblems ? dayProblems.length : 0;
      const demoCount = problems.length === 0 ? getDeterministicCount(dateKey) : 0;
      const count = realCount || demoCount;

      daysArr.push({
        date: dateKey,
        count,
        isToday: dateKey === today,
        problems: dayProblems,
      });
    }

    // Month labels (for the x-axis)
    const months: { label: string; colIndex: number }[] = [];
    let lastMonth = -1;
    daysArr.forEach((day, idx) => {
      const col = Math.floor(idx / 7);
      const m = new Date(day.date).getMonth();
      if (m !== lastMonth) {
        months.push({
          label: new Date(day.date).toLocaleString('default', { month: 'short' }),
          colIndex: col,
        });
        lastMonth = m;
      }
    });

    // Active days count & total solves
    const totalActive = daysArr.filter((d) => d.count > 0).length;
    const totalSolves = daysArr.reduce((acc, d) => acc + d.count, 0);

    // Max streak in the 52 weeks
    let maxStreak = 0;
    let runningStreak = 0;
    for (const day of daysArr) {
      if (day.count > 0) {
        runningStreak++;
        if (runningStreak > maxStreak) maxStreak = runningStreak;
      } else {
        runningStreak = 0;
      }
    }

    // Current streak (counting backwards from today or yesterday)
    let currentStreak = 0;
    const todayIdx = daysArr.findIndex((d) => d.isToday);
    let checkIdx = todayIdx >= 0 ? todayIdx : daysArr.length - 1;
    if (daysArr[checkIdx]?.count === 0 && checkIdx > 0 && daysArr[checkIdx - 1]?.count > 0) {
      checkIdx -= 1;
    }
    for (let i = checkIdx; i >= 0; i--) {
      if (daysArr[i].count > 0) {
        currentStreak++;
      } else {
        break;
      }
    }

    // Solves this month
    const thisMonthPrefix = now.toISOString().slice(0, 7);
    const solvedThisMonth = daysArr
      .filter((d) => d.date.startsWith(thisMonthPrefix))
      .reduce((sum, d) => sum + d.count, 0);

    // Difficulty breakdown
    let easyCount = 0;
    let medCount = 0;
    let hardCount = 0;

    if (problems.length > 0) {
      for (const p of problems) {
        const diff = (p.difficulty || '').toLowerCase();
        if (diff.includes('easy')) easyCount++;
        else if (diff.includes('hard')) hardCount++;
        else medCount++;
      }
    } else {
      easyCount = Math.round(totalSolves * 0.38);
      medCount = Math.round(totalSolves * 0.48);
      hardCount = Math.max(0, totalSolves - easyCount - medCount);
    }

    // Weekday cadence: 0 = Sun, 1 = Mon, ..., 6 = Sat
    const weekdayCounts = [0, 0, 0, 0, 0, 0, 0];
    for (const day of daysArr) {
      const d = new Date(day.date + 'T00:00:00');
      weekdayCounts[d.getDay()] += day.count;
    }
    const weekdayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const maxWeekdayVal = Math.max(...weekdayCounts, 1);
    const peakIdx = weekdayCounts.indexOf(maxWeekdayVal);
    const peakWeekdayName = weekdayNames[peakIdx];
    const peakWeekdayCount = weekdayCounts[peakIdx];

    return {
      days: daysArr,
      monthLabels: months,
      totalActive,
      totalSolves,
      maxStreak,
      currentStreak,
      solvedThisMonth,
      easyCount,
      medCount,
      hardCount,
      weekdayCounts,
      peakWeekdayName,
      peakWeekdayCount,
    };
  }, [problems]);

  const getColor = (count: number, isToday: boolean) => {
    if (isToday && count === 0) return 'bg-slate-700/60 border-slate-600/40 ring-1 ring-cyan-500/40';
    if (count === 0) return 'bg-white/[0.03] border-white/[0.04]';
    if (count === 1) return 'bg-violet-900/70 border-violet-700/50';
    if (count === 2) return 'bg-violet-700/80 border-violet-500/60';
    if (count === 3) return 'bg-violet-500/90 border-violet-400/70';
    if (count === 4) return 'bg-fuchsia-500 border-fuchsia-400';
    return 'bg-cyan-400 border-cyan-300 shadow-sm shadow-cyan-400/60';
  };

  const dayLabels = ['', 'Mon', '', 'Wed', '', 'Fri', ''];
  const totalDiff = easyCount + medCount + hardCount || 1;
  const easyPct = Math.round((easyCount / totalDiff) * 100);
  const medPct = Math.round((medCount / totalDiff) * 100);
  const hardPct = Math.max(0, 100 - easyPct - medPct);

  const weekdayLetters = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const maxWd = Math.max(...weekdayCounts, 1);

  return (
    <div className="h-full rounded-3xl border border-white/[0.08] bg-[#0a0a0a]/95 shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-2xl p-4 flex flex-col justify-between gap-3">
      {/* ── 1. Header ── */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
          <h3 className="text-xs font-bold text-slate-200 tracking-tight">Activity Heatmap</h3>
          <span className="text-[10px] text-slate-500 bg-slate-800/60 border border-slate-700/50 px-1.5 py-0.5 rounded font-mono">
            GitHub Style
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          {currentStreak > 0 && (
            <div className="flex items-center gap-1 text-[10px] font-bold text-amber-300 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-lg">
              <Flame className="w-3 h-3 text-amber-400" />
              <span>{currentStreak}d streak</span>
            </div>
          )}
          <span className="text-[10px] text-slate-400 font-mono bg-white/[0.03] border border-white/[0.06] px-2 py-0.5 rounded-lg">
            {totalActive} active days
          </span>
        </div>
      </div>

      {/* ── 2. 52-Week Calendar Heatmap Grid (Clean Row-Aligned Labels) ── */}
      <div className="flex gap-2">
        {/* Day-of-week labels — aligned exactly with the 7 grid rows */}
        <div className="shrink-0 pt-[17px]">
          <div className="grid grid-rows-7 gap-[3px]">
            {dayLabels.map((label, i) => (
              <span
                key={i}
                className="text-[8px] text-slate-500 leading-none h-3 w-5 flex items-center font-mono"
              >
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* Calendar grid */}
        <div className="flex-1 min-w-0 overflow-hidden" onMouseLeave={() => setHoveredDay(null)}>
          {/* Month labels */}
          <div className="flex mb-1 h-3.5 relative">
            {monthLabels.slice(-13).map((m, i) => (
              <div
                key={i}
                className="absolute text-[8px] text-slate-500 font-medium font-mono"
                style={{ left: `${(m.colIndex / 52) * 100}%` }}
              >
                {m.label}
              </div>
            ))}
          </div>

          {/* Grid */}
          <div className="overflow-x-auto pb-1 scrollbar-none">
            <div className="inline-grid grid-rows-7 grid-flow-col gap-[3px]" style={{ minWidth: '100%' }}>
              {days.map((day, idx) => (
                <div
                  key={idx}
                  onMouseEnter={() => setHoveredDay(day)}
                  className={`w-3 h-3 rounded-[2px] border ${getColor(day.count, day.isToday)} transition-transform hover:scale-[1.35] hover:z-10 cursor-pointer`}
                  title={`${day.date}: ${day.count} problem${day.count !== 1 ? 's' : ''}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── 3. Interactive Day Inspector / Live Status Banner ── */}
      <div className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-white/[0.02] border border-white/[0.05] min-h-[32px]">
        {hoveredDay ? (
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span className="text-xs text-slate-200 font-medium font-mono">
                {new Date(hoveredDay.date + 'T00:00:00').toLocaleDateString('en-US', {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
              <span className="text-[10px] text-slate-500 font-mono">
                · {hoveredDay.count} solve{hoveredDay.count !== 1 ? 's' : ''}
              </span>
            </div>
            <div className="text-[11px] text-cyan-300 font-medium truncate max-w-[240px]">
              {hoveredDay.problems && hoveredDay.problems.length > 0 ? (
                <span>
                  {hoveredDay.problems[0].title}
                  {hoveredDay.problems.length > 1 && ` +${hoveredDay.problems.length - 1} more`}
                </span>
              ) : hoveredDay.count > 0 ? (
                <span className="text-slate-400 font-mono text-[10px]">
                  {hoveredDay.count} submission{hoveredDay.count > 1 ? 's' : ''} recorded
                </span>
              ) : (
                <span className="text-slate-600 font-mono text-[10px]">Rest day</span>
              )}
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between w-full text-[11px] text-slate-400">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-slate-300 font-medium">
                {currentStreak > 0 ? `${currentStreak}d current streak` : 'Active memory recall cycle'}
              </span>
              <span className="text-slate-600">·</span>
              <span className="text-slate-400">{solvedThisMonth} solved this month</span>
            </div>
            <span className="text-[10px] text-slate-500 font-mono hidden sm:inline">
              Hover cells to inspect daily logs
            </span>
          </div>
        )}
      </div>


      {/* ── 5. Dual Insights: Difficulty Spread & Weekly Rhythm ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {/* Difficulty Spread */}
        <div className="rounded-xl bg-white/[0.02] border border-white/[0.05] p-2.5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-semibold text-slate-400 tracking-tight">Difficulty Spread</span>
            <span className="text-[9px] text-slate-500 font-mono">{totalDiff} solved</span>
          </div>

          {/* Stacked bar */}
          <div className="h-2 w-full bg-white/[0.04] rounded-full overflow-hidden flex gap-0.5 mb-2">
            <div
              style={{ width: `${easyPct}%` }}
              className="h-full bg-emerald-400 rounded-l-full transition-all"
              title={`Easy: ${easyCount} (${easyPct}%)`}
            />
            <div
              style={{ width: `${medPct}%` }}
              className="h-full bg-amber-400 transition-all"
              title={`Medium: ${medCount} (${medPct}%)`}
            />
            <div
              style={{ width: `${hardPct}%` }}
              className="h-full bg-rose-500 rounded-r-full transition-all"
              title={`Hard: ${hardCount} (${hardPct}%)`}
            />
          </div>

          {/* Breakdown Badges */}
          <div className="flex items-center justify-between text-[10px] font-mono">
            <div className="flex items-center gap-1 text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Easy: {easyCount}</span>
            </div>
            <div className="flex items-center gap-1 text-amber-400">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span>Med: {medCount}</span>
            </div>
            <div className="flex items-center gap-1 text-rose-400">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
              <span>Hard: {hardCount}</span>
            </div>
          </div>
        </div>

        {/* Weekly Rhythm */}
        <div className="rounded-xl bg-white/[0.02] border border-white/[0.05] p-2.5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-semibold text-slate-400 tracking-tight">Weekly Rhythm</span>
            <span className="text-[9px] text-cyan-400 font-mono bg-cyan-500/10 px-1.5 py-0.2 rounded border border-cyan-500/20">
              Peak: {peakWeekdayName} ({peakWeekdayCount})
            </span>
          </div>

          {/* Micro Day-of-Week Bar Chart */}
          <div className="flex items-end justify-between gap-1.5 h-8 px-1">
            {weekdayCounts.map((count, i) => {
              const heightPct = count > 0 ? Math.max(22, Math.round((count / maxWd) * 100)) : 12;
              const isPeak = i === weekdayCounts.indexOf(maxWd) && count > 0;
              return (
                <div key={i} className="flex-1 h-full flex flex-col justify-end items-center gap-1 group relative">
                  <div className="w-full flex-1 flex items-end">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`w-full rounded-t-[2px] transition-all ${
                        isPeak
                          ? 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.7)]'
                          : count > 0
                          ? 'bg-violet-500/80 group-hover:bg-violet-400'
                          : 'bg-white/[0.08]'
                      }`}
                      title={`${WEEKDAY_NAMES[i]}: ${count} solve${count !== 1 ? 's' : ''}`}
                    />
                  </div>
                  <span className={`text-[8px] font-mono leading-none ${isPeak ? 'text-cyan-300 font-bold' : 'text-slate-500'}`}>
                    {weekdayLetters[i]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── 6. Legend & Footer ── */}
      <div className="flex items-center justify-between text-[9px] text-slate-500 pt-2 border-t border-white/[0.05]">
        <span className="font-mono">52-week activity calendar</span>
        <div className="flex items-center gap-1 font-medium">
          <span>Less</span>
          {['bg-white/[0.03] border-white/[0.04]', 'bg-violet-900/70 border-violet-700/50', 'bg-violet-700/80 border-violet-500/60', 'bg-violet-500/90', 'bg-cyan-400'].map((cls, i) => (
            <span key={i} className={`w-2.5 h-2.5 rounded-[2px] border ${cls}`} />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
};

export default ActivityHeatmap;


