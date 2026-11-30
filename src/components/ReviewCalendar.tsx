'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Problem } from '@/lib/types';
import { ChevronLeft, ChevronRight, CalendarDays, BookOpen, Flame } from 'lucide-react';

interface ReviewCalendarProps {
  problems: Problem[];
}

type DayData = {
  date: Date;
  key: string;
  isToday: boolean;
  isCurrentMonth: boolean;
  dueCount: number;
  easyCount: number;
  mediumCount: number;
  hardCount: number;
  problems: Problem[];
};

function getDifficultyColor(diff: string): string {
  switch (diff?.toUpperCase()) {
    case 'EASY':   return 'bg-emerald-400';
    case 'MEDIUM': return 'bg-amber-400';
    case 'HARD':   return 'bg-rose-400';
    default:       return 'bg-slate-500';
  }
}

function toDateKey(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function buildCalendarGrid(year: number, month: number): Date[] {
  const firstDay = new Date(year, month, 1);
  const lastDay  = new Date(year, month + 1, 0);
  const startDow = firstDay.getDay();
  const days: Date[] = [];
  for (let i = startDow - 1; i >= 0; i--) {
    days.push(new Date(year, month, -i));
  }
  for (let d = 1; d <= lastDay.getDate(); d++) {
    days.push(new Date(year, month, d));
  }
  while (days.length < 42) {
    const last = days[days.length - 1];
    const next = new Date(last);
    next.setDate(last.getDate() + 1);
    days.push(next);
  }
  return days;
}

export default function ReviewCalendar({ problems }: ReviewCalendarProps) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [viewYear,  setViewYear]  = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedKey, setSelectedKey] = useState<string | null>(toDateKey(today));

  const duemap = useMemo(() => {
    const map = new Map<string, Problem[]>();
    for (const p of problems) {
      if (!p.nextReview) continue;
      const nr = new Date(p.nextReview);
      nr.setHours(0, 0, 0, 0);
      const key = toDateKey(nr);
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(p);
    }
    return map;
  }, [problems]);

  const todayKey = toDateKey(today);
  const todayDue = duemap.get(todayKey) ?? [];

  const calDays = useMemo(() => buildCalendarGrid(viewYear, viewMonth), [viewYear, viewMonth]);

  const dayData: DayData[] = calDays.map((date) => {
    const key = toDateKey(date);
    const probs = duemap.get(key) ?? [];
    return {
      date, key,
      isToday: key === todayKey,
      isCurrentMonth: date.getMonth() === viewMonth,
      dueCount:    probs.length,
      easyCount:   probs.filter(p => p.difficulty === 'EASY').length,
      mediumCount: probs.filter(p => p.difficulty === 'MEDIUM').length,
      hardCount:   probs.filter(p => p.difficulty === 'HARD').length,
      problems: probs,
    };
  });

  const selectedDay = dayData.find(d => d.key === selectedKey);

  const prevMonth = () => { if (viewMonth === 0) { setViewYear(y => y - 1); setViewMonth(11); } else { setViewMonth(m => m - 1); } };
  const nextMonth = () => { if (viewMonth === 11) { setViewYear(y => y + 1); setViewMonth(0); } else { setViewMonth(m => m + 1); } };

  const monthLabel = new Date(viewYear, viewMonth).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const heatClass = (count: number, isCurrentMonth: boolean) => {
    if (!isCurrentMonth) return '';
    if (count === 0)  return 'bg-[#0c0f1d] border-white/[0.05]';
    if (count <= 2)   return 'bg-indigo-500/10 border-indigo-500/20';
    if (count <= 5)   return 'bg-indigo-500/20 border-indigo-500/30';
    if (count <= 10)  return 'bg-indigo-500/30 border-indigo-500/40';
    return             'bg-indigo-500/40 border-indigo-500/50';
  };

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#0a0a0a]/95 backdrop-blur-xl p-4 sm:p-5 flex flex-col lg:flex-row gap-4">
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-indigo-400" />
            <h3 className="text-sm font-bold text-white">Review Forecast</h3>
            {todayDue.length > 0 && (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30 px-2 py-0.5 rounded-full animate-pulse">
                <Flame className="w-2.5 h-2.5" />
                {todayDue.length} due today
              </span>
            )}
          </div>
          <div className="flex items-center gap-1">
            <button onClick={prevMonth} className="w-6 h-6 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="text-xs font-semibold text-slate-300 min-w-[120px] text-center">{monthLabel}</span>
            <button onClick={nextMonth} className="w-6 h-6 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-0.5 mb-1">
          {DOW.map(d => (
            <div key={d} className="text-center text-[10px] font-bold text-slate-500 uppercase py-1">{d}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-0.5">
          {dayData.map((day) => (
            <button
              key={day.key}
              onClick={() => setSelectedKey(day.key === selectedKey ? null : day.key)}
              className={`
                relative rounded-lg border p-1 min-h-[44px] flex flex-col items-center justify-start
                transition-all duration-150 group touch-manipulation
                ${day.isToday
                  ? 'ring-2 ring-indigo-500/60 shadow-[0_0_12px_rgba(99,102,241,0.3)] bg-indigo-500/15 border-indigo-500/40'
                  : selectedKey === day.key
                    ? 'ring-1 ring-white/30 bg-white/[0.06] border-white/20'
                    : `${heatClass(day.dueCount, day.isCurrentMonth)} hover:bg-white/[0.05] hover:border-white/15 border`
                }
                ${!day.isCurrentMonth ? 'opacity-25' : ''}
              `}
            >
              <span className={`text-[11px] font-bold leading-none mb-0.5 ${day.isToday ? 'text-indigo-300' : day.isCurrentMonth ? 'text-slate-200' : 'text-slate-600'}`}>
                {day.date.getDate()}
              </span>
              {day.dueCount > 0 && day.isCurrentMonth && (
                <span className={`text-[9px] font-black font-mono leading-none mb-0.5 ${day.isToday ? 'text-indigo-300' : 'text-slate-300'}`}>
                  {day.dueCount}
                </span>
              )}
              {day.dueCount > 0 && day.isCurrentMonth && (
                <div className="flex items-center gap-[2px] mt-auto">
                  {day.easyCount > 0 && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_3px_rgba(52,211,153,0.7)]" />}
                  {day.mediumCount > 0 && <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_3px_rgba(251,191,36,0.7)]" />}
                  {day.hardCount > 0 && <span className="w-1.5 h-1.5 rounded-full bg-rose-400 shadow-[0_0_3px_rgba(251,113,133,0.7)]" />}
                </div>
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 mt-3 pt-3 border-t border-white/[0.06]">
          <span className="text-[10px] text-slate-500 font-medium">Legend:</span>
          {[{ label: 'Easy', cls: 'bg-emerald-400' }, { label: 'Medium', cls: 'bg-amber-400' }, { label: 'Hard', cls: 'bg-rose-400' }].map(({ label, cls }) => (
            <span key={label} className="flex items-center gap-1 text-[10px] text-slate-400">
              <span className={`w-2 h-2 rounded-full ${cls}`} />
              {label}
            </span>
          ))}
          <span className="ml-auto text-[10px] text-slate-500">Click date to inspect</span>
        </div>
      </div>

      <div className="w-full lg:w-64 shrink-0 border-t lg:border-t-0 lg:border-l border-white/[0.06] pt-4 lg:pt-0 lg:pl-5">
        {selectedDay ? (
          <>
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs font-bold text-white">
                  {selectedDay.date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                </p>
                <p className="text-[10px] text-slate-500 mt-0.5">
                  {selectedDay.isToday ? '?? Today' : selectedDay.dueCount === 0 ? 'No reviews' : `${selectedDay.dueCount} problem${selectedDay.dueCount !== 1 ? 's' : ''} due`}
                </p>
              </div>
              {selectedDay.dueCount > 0 && (
                <Link href="/review" className="inline-flex items-center gap-1 text-[10px] font-bold bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 border border-indigo-500/30 px-2.5 py-1.5 rounded-lg transition-all touch-manipulation">
                  <BookOpen className="w-3 h-3" />
                  Start
                </Link>
              )}
            </div>

            {selectedDay.dueCount === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-2">
                  <span className="text-lg">?</span>
                </div>
                <p className="text-xs font-semibold text-emerald-300 mb-1">Rest Day</p>
                <p className="text-[10px] text-slate-500">No reviews scheduled</p>
              </div>
            ) : (
              <div className="space-y-1.5 max-h-[280px] overflow-y-auto pr-1">
                {selectedDay.problems.map((p) => (
                  <div key={p.id} className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-colors group">
                    <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${getDifficultyColor(p.difficulty)}`} />
                    <span className="text-[11px] text-slate-300 font-medium truncate flex-1 group-hover:text-white transition-colors">
                      {p.title}
                    </span>
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md shrink-0 ${
                      p.difficulty === 'EASY' ? 'bg-emerald-500/15 text-emerald-400' :
                      p.difficulty === 'MEDIUM' ? 'bg-amber-500/15 text-amber-400' :
                      'bg-rose-500/15 text-rose-400'
                    }`}>
                      {p.difficulty === 'EASY' ? 'E' : p.difficulty === 'MEDIUM' ? 'M' : 'H'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full py-8 text-center">
            <CalendarDays className="w-8 h-8 text-slate-600 mb-2" />
            <p className="text-xs text-slate-500">Click a date to see<br />scheduled reviews</p>
          </div>
        )}
      </div>
    </div>
  );
}
