'use client';

import React from 'react';
import {
  Brain,
  Code2,
  Clock,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Layers,
  Compass,
  Flame,
  BookOpen,
  Zap,
  TrendingUp,
  FolderOpen,
} from 'lucide-react';
import { SheetProgress } from '@/lib/sheetsData';
import { Problem } from '@/lib/types';

interface ReviewDeckHubProps {
  userProblems: Problem[];
  leetcodeDueCount: number;
  striverProgress: SheetProgress;
  nc150Progress: SheetProgress;
  nc250Progress: SheetProgress;
  gfgProgress: SheetProgress;
  onSelectDeck: (
    section: 'leetcode' | 'striverA2Z' | 'neetcode150' | 'neetcode250' | 'geeksforgeeks',
    scope?: 'solved' | 'due' | 'all',
    topic?: string
  ) => void;
  onOpenStepDrawer: (sheetId: 'striverA2Z' | 'neetcode150' | 'neetcode250' | 'geeksforgeeks') => void;
}

export function ReviewDeckHub({
  userProblems,
  leetcodeDueCount,
  striverProgress,
  nc150Progress,
  nc250Progress,
  gfgProgress,
  onSelectDeck,
  onOpenStepDrawer,
}: ReviewDeckHubProps) {
  const totalAllDue =
    leetcodeDueCount + striverProgress.dueCount + nc150Progress.dueCount + nc250Progress.dueCount + (gfgProgress?.dueCount || 0);

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/90 via-purple-950/20 to-slate-900/90 p-8 backdrop-blur-xl shadow-2xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/10 border border-purple-500/20 text-purple-300">
              <Brain className="w-3.5 h-3.5 text-purple-400" />
              Multi-Source Active Recall System
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Curriculum Review Decks
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Study your personal LeetCode submissions and structured DSA roadmaps in dedicated, isolated decks. 
              Each deck maintains separate SM-2 spaced repetition queues and step-wise revision targets.
            </p>
          </div>

          {/* Quick All-Due Action */}
          <div className="flex flex-col sm:flex-row md:flex-col gap-3 min-w-[240px]">
            <button
              onClick={() => onSelectDeck('leetcode', 'due')}
              className="group relative px-5 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 text-white font-bold text-sm shadow-xl shadow-purple-600/25 hover:shadow-purple-600/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 border border-white/20"
            >
              <Zap className="w-4 h-4 text-amber-300 fill-amber-300 animate-pulse" />
              <span>Review All Due ({totalAllDue})</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => onSelectDeck('striverA2Z', 'solved')}
              className="px-5 py-3 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2 border border-white/10"
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>Quick Revise Striver Sheet</span>
            </button>
          </div>
        </div>
      </div>

      {/* The 4 Dedicated Deck Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. LeetCode Synced Deck */}
        <div className="group relative rounded-3xl border border-white/10 bg-slate-900/60 hover:bg-slate-900/80 p-6 backdrop-blur-xl transition-all duration-300 hover:border-amber-500/40 hover:shadow-2xl hover:shadow-amber-500/10 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 group-hover:scale-110 transition-transform">
                  <Code2 className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight">LeetCode Synced</h2>
                  <p className="text-xs text-slate-400">Personal Synced Submissions</p>
                </div>
              </div>
              <span className="px-3 py-1 text-[11px] font-bold rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20">
                Personal Sync
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Review your exact submitted code solutions, runtime/memory percentiles, and personal mistake notes.
            </p>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-2 pt-2">
              <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5 text-center">
                <div className="text-lg font-black text-white">{userProblems.length}</div>
                <div className="text-[10px] text-slate-400 font-medium">Total Solved</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5 text-center">
                <div className="text-lg font-black text-amber-400">{leetcodeDueCount}</div>
                <div className="text-[10px] text-amber-300 font-medium">Due Today</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5 text-center">
                <div className="text-lg font-black text-emerald-400">
                  {userProblems.length > 0 ? `${Math.round((userProblems.filter(p => p.repetition > 2).length / userProblems.length) * 100)}%` : '0%'}
                </div>
                <div className="text-[10px] text-emerald-300 font-medium">Mastered</div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-6 space-y-2 border-t border-white/5 mt-6">
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => onSelectDeck('leetcode', 'due')}
                className="w-full py-2.5 px-3 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
              >
                <Clock className="w-3.5 h-3.5" />
                Due Today ({leetcodeDueCount})
              </button>
              <button
                onClick={() => onSelectDeck('leetcode', 'all')}
                className="w-full py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 font-semibold text-xs flex items-center justify-center gap-1.5 transition-all"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Revise All ({userProblems.length})
              </button>
            </div>
          </div>
        </div>

        {/* 2. Striver A2Z Sheet Deck */}
        <div className="group relative rounded-3xl border border-white/10 bg-slate-900/60 hover:bg-slate-900/80 p-6 backdrop-blur-xl transition-all duration-300 hover:border-purple-500/40 hover:shadow-2xl hover:shadow-purple-500/10 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 group-hover:scale-110 transition-transform">
                  <Layers className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight">Striver A2Z Sheet</h2>
                  <p className="text-xs text-slate-400">16 Steps Master Curriculum</p>
                </div>
              </div>
              <span className="px-3 py-1 text-[11px] font-bold rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20">
                16 Steps
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Step-by-step roadmap from basics to DP with Brute Force, Better Approach, Optimal Solution breakdowns and TUF video lectures.
            </p>

            {/* Progress Bar */}
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Curriculum Progress</span>
                <span className="text-purple-300 font-bold">
                  {striverProgress.solvedCount} / {striverProgress.totalProblems} ({striverProgress.percentage}%)
                </span>
              </div>
              <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-white/5">
                <div
                  className="h-full bg-gradient-to-r from-purple-600 to-indigo-500 rounded-full transition-all duration-500"
                  style={{ width: `${striverProgress.percentage}%` }}
                />
              </div>
            </div>

            {/* Difficulty breakdown */}
            <div className="flex items-center gap-2 pt-1">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Easy: {striverProgress.easySolved}/{striverProgress.easyTotal}
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                Med: {striverProgress.medSolved}/{striverProgress.medTotal}
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                Hard: {striverProgress.hardSolved}/{striverProgress.hardTotal}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-6 space-y-2 border-t border-white/5 mt-6">
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => onSelectDeck('striverA2Z', 'due')}
                className="w-full py-2.5 px-3 rounded-xl bg-purple-500/15 hover:bg-purple-500/25 border border-purple-500/30 text-purple-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
              >
                <Clock className="w-3.5 h-3.5" />
                Due Today ({striverProgress.dueCount})
              </button>
              <button
                onClick={() => onSelectDeck('striverA2Z', 'solved')}
                className="w-full py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 font-semibold text-xs flex items-center justify-center gap-1.5 transition-all"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
                Revise Solved ({striverProgress.solvedCount})
              </button>
            </div>
            <button
              onClick={() => onOpenStepDrawer('striverA2Z')}
              className="w-full py-2 px-3 rounded-xl bg-slate-950/60 hover:bg-slate-950 border border-white/5 hover:border-purple-500/30 text-slate-300 hover:text-white font-medium text-xs flex items-center justify-center gap-2 transition-all"
            >
              <FolderOpen className="w-3.5 h-3.5 text-purple-400" />
              <span>Browse All 16 Steps & Choose Target...</span>
            </button>
          </div>
        </div>

        {/* 3. NeetCode 150 Deck */}
        <div className="group relative rounded-3xl border border-white/10 bg-slate-900/60 hover:bg-slate-900/80 p-6 backdrop-blur-xl transition-all duration-300 hover:border-cyan-500/40 hover:shadow-2xl hover:shadow-cyan-500/10 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 group-hover:scale-110 transition-transform">
                  <Compass className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight">NeetCode 150</h2>
                  <p className="text-xs text-slate-400">18 Core FAANG Patterns</p>
                </div>
              </div>
              <span className="px-3 py-1 text-[11px] font-bold rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                Core 150
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Curated pattern recognition practice covering Sliding Window, Monotonic Stack, Backtracking, Graphs, and DP.
            </p>

            {/* Progress Bar */}
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Curriculum Progress</span>
                <span className="text-cyan-300 font-bold">
                  {nc150Progress.solvedCount} / {nc150Progress.totalProblems} ({nc150Progress.percentage}%)
                </span>
              </div>
              <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-white/5">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-500"
                  style={{ width: `${nc150Progress.percentage}%` }}
                />
              </div>
            </div>

            {/* Difficulty breakdown */}
            <div className="flex items-center gap-2 pt-1">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Easy: {nc150Progress.easySolved}/{nc150Progress.easyTotal}
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                Med: {nc150Progress.medSolved}/{nc150Progress.medTotal}
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                Hard: {nc150Progress.hardSolved}/{nc150Progress.hardTotal}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-6 space-y-2 border-t border-white/5 mt-6">
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => onSelectDeck('neetcode150', 'due')}
                className="w-full py-2.5 px-3 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
              >
                <Clock className="w-3.5 h-3.5" />
                Due Today ({nc150Progress.dueCount})
              </button>
              <button
                onClick={() => onSelectDeck('neetcode150', 'solved')}
                className="w-full py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 font-semibold text-xs flex items-center justify-center gap-1.5 transition-all"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                Revise Solved ({nc150Progress.solvedCount})
              </button>
            </div>
            <button
              onClick={() => onOpenStepDrawer('neetcode150')}
              className="w-full py-2 px-3 rounded-xl bg-slate-950/60 hover:bg-slate-950 border border-white/5 hover:border-cyan-500/30 text-slate-300 hover:text-white font-medium text-xs flex items-center justify-center gap-2 transition-all"
            >
              <FolderOpen className="w-3.5 h-3.5 text-cyan-400" />
              <span>Browse All 18 Categories & Choose Pattern...</span>
            </button>
          </div>
        </div>

        {/* 4. NeetCode 250 Deck */}
        <div className="group relative rounded-3xl border border-white/10 bg-slate-900/60 hover:bg-slate-900/80 p-6 backdrop-blur-xl transition-all duration-300 hover:border-rose-500/40 hover:shadow-2xl hover:shadow-rose-500/10 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 group-hover:scale-110 transition-transform">
                  <Flame className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight">NeetCode 250</h2>
                  <p className="text-xs text-slate-400">Deep & Comprehensive Coverage</p>
                </div>
              </div>
              <span className="px-3 py-1 text-[11px] font-bold rounded-full bg-rose-500/10 text-rose-300 border border-rose-500/20">
                Deep 250
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Extended problem set with edge cases, advanced graphs, and 2D DP variations for senior-level interview readiness.
            </p>

            {/* Progress Bar */}
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Curriculum Progress</span>
                <span className="text-rose-300 font-bold">
                  {nc250Progress.solvedCount} / {nc250Progress.totalProblems} ({nc250Progress.percentage}%)
                </span>
              </div>
              <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-white/5">
                <div
                  className="h-full bg-gradient-to-r from-rose-500 to-amber-500 rounded-full transition-all duration-500"
                  style={{ width: `${nc250Progress.percentage}%` }}
                />
              </div>
            </div>

            {/* Difficulty breakdown */}
            <div className="flex items-center gap-2 pt-1">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Easy: {nc250Progress.easySolved}/{nc250Progress.easyTotal}
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                Med: {nc250Progress.medSolved}/{nc250Progress.medTotal}
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                Hard: {nc250Progress.hardSolved}/{nc250Progress.hardTotal}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-6 space-y-2 border-t border-white/5 mt-6">
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => onSelectDeck('neetcode250', 'due')}
                className="w-full py-2.5 px-3 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
              >
                <Clock className="w-3.5 h-3.5" />
                Due Today ({nc250Progress.dueCount})
              </button>
              <button
                onClick={() => onSelectDeck('neetcode250', 'solved')}
                className="w-full py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 font-semibold text-xs flex items-center justify-center gap-1.5 transition-all"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-rose-400" />
                Revise Solved ({nc250Progress.solvedCount})
              </button>
            </div>
            <button
              onClick={() => onOpenStepDrawer('neetcode250')}
              className="w-full py-2 px-3 rounded-xl bg-slate-950/60 hover:bg-slate-950 border border-white/5 hover:border-rose-500/30 text-slate-300 hover:text-white font-medium text-xs flex items-center justify-center gap-2 transition-all"
            >
              <FolderOpen className="w-3.5 h-3.5 text-rose-400" />
              <span>Browse Categories & Choose Pattern...</span>
            </button>
          </div>
        </div>

        {/* 5. GeeksforGeeks DSA Deck */}
        <div className="group relative rounded-3xl border border-white/10 bg-slate-900/60 hover:bg-slate-900/80 p-6 backdrop-blur-xl transition-all duration-300 hover:border-emerald-500/40 hover:shadow-2xl hover:shadow-emerald-500/10 flex flex-col justify-between md:col-span-2">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 group-hover:scale-110 transition-transform">
                  <Compass className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight">GeeksforGeeks DSA Roadmap</h2>
                  <p className="text-xs text-slate-400">Step-by-Step Complete Tutorial & Problem Archive</p>
                </div>
              </div>
              <span className="px-3 py-1 text-[11px] font-bold rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                28 Steps • 555 Items
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">
              Authentic GeeksforGeeks DSA Tutorial covering 28 progressive steps from Fundamentals, Mathematics, Pattern Printing, Recursion, Arrays, Strings, Sorting & Searching, Trees, Graphs, DP to Trie, String Matching, and Range Query.
            </p>

            {/* Progress Bar */}
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Curriculum Progress</span>
                <span className="text-emerald-300 font-bold">
                  {gfgProgress.solvedCount} / {gfgProgress.totalProblems} ({gfgProgress.percentage}%)
                </span>
              </div>
              <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-white/5">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-green-500 rounded-full transition-all duration-500 shadow-[0_0_10px_rgba(16,185,129,0.3)]"
                  style={{ width: `${gfgProgress.percentage}%` }}
                />
              </div>
            </div>

            {/* Difficulty breakdown */}
            <div className="flex items-center gap-2 pt-1">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Easy: {gfgProgress.easySolved}/{gfgProgress.easyTotal}
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                Med: {gfgProgress.medSolved}/{gfgProgress.medTotal}
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                Hard: {gfgProgress.hardSolved}/{gfgProgress.hardTotal}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-6 space-y-2 border-t border-white/5 mt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                onClick={() => onSelectDeck('geeksforgeeks', 'due')}
                className="w-full py-2.5 px-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
              >
                <Clock className="w-3.5 h-3.5" />
                Due Today ({gfgProgress.dueCount})
              </button>
              <button
                onClick={() => onSelectDeck('geeksforgeeks', 'solved')}
                className="w-full py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 font-semibold text-xs flex items-center justify-center gap-1.5 transition-all"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Revise Solved ({gfgProgress.solvedCount})
              </button>
            </div>
            <button
              onClick={() => onOpenStepDrawer('geeksforgeeks')}
              className="w-full py-2 px-3 rounded-xl bg-slate-950/60 hover:bg-slate-950 border border-white/5 hover:border-emerald-500/30 text-slate-300 hover:text-white font-medium text-xs flex items-center justify-center gap-2 transition-all"
            >
              <FolderOpen className="w-3.5 h-3.5 text-emerald-400" />
              <span>Browse All 28 GFG Steps & Categories...</span>
            </button>
          </div>
        </div>
      </div>

      {/* Spaced Repetition Pro-Tip Banner */}
      <div className="p-5 rounded-2xl bg-slate-900/40 border border-white/5 flex items-center justify-between gap-4 text-xs text-slate-400">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
            <TrendingUp className="w-4 h-4" />
          </div>
          <div>
            <span className="text-slate-200 font-semibold">SM-2 Spaced Repetition Active: </span>
            <span>Problems are scheduled automatically at 1d, 6d, and decaying intervals. Grade honestly with 1 (Again), 2 (Hard), 3 (Good), or 4 (Easy) to optimize memory retention.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
