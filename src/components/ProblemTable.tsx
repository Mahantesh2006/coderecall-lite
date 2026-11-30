'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Problem, Difficulty } from '@/lib/types';
import { formatNextReviewRelative } from '@/lib/sm2';
import {
  LayoutGrid,
  Square,
  ArrowLeftRight,
  Code2,
  GitBranch,
  Search,
  Trees,
  Flame,
  CheckCircle2,
  Clock,
  Layers,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Smartphone,
  Table as TableIcon,
  ArrowRight,
  BookOpen,
} from 'lucide-react';

interface ProblemTableProps {
  problems: Problem[];
  onDeleteProblem: (id: string) => void;
  onSelectProblem?: (problem: Problem) => void;
}

const PATTERN_PILLS = [
  { name: 'All Patterns', icon: LayoutGrid, key: 'ALL' },
  { name: 'Sliding Window', icon: Square, key: 'Sliding Window' },
  { name: 'Two Pointers', icon: ArrowLeftRight, key: 'Two Pointers' },
  { name: 'Dynamic Programming', icon: Code2, key: 'Dynamic Programming' },
  { name: 'Graphs', icon: GitBranch, key: 'Graph' },
  { name: 'Binary Search', icon: Search, key: 'Binary Search' },
  { name: 'Trees', icon: Trees, key: 'Tree' },
  { name: 'Heap / Priority Queue', icon: Flame, key: 'Heap' },
];

