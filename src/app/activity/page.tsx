'use client';

export const dynamic = 'force-dynamic';

import React, { useState, useEffect } from 'react';
import { Activity, Flame, TrendingUp, Calendar, Clock, CheckCircle2, BookOpen, BarChart3, Target } from 'lucide-react';
import { Problem } from '@/lib/types';
import { enhanceProblemWithKnownSolution } from '@/lib/problemLibrary';
import { problemStore } from '@/lib/store';
import ReviewCalendar from '@/components/ReviewCalendar';

interface DayActivity {
  date: string;           // ISO date string YYYY-MM-DD
  label: string;          // e.g. "Mon, Aug 11"
  count: number;
  problems: string[];
}

function getDayKey(dateStr: string): string {
  return new Date(dateStr).toISOString().slice(0, 10);
}

function buildHeatmapWeeks(activityMap: Map<string, number>): Array<Array<{ date: string; count: number }>> {
  const weeks: Array<Array<{ date: string; count: number }>> = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Start from 15 weeks ago, on a Sunday
  const start = new Date(today);
  start.setDate(today.getDate() - 15 * 7 - today.getDay());

  const cursor = new Date(start);
  let week: Array<{ date: string; count: number }> = [];

  while (cursor <= today) {
    const key = cursor.toISOString().slice(0, 10);
    week.push({ date: key, count: activityMap.get(key) ?? 0 });
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  if (week.length > 0) weeks.push(week);
  return weeks;
}

function heatColor(count: number): string {
  if (count === 0) return 'bg-[#1a1a1a]';
  if (count === 1) return 'bg-indigo-500/30';
  if (count === 2) return 'bg-indigo-500/55';
  if (count <= 4) return 'bg-indigo-500/80';
  return 'bg-indigo-400';
}

export default function ActivityPage() {
  const [problems, setProblems] = useState<Problem[]>(() => {
    return problemStore.getProblems().map(enhanceProblemWithKnownSolution);
  });
  const [loading, setLoading] = useState(() => problemStore.getProblems().length === 0);

  useEffect(() => {
    const initial = problemStore.getProblems().map(enhanceProblemWithKnownSolution);
    if (initial.length > 0) {
      setProblems(initial);
      setLoading(false);
    }

    const load = async () => {
      try {
        const res = await fetch('/api/problems');
        const json = await res.json();
        if (json.success && Array.isArray(json.data) && json.data.length > 0) {
          const loaded = json.data.map(enhanceProblemWithKnownSolution);
          const localProblems = problemStore.getProblems().map(enhanceProblemWithKnownSolution);
          const mergedMap = new Map<string, Problem>();

          for (const p of loaded) {
            const key = (p.slug || p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')).toLowerCase().trim();
            mergedMap.set(key, p);
          }
          for (const p of localProblems) {
            const key = (p.slug || p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')).toLowerCase().trim();
            if (!mergedMap.has(key)) {
              mergedMap.set(key, p);
            }
          }

          setProblems(Array.from(mergedMap.values()));
        }
      } catch {
        /* fall through */
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  // Build activity map from solvedAt dates
  const activityMap = new Map<string, number>();
  const activityDetails = new Map<string, string[]>();
  problems.forEach((p) => {
    if (p.solvedAt) {
      const key = getDayKey(p.solvedAt);
      activityMap.set(key, (activityMap.get(key) ?? 0) + 1);
      const titles = activityDetails.get(key) ?? [];
      titles.push(p.title);
      activityDetails.set(key, titles);
    }
  });

  const heatmapWeeks = buildHeatmapWeeks(activityMap);

  // Recent activity (last 10 days with problems)
  const recentDays: DayActivity[] = [];
  const seen = new Set<string>();
  [...problems]
    .filter((p) => p.solvedAt)
    .sort((a, b) => new Date(b.solvedAt!).getTime() - new Date(a.solvedAt!).getTime())
    .forEach((p) => {
      const key = getDayKey(p.solvedAt!);
      if (!seen.has(key)) {
        seen.add(key);
        recentDays.push({
          date: key,
          label: new Date(p.solvedAt!).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
          count: activityMap.get(key) ?? 0,
          problems: activityDetails.get(key) ?? [],
        });
      }
    });
  const recentDaysSlice = recentDays.slice(0, 10);

  // Stats
  const totalProblems = problems.length;
  const solvedThisWeek = problems.filter((p) => {
    if (!p.solvedAt) return false;
    const d = new Date(p.solvedAt);
    const now = new Date();
    return (now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24) <= 7;
  }).length;
  const solvedThisMonth = problems.filter((p) => {
    if (!p.solvedAt) return false;
    const d = new Date(p.solvedAt);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).length;
  const activeDays = activityMap.size;
  const totalDays = Math.max(
    1,
    problems.reduce((acc, p) => {
      if (!p.solvedAt) return acc;
      const d = new Date(p.solvedAt);
      const now = new Date();
      return Math.max(acc, Math.ceil((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24)));
    }, 1)
  );
  const consistencyPct = Math.min(100, Math.round((activeDays / Math.min(totalDays, 30)) * 100));

  const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="min-h-screen bg-[#000000] text-slate-100 px-4 lg:px-8 py-6 space-y-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-violet-500/15 flex items-center justify-center border border-violet-500/30">
          <Activity className="w-5 h-5 text-violet-400" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">Activity Overview</h1>
          <p className="text-xs text-slate-500">Your coding consistency, streak analytics, and upcoming reviews</p>
        </div>
      </div>

      {/* ── Review Forecast Calendar ── */}
      {!loading && <ReviewCalendar problems={problems} />}

      {/* Stats Row */}
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="w-8 h-8 border-2 border-violet-500/40 border-t-violet-400 rounded-full animate-spin" />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Total Solved */}
            <div className="rounded-2xl bg-[#0a0a0a] border border-[#1a1a1a] p-4 hover:border-violet-500/30 transition-all">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-semibold text-slate-400">Total Solved</span>
              </div>
              <p className="text-3xl font-black text-white">{totalProblems}</p>
              <p className="text-xs text-slate-500 mt-0.5">problems in vault</p>
            </div>

            {/* This Week */}
            <div className="rounded-2xl bg-[#0a0a0a] border border-[#1a1a1a] p-4 hover:border-indigo-500/30 transition-all">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-semibold text-slate-400">This Week</span>
              </div>
              <p className="text-3xl font-black text-white">{solvedThisWeek}</p>
              <p className="text-xs text-slate-500 mt-0.5">problems added</p>
            </div>

            {/* This Month */}
            <div className="rounded-2xl bg-[#0a0a0a] border border-[#1a1a1a] p-4 hover:border-cyan-500/30 transition-all">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-semibold text-slate-400">This Month</span>
              </div>
              <p className="text-3xl font-black text-white">{solvedThisMonth}</p>
              <p className="text-xs text-slate-500 mt-0.5">problems added</p>
            </div>

            {/* Consistency */}
            <div className="rounded-2xl bg-[#0a0a0a] border border-[#1a1a1a] p-4 hover:border-amber-500/30 transition-all">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-semibold text-slate-400">Consistency</span>
              </div>
              <p className="text-3xl font-black text-white">{consistencyPct}%</p>
              <p className="text-xs text-slate-500 mt-0.5">{activeDays} active days</p>
            </div>
          </div>

          {/* Activity Heatmap */}
          <div className="rounded-2xl bg-[#0a0a0a] border border-[#1a1a1a] p-5">
            <div className="flex items-center gap-2 mb-5">
              <BarChart3 className="w-4 h-4 text-indigo-400" />
              <h2 className="text-sm font-bold text-slate-200">Solving Heatmap — last 15 weeks</h2>
            </div>

            <div className="overflow-x-auto pb-1">
              <div className="flex gap-1" style={{ minWidth: 'max-content' }}>
                {/* Day labels column */}
                <div className="flex flex-col gap-1 mr-1 mt-5">
                  {DAY_LABELS.map((d) => (
                    <div key={d} className="h-3 flex items-center">
                      <span className="text-[9px] text-slate-600 w-6">{d}</span>
                    </div>
                  ))}
                </div>

                {/* Weeks */}
                {heatmapWeeks.map((week, wi) => (
                  <div key={wi} className="flex flex-col gap-1">
                    {wi === 0 && <div className="h-5" />}
                    {week.map((day) => (
                      <div
                        key={day.date}
                        title={
                          day.count > 0
                            ? `${day.date}: ${day.count} problem${day.count > 1 ? 's' : ''}`
                            : day.date
                        }
                        className={`w-3 h-3 rounded-sm ${heatColor(day.count)} transition-opacity hover:opacity-80 cursor-default`}
                      />
                    ))}
                  </div>
                ))}
              </div>

              {/* Legend */}
              <div className="flex items-center gap-1.5 mt-3 justify-end">
                <span className="text-[10px] text-slate-600">Less</span>
                {[0, 1, 2, 3, 5].map((c) => (
                  <div key={c} className={`w-3 h-3 rounded-sm ${heatColor(c)}`} />
                ))}
                <span className="text-[10px] text-slate-600">More</span>
              </div>
            </div>
          </div>

          {/* Recent Activity Feed */}
          <div className="rounded-2xl bg-[#0a0a0a] border border-[#1a1a1a] p-5">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-4 h-4 text-violet-400" />
              <h2 className="text-sm font-bold text-slate-200">Recent Activity</h2>
            </div>

            {recentDaysSlice.length === 0 ? (
              <div className="flex flex-col items-center py-10 text-center">
                <div className="w-12 h-12 rounded-2xl bg-[#141414] border border-dashed border-[#2a2a2a] flex items-center justify-center mb-3">
                  <Flame className="w-6 h-6 text-slate-600" />
                </div>
                <p className="text-sm text-slate-500 font-medium">No activity yet</p>
                <p className="text-xs text-slate-600 mt-1">Sync your first LeetCode problem to see your history</p>
              </div>
            ) : (
              <div className="space-y-3">
                {recentDaysSlice.map((day) => (
                  <div key={day.date} className="flex items-start gap-3 p-3 rounded-xl bg-[#0d0d0d] border border-[#1e1e1e] hover:border-violet-500/30 transition-all">
                    <div className="w-8 h-8 rounded-lg bg-violet-500/15 flex items-center justify-center shrink-0">
                      <BookOpen className="w-4 h-4 text-violet-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-slate-300">{day.label}</p>
                        <span className="text-[10px] font-bold bg-indigo-500/15 text-indigo-300 border border-indigo-500/20 px-2 py-0.5 rounded-full shrink-0">
                          {day.count} solved
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                        {day.problems.slice(0, 3).join(' · ')}{day.problems.length > 3 ? ` +${day.problems.length - 3} more` : ''}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
