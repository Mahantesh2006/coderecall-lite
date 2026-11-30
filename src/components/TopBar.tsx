'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import { Problem, Difficulty } from '@/lib/types';
import {
  BrainCircuit,
  Search,
  Github,
  Play,
  Loader2,
  RefreshCw,
  Magnet,
  Sparkles,
  ArrowDown,
  X,
} from 'lucide-react';

interface TopBarProps {
  userName?: string;
  dueCount?: number;
  streakCount?: number;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
  onStartReview?: () => void;
  onSyncLeetCode?: () => void;
  leetcodeSyncing?: boolean;
  onSyncGitHub?: () => void;
  githubSyncing?: boolean;
  antigravityEnabled?: boolean;
  onToggleAntigravity?: () => void;
  problems?: Problem[];
  onSelectProblem?: (p: Problem) => void;
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return { text: 'Good Morning', emoji: '☀️' };
  if (h < 18) return { text: 'Good Afternoon', emoji: '⚡' };
  return { text: 'Good Evening', emoji: '🌙' };
}

export default function TopBar({
  userName = 'Developer',
  dueCount = 0,
  streakCount = 3,
  searchQuery = '',
  onSearchChange,
  onStartReview,
  onSyncLeetCode,
  leetcodeSyncing = false,
  onSyncGitHub,
  githubSyncing = false,
  antigravityEnabled = true,
  onToggleAntigravity,
  problems = [],
  onSelectProblem,
}: TopBarProps) {
  const { text, emoji } = getGreeting();
  const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);
  const searchContainerRef = React.useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const matchingProblems = React.useMemo(() => {
    if (!searchQuery || !searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase().trim();
    return (problems || []).filter((p) => {
      return (
        p.title.toLowerCase().includes(q) ||
        p.pattern.toLowerCase().includes(q) ||
        String(p.leetcodeId).includes(q) ||
        (p.topics && p.topics.some((t) => t.toLowerCase().includes(q)))
      );
    });
  }, [searchQuery, problems]);

  const getDifficultyBadge = (diff: Difficulty) => {
    switch (diff) {
      case 'EASY': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40';
      case 'MEDIUM': return 'bg-amber-500/20 text-amber-400 border-amber-500/40';
      case 'HARD': return 'bg-rose-500/20 text-rose-400 border-rose-500/40';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/40';
    }
  };

  // Cmd+K / Ctrl+K keyboard shortcut to focus search input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        const input = document.getElementById('dashboard-search') as HTMLInputElement | null;
        if (input) {
          input.focus();
          input.select();
          setIsDropdownOpen(true);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-2.5 border-b border-white/[0.08] bg-[#000000]/95 backdrop-blur-2xl">
      {/* ── Left: Brand + Greeting ── */}
      <div className="flex items-center gap-3 min-w-0">
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          {/* Logo crystal icon */}
          <div className="relative w-7 h-7 shrink-0">
            <div className="absolute inset-0 rounded-lg bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-500 opacity-70 blur-[6px] group-hover:opacity-100 transition-opacity" />
            <div className="relative w-full h-full rounded-lg bg-gradient-to-tr from-cyan-400 via-indigo-500 to-purple-500 p-px">
              <div className="w-full h-full bg-[#0a0d1a] rounded-[7px] flex items-center justify-center">
                <BrainCircuit className="w-3.5 h-3.5 text-cyan-300 group-hover:text-white transition-colors" />
              </div>
            </div>
          </div>
          <span className="hidden sm:inline font-black text-[15px] tracking-tight text-white flex items-center gap-1">
            CodeRecall <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded border border-indigo-500/20">AI</span>
          </span>
        </Link>

        <div className="h-4 w-px bg-slate-800 hidden lg:block" />

        <div className="min-w-0 hidden lg:block">
          <p className="text-xs font-semibold text-slate-200 truncate">
            {text}, <span className="text-white font-bold">{userName}</span> {emoji}
          </p>
          <p className="text-[10px] truncate">
            {dueCount > 0 ? (
              <span className="text-amber-400 font-medium flex items-center gap-1">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                {dueCount} problems due for spaced repetition review
              </span>
            ) : (
              <span className="text-emerald-400 font-medium flex items-center gap-1">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400" />
                All memory nodes synced
              </span>
            )}
          </p>
        </div>
      </div>

      {/* ── Center: Search Capsule ── */}
      <div ref={searchContainerRef} className="relative flex-1 max-w-md mx-auto order-3 lg:order-2 w-full lg:w-auto">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 group-focus-within:text-cyan-400 transition-colors" />
          <input
            id="dashboard-search"
            type="text"
            value={searchQuery}
            onChange={(e) => {
              onSearchChange?.(e.target.value);
              setIsDropdownOpen(true);
            }}
            onFocus={() => setIsDropdownOpen(true)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                setIsDropdownOpen(false);
              } else if (e.key === 'Enter') {
                const el = document.getElementById('problems');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
                setIsDropdownOpen(false);
              }
            }}
            placeholder="Search problems, patterns, tags..."
            className="w-full bg-[#101320]/90 border border-white/[0.08] group-focus-within:border-indigo-500/60 rounded-xl pl-9 pr-14 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/30 transition-all shadow-inner"
          />
          {/* Right badge matching cmd+K style */}
          <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[9px] font-mono font-medium text-slate-400 bg-slate-800/90 border border-white/[0.08] px-1.5 py-0.5 rounded shadow-sm">
            ⌘K
          </span>
        </div>

        {/* ── Live Search Results Dropdown Menu ── */}
        {isDropdownOpen && searchQuery.trim().length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-[#090d1f]/95 backdrop-blur-2xl border border-white/15 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.9)] z-50 overflow-hidden flex flex-col p-2 animate-modal-in max-h-[75vh]">
            {/* Header */}
            <div className="flex items-center justify-between px-3 py-2 border-b border-white/10 text-[11px] font-semibold text-slate-400">
              <span className="text-indigo-300 font-bold">
                {matchingProblems.length} {matchingProblems.length === 1 ? 'match' : 'matches'} found
              </span>
              <button
                onClick={() => {
                  onSearchChange?.('');
                  setIsDropdownOpen(false);
                }}
                className="text-slate-400 hover:text-white transition-colors flex items-center gap-1 text-[10px]"
              >
                <X className="w-3 h-3" />
                <span>Clear</span>
              </button>
            </div>

            {/* Results list */}
            <div className="overflow-y-auto max-h-[50vh] p-1 space-y-1 my-1">
              {matchingProblems.length === 0 ? (
                <div className="text-center py-6 text-xs text-slate-400">
                  No problems matching &quot;{searchQuery}&quot;
                </div>
              ) : (
                matchingProblems.slice(0, 8).map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      onSelectProblem?.(p);
                      setIsDropdownOpen(false);
                    }}
                    className="w-full text-left p-2.5 rounded-xl bg-slate-900/60 hover:bg-indigo-600/20 border border-white/5 hover:border-indigo-500/40 transition-all flex items-center justify-between gap-3 group active:scale-[0.98]"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                        <span className="font-mono text-[10px] font-bold text-slate-400 bg-white/5 px-1.5 py-0.5 rounded">
                          #{p.leetcodeId}
                        </span>
                        <span className={`px-1.5 py-0.5 text-[9px] font-bold rounded border ${getDifficultyBadge(p.difficulty)}`}>
                          {p.difficulty}
                        </span>
                        <span className="text-[9px] text-indigo-300 bg-indigo-500/10 px-1.5 py-0.5 rounded truncate max-w-[120px]">
                          {p.pattern}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-100 truncate group-hover:text-white transition-colors">
                        {p.title}
                      </h4>
                    </div>
                    <span className="text-[10px] font-bold text-indigo-400 group-hover:text-indigo-300 flex items-center gap-1 shrink-0 bg-indigo-500/10 px-2 py-1 rounded-lg border border-indigo-500/20">
                      <Sparkles className="w-3 h-3 text-indigo-300" />
                      <span>Open →</span>
                    </span>
                  </button>
                ))
              )}
            </div>

            {/* Footer action: Jump down to table */}
            <div className="pt-1 border-t border-white/10">
              <button
                onClick={() => {
                  const el = document.getElementById('problems');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                  setIsDropdownOpen(false);
                }}
                className="w-full py-2 px-3 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/40 border border-indigo-500/30 text-indigo-300 hover:text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5"
              >
                <span>View all {matchingProblems.length} results in table</span>
                <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ── Right: Action Buttons ── */}
      <div className="flex items-center gap-2 order-2 lg:order-3 shrink-0 ml-auto lg:ml-0">

        {/* Daily Streak Pill */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-orange-500/10 border border-orange-500/35 text-orange-300 text-[11px] font-bold shadow-[0_0_10px_rgba(249,115,22,0.2)]">
          <span className="text-xs select-none">🔥</span>
          <span className="font-mono">{streakCount}d Streak</span>
        </div>

        {/* Due Pill (Mobile & Compact) */}
        {dueCount > 0 && (
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
            <span>{dueCount} Due</span>
          </div>
        )}

        {/* 🌌 Zero-G Anti-Gravity Layer Toggle */}
        <button
          onClick={onToggleAntigravity}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[11px] font-semibold transition-all shadow-sm group active:scale-95 ${
            antigravityEnabled
              ? 'bg-cyan-950/40 hover:bg-cyan-900/50 border-cyan-500/50 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.25)]'
              : 'bg-[#101320] hover:bg-[#161a2e] border-white/[0.08] text-slate-400'
          }`}
          title={antigravityEnabled ? 'Zero-G Kinetic Particle Layer Active (Click to disable)' : 'Enable Zero-G Kinetic Particle Layer'}
        >
          <Magnet
            className={`w-3.5 h-3.5 transition-transform group-hover:rotate-12 ${
              antigravityEnabled ? 'text-cyan-400 animate-pulse' : 'text-slate-500'
            }`}
          />
          <span className="hidden sm:inline font-mono">
            {antigravityEnabled ? 'Zero-G' : 'Zero-G Off'}
          </span>
          {antigravityEnabled && (
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(6,182,212,0.9)]" />
          )}
        </button>

        {/* 🟢 Single LeetCode Sync Button */}
        <button
          onClick={onSyncLeetCode}
          disabled={leetcodeSyncing}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#101320] hover:bg-[#161a2e] border border-white/[0.08] hover:border-emerald-500/40 text-slate-200 text-[11px] font-semibold transition-all disabled:opacity-50 shadow-sm group active:scale-95"
          title="Sync accepted submissions from LeetCode account"
        >
          {leetcodeSyncing ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-400" />
          ) : (
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.9)] animate-pulse" />
          )}
          <span className="hidden sm:inline text-slate-300 group-hover:text-white">
            {leetcodeSyncing ? 'Syncing LeetCode…' : 'Sync LeetCode'}
          </span>
          <RefreshCw className={`w-3 h-3 text-emerald-400 sm:hidden ${leetcodeSyncing ? 'animate-spin' : ''}`} />
        </button>

        {/* GitHub */}
        <button
          onClick={onSyncGitHub}
          disabled={githubSyncing}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#101320] hover:bg-[#161a2e] border border-white/[0.08] hover:border-slate-500 text-slate-200 text-[11px] font-semibold transition-all disabled:opacity-50 shadow-sm active:scale-95"
          title="Push solutions to GitHub"
        >
          {githubSyncing ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-400" />
          ) : (
            <Github className="w-3.5 h-3.5 text-slate-300" />
          )}
          <span className="hidden sm:inline text-slate-300">
            {githubSyncing ? 'Pushing…' : 'GitHub'}
          </span>
        </button>

        {/* 🌟 Revise All Button */}
        <Link
          href="/review?all=true"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-500/15 hover:bg-purple-500/25 border border-purple-500/35 hover:border-purple-500/60 text-purple-300 hover:text-white font-bold text-[11px] shadow-sm transition-all whitespace-nowrap active:scale-95"
          title="Revise all problems in your recall vault"
        >
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span>Revise All</span>
        </Link>

        {/* ▶ Start Recall */}
        <div className="relative inline-flex group">
          {dueCount > 0 && (
            <span className="absolute -inset-0.5 rounded-xl bg-indigo-500/30 blur-sm animate-pulse group-hover:bg-indigo-500/50 transition-all" />
          )}
          <button
            onClick={onStartReview}
            className="relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-[11px] shadow-[0_4px_16px_rgba(99,102,241,0.45)] hover:shadow-[0_4px_24px_rgba(99,102,241,0.7)] hover:scale-[1.02] active:scale-95 transition-all whitespace-nowrap"
          >
            <Play className="w-3 h-3 fill-white" />
            <span>Start Review {dueCount > 0 ? `(${dueCount})` : ''}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