export const ProblemTable: React.FC<ProblemTableProps> = ({
  problems,
  onDeleteProblem,
  onSelectProblem,
}) => {
  const [selectedPattern, setSelectedPattern] = useState<string>('ALL');
  const [mobileIndex, setMobileIndex] = useState<number>(0);
  const [mobileViewMode, setMobileViewMode] = useState<'card' | 'table'>('card');
  const [slideAnim, setSlideAnim] = useState<string>('');

  // Mobile swipe index and drag state
  const [swipeOffset, setSwipeOffset] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  // Touch gesture refs for buttery smooth swiping
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const touchStartTime = useRef<number>(0);
  const isTracking = useRef(false);
  const gestureDirection = useRef<'horizontal' | 'vertical' | null>(null);

  // Filter problems by pattern pill
  const filteredProblems = useMemo(() => {
    return problems
      .filter((p) => {
        if (selectedPattern === 'ALL') return true;
        const normSelected = selectedPattern.toLowerCase();
        return (
          p.pattern.toLowerCase().includes(normSelected) ||
          (p.topics && p.topics.some((t) => t.toLowerCase().includes(normSelected)))
        );
      })
      .sort((a, b) => {
        const aTime = new Date(a.solvedAt || a.createdAt || a.updatedAt || 0).getTime();
        const bTime = new Date(b.solvedAt || b.createdAt || b.updatedAt || 0).getTime();
        return bTime - aTime;
      });
  }, [problems, selectedPattern]);

  // Reset/clamp mobileIndex safely when pattern changes
  useEffect(() => {
    setMobileIndex(0);
  }, [selectedPattern]);

  const safeMobileIndex = Math.min(
    mobileIndex,
    Math.max(0, filteredProblems.length - 1)
  );

  const handlePrev = () => {
    setMobileIndex((prev) => {
      const safe = Math.min(prev, Math.max(0, filteredProblems.length - 1));
      if (safe > 0) {
        setSlideAnim('animate-slide-right');
        setTimeout(() => setSlideAnim(''), 250);
        return safe - 1;
      }
      return safe;
    });
  };

  const handleNext = () => {
    setMobileIndex((prev) => {
      const safe = Math.min(prev, Math.max(0, filteredProblems.length - 1));
      if (safe < filteredProblems.length - 1) {
        setSlideAnim('animate-slide-left');
        setTimeout(() => setSlideAnim(''), 250);
        return safe + 1;
      }
      return safe;
    });
  };

  // Touch swipe event handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    const target = e.target as HTMLElement | null;
    // Do not initiate swipe if touching buttons, links, inputs, or interactive controls
    if (
      target?.closest('button') ||
      target?.closest('a') ||
      target?.closest('input') ||
      target?.closest('select') ||
      target?.closest('[role="button"]')
    ) {
      isTracking.current = false;
      return;
    }

    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    touchStartTime.current = Date.now();
    isTracking.current = true;
    gestureDirection.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isTracking.current || touchStartX.current === null || touchStartY.current === null) return;

    const currentX = e.touches[0].clientX;
    const currentY = e.touches[0].clientY;
    const diffX = currentX - touchStartX.current;
    const diffY = currentY - touchStartY.current;

    // Detect gesture intention early
    if (gestureDirection.current === null) {
      // Need at least 6px of motion to determine direction
      if (Math.abs(diffX) < 6 && Math.abs(diffY) < 6) return;

      if (Math.abs(diffY) > Math.abs(diffX)) {
        // User is scrolling vertically down/up the page!
        // Release tracking so vertical scrolling is 100% natural and never hindered
        gestureDirection.current = 'vertical';
        isTracking.current = false;
        setIsDragging(false);
        setSwipeOffset(0);
        return;
      } else {
        // User is swiping horizontally! Lock into horizontal swipe
        gestureDirection.current = 'horizontal';
        setIsDragging(true);
      }
    }

    if (gestureDirection.current === 'horizontal') {
      // Apply rubber banding at extremes (first problem swiping right, or last problem swiping left)
      let offset = diffX;
      if ((safeMobileIndex === 0 && diffX > 0) || (safeMobileIndex >= filteredProblems.length - 1 && diffX < 0)) {
        offset = diffX * 0.28;
      } else {
        offset = Math.sign(diffX) * Math.min(140, Math.abs(diffX) * 0.85);
      }
      setSwipeOffset(offset);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!isTracking.current || gestureDirection.current !== 'horizontal' || touchStartX.current === null) {
      isTracking.current = false;
      gestureDirection.current = null;
      setIsDragging(false);
      setSwipeOffset(0);
      return;
    }

    const endX = e.changedTouches[0].clientX;
    const diffX = endX - touchStartX.current;
    const elapsed = Math.max(1, Date.now() - touchStartTime.current);
    const velocity = Math.abs(diffX) / elapsed; // px per ms

    // Threshold: either distance > 45px, or quick flick (> 25px with velocity > 0.3px/ms)
    const isSwipe = Math.abs(diffX) > 45 || (Math.abs(diffX) > 25 && velocity > 0.3);

    if (isSwipe) {
      if (diffX < 0) {
        // Swiped Left -> Go Next
        handleNext();
      } else {
        // Swiped Right -> Go Previous
        handlePrev();
      }
    }

    // Reset tracking state smoothly
    isTracking.current = false;
    gestureDirection.current = null;
    touchStartX.current = null;
    touchStartY.current = null;
    setIsDragging(false);
    setSwipeOffset(0);
  };

  const handleTouchCancel = () => {
    isTracking.current = false;
    gestureDirection.current = null;
    touchStartX.current = null;
    touchStartY.current = null;
    setIsDragging(false);
    setSwipeOffset(0);
  };

  const getDifficultyPill = (diff: Difficulty) => {
    switch (diff) {
      case 'EASY':
        return 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 shadow-[0_0_10px_rgba(16,185,129,0.15)]';
      case 'MEDIUM':
        return 'bg-amber-500/15 text-amber-300 border border-amber-500/30 shadow-[0_0_10px_rgba(245,158,11,0.15)]';
      case 'HARD':
        return 'bg-rose-500/15 text-rose-300 border border-rose-500/30 shadow-[0_0_10px_rgba(244,63,94,0.15)]';
    }
  };

  const getStatusBadge = (prob: Problem) => {
    const score = prob.recallScore || 90;
    const now = new Date();
    const reviewDate = new Date(prob.nextReview);
    const isDue = reviewDate <= now;

    if (isDue) {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
          Due
        </span>
      );
    }
    if (score >= 90) {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
          Mastered
        </span>
      );
    }
    if (score >= 70) {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-teal-500/15 text-teal-300 border border-teal-500/30">
          Good
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
        New
      </span>
    );
  };

  const getReviewUrgency = (nextReview: string): { label: string; isDue: boolean } => {
    const now = new Date();
    const reviewDate = new Date(nextReview);
    const diffMs = reviewDate.getTime() - now.getTime();
    if (diffMs <= 0) {
      return { label: 'Due Now', isDue: true };
    }
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const days = Math.floor(diffHours / 24);
    const hours = diffHours % 24;
    if (days > 0) {
      return { label: `${days}d ${String(hours).padStart(2, '0')}h`, isDue: false };
    }
    return { label: `${hours}h`, isDue: false };
  };

  // Helper to extract clean sub-tags for pattern column
  const getPatternTags = (prob: Problem) => {
    const tags: string[] = [];
    if (prob.pattern) tags.push(prob.pattern);
    if (prob.topics && Array.isArray(prob.topics)) {
      for (const t of prob.topics) {
        if (!tags.some((existing) => existing.toLowerCase() === t.toLowerCase()) && tags.length < 3) {
          tags.push(t);
        }
      }
    }
    return tags.length > 0 ? tags : ['Algorithm'];
  };

  const currentMobileProblem = filteredProblems[safeMobileIndex];

  return (
    <div id="problems" className="rounded-3xl p-4 sm:p-6 shadow-[0_0_35px_rgba(255,255,255,0.06)] border border-white/20 bg-[#020308]/95 backdrop-blur-2xl my-6 relative overflow-hidden">
      
      {/* ── Section Header Toolbar: Title + Revise All + Mobile View Switcher ── */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center">
            <Layers className="w-4 h-4 text-indigo-400" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
              <span>Problem Recall Vault</span>
              <span className="text-[10px] font-mono font-bold text-indigo-300 bg-indigo-500/15 border border-indigo-500/30 px-2 py-0.5 rounded-full">
                {filteredProblems.length}
              </span>
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Mobile View Toggle: Card Swipe vs Table */}
          <div className="flex items-center p-0.5 rounded-xl bg-white/[0.06] border border-white/10 text-xs md:hidden">
            <button
              onClick={() => setMobileViewMode('card')}
              className={`px-2.5 py-1 rounded-lg flex items-center gap-1 text-[11px] font-bold transition-all ${
                mobileViewMode === 'card'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Swipeable Cards"
            >
              <Smartphone className="w-3 h-3" />
              <span>Swipe</span>
            </button>
            <button
              onClick={() => setMobileViewMode('table')}
              className={`px-2.5 py-1 rounded-lg flex items-center gap-1 text-[11px] font-bold transition-all ${
                mobileViewMode === 'table'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Full Table"
            >
              <TableIcon className="w-3 h-3" />
              <span>Table</span>
            </button>
          </div>

          {/* 🌟 Revise All Button in Problem Table Header */}
          <Link
            href="/review?all=true"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-[0_2px_12px_rgba(147,51,234,0.35)] transition-all whitespace-nowrap active:scale-95"
            title="Revise all problems in your recall vault"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
            <span>Revise All</span>
          </Link>
        </div>
      </div>

      {/* ── Pattern Pill Filter Bar ── */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-4 scrollbar-none">
        {PATTERN_PILLS.map((pill) => {
          const isActive = selectedPattern === pill.key;
          const Icon = pill.icon;
          return (
            <button
              key={pill.key}
              onClick={() => setSelectedPattern(pill.key)}
              className={`
                flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap
                transition-all duration-200 shrink-0 touch-manipulation
                ${
                  isActive
                    ? 'bg-white text-black font-extrabold border border-white shadow-[0_0_15px_rgba(255,255,255,0.35)] ring-1 ring-white/50'
                    : 'bg-[#080a14] text-slate-400 hover:text-white hover:bg-white/10 border border-white/10'
                }
              `}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-black' : 'text-slate-400'}`} />
              <span>{pill.name}</span>
            </button>
          );
        })}
      </div>

      {/* ── MOBILE SWIPEABLE PROBLEM CAROUSEL (Default on Mobile) ── */}
      {mobileViewMode === 'card' && (
        <div className="block md:hidden">
          {filteredProblems.length === 0 ? (
            <div className="text-center py-12 text-slate-500 font-mono text-xs">
              No problems found matching active filter.
            </div>
          ) : currentMobileProblem ? (
            <div className="flex flex-col gap-3">
              {/* Top Card Progress & Swipe Instruction */}
              <div className="flex items-center justify-between text-xs px-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-indigo-300 text-xs">
                    Problem {safeMobileIndex + 1} of {filteredProblems.length}
                  </span>
                </div>
                <span className="text-[11px] text-slate-400 flex items-center gap-1 font-medium bg-white/5 px-2 py-0.5 rounded-full border border-white/10">
                  <span>👈 Swipe left/right 👉</span>
                </span>
              </div>

              {/* Mini Step Progress Bar */}
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300 rounded-full"
                  style={{
                    width: `${((safeMobileIndex + 1) / filteredProblems.length) * 100}%`,
                  }}
                />
              </div>

              {/* Swipeable Card Container with Touch Gestures */}
              <div
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onTouchCancel={handleTouchCancel}
                style={{
                  transform: swipeOffset !== 0 ? `translateX(${swipeOffset}px)` : undefined,
                  transition: isDragging ? 'none' : 'transform 0.24s cubic-bezier(0.16, 1, 0.3, 1)',
                  willChange: isDragging ? 'transform' : 'auto',
                  touchAction: 'pan-y',
                }}
                className={`
                  p-4 rounded-2xl bg-gradient-to-b from-[#0e1224] to-[#070913] border border-white/15
                  shadow-[0_10px_30px_rgba(0,0,0,0.5)] select-none touch-pan-y
                  cursor-grab active:cursor-grabbing ${slideAnim}
                `}
              >
                {/* Problem Meta Header */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-xs font-bold text-slate-300 bg-white/10 border border-white/20 px-2 py-0.5 rounded-md">
                      #{currentMobileProblem.leetcodeId}
                    </span>
                    <span
                      className={`inline-block px-2.5 py-0.5 text-[11px] font-bold rounded-md capitalize ${getDifficultyPill(
                        currentMobileProblem.difficulty
                      )}`}
                    >
                      {currentMobileProblem.difficulty.toLowerCase()}
                    </span>
                    {getStatusBadge(currentMobileProblem)}
                  </div>

                  {/* Urgency Status */}
                  <div>
                    {(() => {
                      const urgency = getReviewUrgency(currentMobileProblem.nextReview);
                      return urgency.isDue ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold font-mono text-rose-300 bg-rose-500/15 border border-rose-500/40 px-2 py-0.5 rounded-md animate-pulse">
                          🔴 Due Now
                        </span>
                      ) : (
                        <span className="text-[10px] font-mono text-slate-400 bg-white/5 border border-white/10 px-2 py-0.5 rounded-md">
                          ⏰ {urgency.label}
                        </span>
                      );
                    })()}
                  </div>
                </div>

                {/* Problem Title */}
                <h3
                  onClick={() => onSelectProblem?.(currentMobileProblem)}
                  className="text-base font-bold text-white mb-3 hover:text-indigo-300 transition-colors cursor-pointer leading-snug"
                >
                  {currentMobileProblem.title}
                </h3>

                {/* Patterns & Recall Gauge Row */}
                <div className="flex items-center justify-between gap-2 mb-4 pt-2 border-t border-white/10 flex-wrap">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {getPatternTags(currentMobileProblem).map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 rounded-lg bg-black/60 text-slate-200 border border-white/20 text-[10px] font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Recall Ring */}
                  {(() => {
                    const recallScore = currentMobileProblem.recallScore || 90;
                    const ringColor =
                      recallScore >= 90
                        ? '#10b981'
                        : recallScore >= 75
                        ? '#06b6d4'
                        : recallScore >= 50
                        ? '#f59e0b'
                        : '#8b5cf6';
                    return (
                      <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-2 py-1 rounded-xl">
                        <svg className="w-3.5 h-3.5 -rotate-90 shrink-0" viewBox="0 0 36 36">
                          <circle
                            cx="18"
                            cy="18"
                            r="14"
                            fill="none"
                            stroke="rgba(255,255,255,0.12)"
                            strokeWidth="4"
                          />
                          <circle
                            cx="18"
                            cy="18"
                            r="14"
                            fill="none"
                            stroke={ringColor}
                            strokeWidth="4"
                            strokeLinecap="round"
                            strokeDasharray={`${recallScore} 100`}
                          />
                        </svg>
                        <span className="font-mono font-bold text-slate-200 text-[11px]">
                          {recallScore}% Recall
                        </span>
                      </div>
                    );
                  })()}
                </div>

                {/* Card Actions: Open Details & Revise Now */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    onClick={() => onSelectProblem?.(currentMobileProblem)}
                    className="py-2 px-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-slate-200 text-xs font-bold transition-all flex items-center justify-center gap-1.5 active:scale-95"
                  >
                    <span>Open Details</span>
                    <ArrowRight className="w-3 h-3 text-indigo-400" />
                  </button>
                  <Link
                    href={`/review?id=${currentMobileProblem.id}`}
                    className="py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-md shadow-indigo-600/30 active:scale-95"
                  >
                    <BookOpen className="w-3 h-3" />
                    <span>Revise Problem</span>
                  </Link>
                </div>
              </div>

              {/* ── Swiper Navigation Buttons (Previous & Next) ── */}
              <div className="flex items-center justify-between gap-3 pt-1">
                <button
                  onClick={handlePrev}
                  disabled={safeMobileIndex === 0}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-[#0e1224] hover:bg-[#161c36] border border-white/15 text-slate-200 disabled:opacity-30 disabled:pointer-events-none text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm active:scale-95 touch-manipulation"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <div className="font-mono text-xs text-slate-400 px-2 shrink-0">
                  {safeMobileIndex + 1} / {filteredProblems.length}
                </div>

                <button
                  onClick={handleNext}
                  disabled={safeMobileIndex === filteredProblems.length - 1}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-[#0e1224] hover:bg-[#161c36] border border-white/15 text-slate-200 disabled:opacity-30 disabled:pointer-events-none text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm active:scale-95 touch-manipulation"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : null}
        </div>
      )}

      {/* ── Sleek Glowing Cyber Data Table (Desktop Always / Mobile on Table Mode) ── */}
      <div className={`overflow-x-auto ${mobileViewMode === 'card' ? 'hidden md:block' : 'block'}`}>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-[11px] font-bold text-slate-300 uppercase tracking-wider border-b border-white/20 bg-white/[0.04]">
              <th className="py-3.5 px-3">Problem Name</th>
              <th className="py-3.5 px-3">Difficulty</th>
              <th className="py-3.5 px-3 hidden md:table-cell">Patterns</th>
              <th className="py-3.5 px-3">Next Review</th>
              <th className="py-3.5 px-3 hidden sm:table-cell">Recall Score</th>
              <th className="py-3.5 px-3">Status</th>
            </tr>
          </thead>
          <tbody className="text-xs font-sans divide-y divide-white/[0.08]">
            {filteredProblems.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-12 text-slate-500 font-mono">
                  No problems found matching active filter.
                </td>
              </tr>
            ) : (
              filteredProblems.map((prob) => {
                const urgency = getReviewUrgency(prob.nextReview);
                const recallScore = prob.recallScore || 90;
                const patternTags = getPatternTags(prob);

                // Determine recall ring color
                const ringColor =
                  recallScore >= 90
                    ? '#10b981'
                    : recallScore >= 75
                    ? '#06b6d4'
                    : recallScore >= 50
                    ? '#f59e0b'
                    : '#8b5cf6';

                return (
                  <tr
                    key={prob.id}
                    onClick={() => onSelectProblem?.(prob)}
                    className="hover:bg-white/[0.08] transition-all duration-150 cursor-pointer group touch-manipulation"
                  >
                    {/* Problem Name */}
                    <td className="py-3.5 px-3 font-semibold text-slate-100 group-hover:text-white transition-colors">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] font-bold text-slate-300 bg-white/10 border border-white/20 px-2 py-0.5 rounded-md shrink-0">
                          #{prob.leetcodeId}
                        </span>
                        <span className="truncate max-w-[200px] sm:max-w-xs">{prob.title}</span>
                        {prob.submissionId && (
                          <span className="text-[9px] bg-indigo-500/20 text-indigo-200 border border-indigo-500/40 px-1.5 py-0.5 rounded font-mono hidden lg:inline">
                            Synced
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Difficulty */}
                    <td className="py-3.5 px-3">
                      <span
                        className={`inline-block px-2.5 py-0.5 text-[11px] font-bold rounded-md capitalize ${getDifficultyPill(
                          prob.difficulty
                        )}`}
                      >
                        {prob.difficulty.toLowerCase()}
                      </span>
                    </td>

                    {/* Patterns Tags */}
                    <td className="py-3.5 px-3 hidden md:table-cell">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {patternTags.map((t, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-0.5 rounded-lg bg-black text-slate-200 border border-white/25 text-[10px] font-mono shadow-sm"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </td>

                    {/* Next Review Countdown */}
                    <td className="py-3.5 px-3">
                      {urgency.isDue ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold font-mono text-rose-300 bg-rose-500/15 border border-rose-500/40 px-2.5 py-0.5 rounded-md animate-pulse shadow-[0_0_10px_rgba(244,63,94,0.2)]">
                          🔴 Due Now
                        </span>
                      ) : (
                        <span className="text-[11px] font-mono text-slate-200">
                          {urgency.label}
                        </span>
                      )}
                    </td>

                    {/* Recall Score Ring */}
                    <td className="py-3.5 px-3 hidden sm:table-cell">
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 -rotate-90 shrink-0" viewBox="0 0 36 36">
                          <circle
                            cx="18"
                            cy="18"
                            r="14"
                            fill="none"
                            stroke="rgba(255,255,255,0.12)"
                            strokeWidth="4"
                          />
                          <circle
                            cx="18"
                            cy="18"
                            r="14"
                            fill="none"
                            stroke={ringColor}
                            strokeWidth="4"
                            strokeLinecap="round"
                            strokeDasharray={`${recallScore} 100`}
                          />
                        </svg>
                        <span className="font-mono font-bold text-slate-100 text-xs">
                          {recallScore}%
                        </span>
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="py-3.5 px-3">{getStatusBadge(prob)}</td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};


