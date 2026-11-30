'use client';

import React, { useMemo } from 'react';
import {
  Flame, BookOpen, Brain, Play, RefreshCw, Github, Loader2, Clock,
} from 'lucide-react';
import TiltCard from '@/components/TiltCard';

import { Problem } from '@/lib/types';

interface DashboardHeroProps {
  userName?: string;
  totalSolved?: number;
  dueCount?: number;
  currentStreak?: number;
  retentionRate?: number;
  onStartReview?: () => void;
  onSyncLeetCode?: () => void;
  leetcodeSyncing?: boolean;
  onSyncGitHub?: () => void;
  githubSyncing?: boolean;
  problems?: Problem[];
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function DashboardHero({
  userName = 'Developer',
  totalSolved = 0,
  dueCount = 0,
  currentStreak = 0,
  retentionRate = 0,
  onStartReview,
  onSyncLeetCode,
  leetcodeSyncing = false,
  onSyncGitHub,
  githubSyncing = false,
}: DashboardHeroProps) {
  const greeting = useMemo(() => getGreeting(), []);

  const stats = [
    {
      label: 'Solved',   value: totalSolved,   suffix: '',   icon: BookOpen,
      iconColor: 'text-emerald-300',
      topBorder: '#00d4aa',
      glow: 'rgba(0,212,170,0.28)',
      valuColor: 'text-emerald-200',
    },
    {
      label: 'Due',      value: dueCount,       suffix: '',   icon: Clock,
      iconColor: 'text-fuchsia-300',
      topBorder: '#e040fb',
      glow: 'rgba(224,64,251,0.28)',
      valuColor: 'text-fuchsia-200',
    },
    {
      label: 'Streak',   value: currentStreak,  suffix: '🔥', icon: Flame,
      iconColor: 'text-orange-300',
      topBorder: '#ff6b2b',
      glow: 'rgba(255,107,43,0.28)',
      valuColor: 'text-orange-200',
    },
    {
      label: 'Recall',   value: retentionRate,  suffix: '%',  icon: Brain,
      iconColor: 'text-sky-300',
      topBorder: '#38bdf8',
      glow: 'rgba(56,189,248,0.28)',
      valuColor: 'text-sky-200',
    },
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#080810]">
      {/* Ambient gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(124,58,237,0.18),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(6,182,212,0.12),transparent_55%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />

      <div className="relative z-10 p-5 sm:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">

          {/* ── LEFT: Hero greeting, headline, actions ── */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-xs text-slate-400 font-medium">
                  {greeting}, <span className="text-white font-semibold">{userName}</span> 👋
                </span>
                {currentStreak > 0 && (
                  <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-300">
                    <Flame className="w-2.5 h-2.5 text-orange-400 animate-pulse" />
                    {currentStreak}-day streak
                  </span>
                )}
              </div>
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-white tracking-tight leading-tight">
                {dueCount > 0 ? (
                  <>
                    You have{' '}
                    <span className="bg-gradient-to-r from-rose-400 to-orange-400 bg-clip-text text-transparent">
                      {dueCount} reviews
                    </span>{' '}
                    waiting 🔥
                  </>
                ) : (
                  <>
                    <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                      All caught up!
                    </span>{' '}
                    Keep the streak going 🔥
                  </>
                )}
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Active recall & spaced repetition engine powering your long-term algorithmic mastery.
              </p>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2.5 pt-1">
              <button
                onClick={onStartReview}
                className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-sm transition-all shadow-lg shadow-violet-500/25 active:scale-95"
              >
                <Play className="w-4 h-4 fill-white" />
                Start Review
                {dueCount > 0 && (
                  <span className="px-2 py-0.5 bg-white/20 rounded-full text-xs font-black font-mono">{dueCount}</span>
                )}
              </button>
              <button
                onClick={onSyncLeetCode}
                disabled={leetcodeSyncing}
                title={leetcodeSyncing ? 'Syncing LeetCode…' : 'Sync LeetCode'}
                className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] transition-all disabled:opacity-50 active:scale-95 flex items-center justify-center"
              >
                {leetcodeSyncing ? (
                  <Loader2 className="w-4 h-4 text-emerald-400 animate-spin" />
                ) : (
                  <RefreshCw className="w-4 h-4 text-emerald-400" />
                )}
              </button>
              <button
                onClick={onSyncGitHub}
                disabled={githubSyncing}
                title="Sync GitHub"
                className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] transition-all disabled:opacity-50 active:scale-95"
              >
                {githubSyncing ? <Loader2 className="w-4 h-4 text-purple-400 animate-spin" /> : <Github className="w-4 h-4 text-purple-400" />}
              </button>
            </div>
          </div>

          {/* ── RIGHT: 4-stat chips with TiltCard & glow ── */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <TiltCard
                  key={stat.label}
                  topBorderColor={stat.topBorder}
                  glowColor={stat.glow}
                  maxTilt={8}
                  className="p-4 cursor-default flex flex-col justify-between min-h-[100px]"
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{stat.label}</p>
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center"
                      style={{ background: `${stat.topBorder}22`, boxShadow: `0 0 10px ${stat.topBorder}55` }}
                    >
                      <Icon className={`w-4 h-4 ${stat.iconColor}`} />
                    </div>
                  </div>
                  <div className="flex items-baseline gap-0.5">
                    <span className={`text-2xl sm:text-3xl font-black font-mono tabular-nums ${stat.valuColor}`}>{stat.value}</span>
                    {stat.suffix && <span className="text-sm font-bold text-slate-300 ml-0.5">{stat.suffix}</span>}
                  </div>
                </TiltCard>
              );
            })}
          </div>

        </div>
      </div>
    </div>
  );
}
