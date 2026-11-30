'use client';

export const dynamic = 'force-dynamic';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Compass,
  CheckCircle2,
  Circle,
  ExternalLink,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Search,
  Zap,
  Sparkles,
  Layers,
  ArrowLeft,
  ArrowRight,
  Clock,
  Flame,
  Code2,
  LayoutGrid,
  List,
  Columns2,
  Check,
  Bot,
} from 'lucide-react';

import {
  ALL_SHEETS,
  NEETCODE_150,
  STRIVER_A2Z,
  NEETCODE_250,
  RoadmapSheet,
  SheetProblem,
  SheetTopic,
  SheetSubcategory,
  calculateSheetProgress,
  findUserSolvedMatch,
  createFallbackProblem,
} from '@/lib/sheetsData';
import { Problem } from '@/lib/types';
import { problemStore } from '@/lib/store';
import { formatNextReviewRelative } from '@/lib/sm2';
import { RoadmapProblemModal } from '@/components/RoadmapProblemModal';

function getDifficultyPill(diff: string) {
  const d = String(diff).toUpperCase();
  if (d === 'EASY') return 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30';
  if (d === 'MEDIUM') return 'bg-amber-500/15 text-amber-300 border border-amber-500/30';
  if (d === 'HARD') return 'bg-rose-500/15 text-rose-300 border border-rose-500/30';
  return 'bg-slate-500/15 text-slate-300 border border-slate-500/30';
}

function RoadmapsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialSheetId = searchParams.get('sheet') || 'striverA2Z';

  const [selectedSheetId, setSelectedSheetId] = useState<string>(initialSheetId);
  const [userProblems, setUserProblems] = useState<Problem[]>(() => problemStore.getProblems());
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<'ALL' | 'EASY' | 'MEDIUM' | 'HARD'>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'SOLVED' | 'UNSOLVED' | 'DUE'>('ALL');
  const [viewMode, setViewMode] = useState<'grid' | 'split' | 'list'>('split');
  const [selectedTopicTitle, setSelectedTopicTitle] = useState<string>('');
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>({});
  const [expandedSubcategories, setExpandedSubcategories] = useState<Record<string, boolean>>({});
  const [selectedSheetProblem, setSelectedSheetProblem] = useState<SheetProblem | null>(null);
  const [modalInitialView, setModalInitialView] = useState<'editorial' | 'chat'>('editorial');
  const [mobileDetailOpen, setMobileDetailOpen] = useState<boolean>(false);

  // Reset mobile detail view when switching sheets or viewMode
  useEffect(() => {
    setMobileDetailOpen(false);
  }, [selectedSheetId, viewMode]);

  // Keep selectedSheetId synced with URL search params
  useEffect(() => {
    const sheetParam = searchParams.get('sheet');
    if (sheetParam && ALL_SHEETS.some((s) => s.id === sheetParam)) {
      setSelectedSheetId(sheetParam);
    }
  }, [searchParams]);

  // Load latest problems from API or store
  useEffect(() => {
    const refresh = () => setUserProblems(problemStore.getProblems());
    refresh();

    fetch('/api/problems')
      .then((res) => res.json())
      .then((json) => {
        if (json.success && Array.isArray(json.data)) {
          if (json.data.length > 0) {
            problemStore.recordSubmissions(json.data);
          }
          setUserProblems(json.data);
        }
      })
      .catch(() => {});

    return problemStore.subscribe(refresh);
  }, []);

  const currentSheet = useMemo(() => {
    return ALL_SHEETS.find((s) => s.id === selectedSheetId) || STRIVER_A2Z;
  }, [selectedSheetId]);

  // Steps and subcategories start collapsed by default when sheet changes
  useEffect(() => {
    setExpandedTopics({});
    setExpandedSubcategories({});
  }, [currentSheet]);

  const progress = useMemo(() => {
    return calculateSheetProgress(currentSheet, userProblems);
  }, [currentSheet, userProblems]);

  const toggleTopic = (title: string) => {
    setExpandedTopics((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const expandAll = () => {
    const updated: Record<string, boolean> = {};
    const updatedSubs: Record<string, boolean> = {};
    currentSheet.topics.forEach((t) => {
      updated[t.title] = true;
      if (t.subcategories) {
        t.subcategories.forEach((sub) => {
          updatedSubs[`${t.title}::${sub.title}`] = true;
        });
      }
    });
    setExpandedTopics(updated);
    setExpandedSubcategories(updatedSubs);
  };

  const collapseAll = () => {
    setExpandedTopics({});
    setExpandedSubcategories({});
  };

  const toggleSubcategory = (subKey: string) => {
    setExpandedSubcategories((prev) => ({
      ...prev,
      [subKey]: !prev[subKey],
    }));
  };

  const isSubcategoryExpanded = (subKey: string) => {
    // Default to false so problems/subcategories remain collapsed when user clicks on a step
    return Boolean(expandedSubcategories[subKey]);
  };

  const expandAllSubcategoriesForTopic = (topic: SheetTopic) => {
    if (!topic.subcategories) return;
    setExpandedSubcategories((prev) => {
      const next = { ...prev };
      topic.subcategories!.forEach((sub) => {
        next[`${topic.title}::${sub.title}`] = true;
      });
      return next;
    });
  };

  const collapseAllSubcategoriesForTopic = (topic: SheetTopic) => {
    if (!topic.subcategories) return;
    setExpandedSubcategories((prev) => {
      const next = { ...prev };
      topic.subcategories!.forEach((sub) => {
        next[`${topic.title}::${sub.title}`] = false;
      });
      return next;
    });
  };

  // Filter problems within topics based on search and filters
  const filteredTopics = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const now = Date.now();

    const isMatch = (prob: SheetProblem) => {
      // 1. Search Query
      if (q) {
        const matchesId = String(prob.leetcodeId).includes(q);
        const matchesTitle = prob.title.toLowerCase().includes(q);
        const matchesPattern = prob.pattern.toLowerCase().includes(q);
        const matchesSub = prob.subcategory?.toLowerCase().includes(q);
        if (!matchesId && !matchesTitle && !matchesPattern && !matchesSub) return false;
      }

      // 2. Difficulty Filter
      if (difficultyFilter !== 'ALL' && prob.difficulty !== difficultyFilter) {
        return false;
      }

      // 3. Status Filter
      const solvedMatch = findUserSolvedMatch(prob, userProblems);
      const isSolved = Boolean(solvedMatch);
      const isDue = isSolved && solvedMatch?.nextReview ? new Date(solvedMatch.nextReview).getTime() <= now : false;

      if (statusFilter === 'SOLVED' && !isSolved) return false;
      if (statusFilter === 'UNSOLVED' && isSolved) return false;
      if (statusFilter === 'DUE' && !isDue) return false;

      return true;
    };

    return currentSheet.topics
      .map((topic) => {
        let filteredSubcategories: (SheetSubcategory & { originalCount: number })[] | undefined = undefined;
        let filteredProblems: SheetProblem[] = [];

        if (topic.subcategories && topic.subcategories.length > 0) {
          filteredSubcategories = topic.subcategories.map((sub) => {
            const matchedProbs = sub.problems.filter(isMatch);
            return {
              ...sub,
              problems: matchedProbs,
              originalCount: sub.problems.length,
            };
          });
          filteredProblems = filteredSubcategories.flatMap((s) => s.problems);
        } else {
          filteredProblems = topic.problems.filter(isMatch);
        }

        return {
          ...topic,
          subcategories: filteredSubcategories,
          problems: filteredProblems,
          originalCount: topic.problems.length,
        };
      })
      .filter((t) => t.problems.length > 0 || !q);
  }, [currentSheet, userProblems, searchQuery, difficultyFilter, statusFilter]);

  // Keep selectedTopicTitle valid
  useEffect(() => {
    if (filteredTopics.length > 0 && (!selectedTopicTitle || !filteredTopics.some((t) => t.title === selectedTopicTitle))) {
      setSelectedTopicTitle(filteredTopics[0].title);
    }
  }, [filteredTopics, selectedTopicTitle]);

  const activeTopic = useMemo(() => {
    return filteredTopics.find((t) => t.title === selectedTopicTitle) || filteredTopics[0] || null;
  }, [filteredTopics, selectedTopicTitle]);

  const activeTopicProg = useMemo(() => {
    if (!activeTopic) return null;
    return progress.topicProgress.find((tp) => tp.title === activeTopic.title);
  }, [activeTopic, progress]);

  const handleOpenDrawer = (prob: SheetProblem, view: 'editorial' | 'chat' = 'editorial') => {
    setModalInitialView(view);
    setSelectedSheetProblem(prob);
  };

  /**
   * Renders the unified problem table for any list of problems
   */
  const renderProblemTable = (problems: SheetProblem[]) => {
    if (problems.length === 0) {
      return (
        <div className="p-5 text-center text-xs text-slate-500 font-mono">
          No problems match the current filter criteria.
        </div>
      );
    }

    return (
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="sticky top-0 z-10 bg-[#080812] border-b border-white/[0.08] shadow-sm">
            <tr className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              <th className="py-2.5 px-3 w-10 text-center">Status</th>
              <th className="py-2.5 px-3">Problem Name</th>
              <th className="py-2.5 px-3">Difficulty</th>
              <th className="py-2.5 px-3 hidden sm:table-cell">Pattern</th>
              <th className="py-2.5 px-3 hidden md:table-cell">Review Schedule</th>
              <th className="py-2.5 px-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="text-xs font-sans divide-y divide-white/[0.04]">
            {problems.map((prob) => {
              const userSolved = findUserSolvedMatch(prob, userProblems);
              const isSolved = Boolean(userSolved);
              const isDue =
                isSolved && userSolved?.nextReview
                  ? new Date(userSolved.nextReview).getTime() <= Date.now()
                  : false;

              return (
                <tr
                  key={prob.leetcodeId}
                  onClick={() => handleOpenDrawer(prob)}
                  className="hover:bg-white/[0.04] transition-all duration-150 cursor-pointer group touch-manipulation"
                >
                  {/* Status */}
                  <td className="py-2.5 px-3 text-center">
                    {isSolved ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 mx-auto" />
                    ) : (
                      <Circle className="w-4 h-4 text-slate-600 group-hover:text-slate-400 mx-auto transition-colors" />
                    )}
                  </td>

                  {/* Problem Name & Badges */}
                  <td className="py-2.5 px-3 font-semibold text-slate-100 group-hover:text-violet-300 transition-colors">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-bold text-slate-300 bg-white/10 border border-white/20 px-1.5 py-0.5 rounded shrink-0">
                        #{prob.leetcodeId}
                      </span>
                      <span className="truncate max-w-[170px] sm:max-w-xs md:max-w-sm">{prob.title}</span>

                      {/* Direct External Links: Article & LeetCode */}
                      <div className="flex items-center gap-1 shrink-0 ml-1 opacity-75 group-hover:opacity-100 transition-opacity">
                        {prob.articleUrl && (
                          <a
                            href={prob.articleUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            title={prob.articleUrl.includes('geeksforgeeks.org') ? 'GeeksforGeeks Tutorial Article' : 'Editorial Article'}
                            className="text-cyan-400 hover:text-cyan-300 p-0.5 rounded hover:bg-cyan-500/15 transition-colors"
                          >
                            <BookOpen className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {prob.url && (
                          <a
                            href={prob.url}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            title={prob.url.includes('leetcode.com') ? 'LeetCode Problem Link' : prob.url.includes('geeksforgeeks.org') ? 'GeeksforGeeks Article' : 'Problem Link'}
                            className="text-amber-400 hover:text-amber-300 p-0.5 rounded hover:bg-amber-500/15 transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* Difficulty */}
                  <td className="py-2.5 px-3">
                    <span
                      className={`inline-block px-2 py-0.5 text-[10px] font-bold rounded capitalize ${getDifficultyPill(
                        prob.difficulty
                      )}`}
                    >
                      {prob.difficulty.toLowerCase()}
                    </span>
                  </td>

                  {/* Pattern */}
                  <td className="py-2.5 px-3 hidden sm:table-cell">
                    <span className="px-2 py-0.5 rounded bg-black/60 text-slate-300 border border-white/15 text-[10px] font-mono">
                      {prob.pattern}
                    </span>
                  </td>

                  {/* Schedule */}
                  <td className="py-2.5 px-3 hidden md:table-cell">
                    {isDue ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold font-mono text-rose-300 bg-rose-500/15 border border-rose-500/40 px-2 py-0.5 rounded animate-pulse">
                        🔴 Due Now
                      </span>
                    ) : isSolved && userSolved?.nextReview ? (
                      <span className="text-[10px] font-mono text-slate-300 flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5 text-slate-400" />
                        {formatNextReviewRelative(userSolved.nextReview)}
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono text-slate-600">Not Started</span>
                    )}
                  </td>

                  {/* Action */}
                  <td className="py-2.5 px-3 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenDrawer(prob, 'chat');
                        }}
                        title={`Ask AI Doubt Mentor for #${prob.leetcodeId} ${prob.title}`}
                        className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg bg-gradient-to-r from-purple-600/25 to-indigo-600/25 hover:from-purple-600/40 hover:to-indigo-600/40 text-purple-300 hover:text-white border border-purple-500/35 text-[11px] font-bold transition-all cursor-pointer active:scale-95 shadow-sm"
                      >
                        <Bot className="w-3 h-3 text-cyan-300" />
                        <span className="hidden xs:inline">Ask AI</span>
                      </button>

                      {isSolved ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-[11px] font-semibold group-hover:bg-emerald-500/25 transition-all">
                          <Code2 className="w-3 h-3 text-emerald-400" />
                          <span>Notes</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-violet-600/20 text-violet-300 border border-violet-500/30 text-[11px] font-semibold group-hover:bg-violet-600/30 transition-all">
                          <Code2 className="w-3 h-3 text-violet-400" />
                          <span>Guide</span>
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#000000] text-slate-100 p-3 sm:p-4 md:p-8 pb-28 lg:pb-8 space-y-6 sm:space-y-7">
      {/* ── Header: Dashboard Style ── */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-violet-500/15 border border-violet-500/30 flex items-center justify-center text-violet-400 shadow-[0_0_15px_rgba(124,58,237,0.25)]">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white flex items-center gap-2">
                DSA Revision Roadmaps
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-violet-500/15 text-violet-300 border border-violet-500/30 font-semibold">
                  Spaced Repetition
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                Curated interview preparation sheets structured identically to official curriculums. Track your coverage and launch targeted SM-2 revision sessions.
              </p>
            </div>
          </div>
        </div>

        {/* Global Quick Action */}
        <div className="flex items-center gap-3">
          <Link
            href={`/review?section=${currentSheet.id}&scope=solved`}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-500 hover:from-violet-500 hover:via-indigo-400 hover:to-cyan-400 text-white font-bold text-sm shadow-[0_0_24px_rgba(99,102,241,0.35)] border border-white/20 transition-all active:scale-95"
          >
            <Sparkles className="w-4 h-4 text-cyan-200" />
            Revise {currentSheet.badge} ({progress.solvedCount} Solved)
          </Link>
        </div>
      </div>

      {/* ── Sheet Switcher Tabs ── */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-[#080810]/80 border border-white/[0.08] w-fit backdrop-blur-xl">
        {ALL_SHEETS.map((sheet) => {
          const isSelected = sheet.id === selectedSheetId;
          const sheetProg = calculateSheetProgress(sheet, userProblems);
          return (
            <button
              key={sheet.id}
              onClick={() => {
                setSelectedSheetId(sheet.id);
                router.push(`/roadmaps?sheet=${sheet.id}`);
              }}
              className={`flex items-center gap-2.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                isSelected
                  ? 'bg-gradient-to-r from-violet-500/25 via-indigo-500/25 to-cyan-500/20 text-white shadow-[0_0_15px_rgba(99,102,241,0.25)] border border-indigo-400/40 backdrop-blur-md'
                  : 'text-slate-400 hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              <Layers className={`w-4 h-4 ${isSelected ? 'text-cyan-300' : 'text-slate-400'}`} />
              <span>{sheet.title}</span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full font-mono font-bold ${
                  isSelected
                    ? 'bg-indigo-500/30 text-cyan-200 border border-indigo-400/30'
                    : 'bg-white/10 text-slate-400'
                }`}
              >
                {sheetProg.percentage}%
              </span>
            </button>
          );
        })}
      </div>

      {/* ── Progress Hero Dashboard: Deep Obsidian & Violet/Indigo Glow ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Main Completion Card */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-[#080810] border border-white/[0.08] shadow-xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(124,58,237,0.18),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(6,182,212,0.10),transparent_55%)] pointer-events-none" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />

          <div className="relative z-10 flex flex-col justify-between h-full space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-violet-400">
                  {currentSheet.badge} Progress
                </span>
                <span className="text-3xl font-black font-mono text-white">{progress.percentage}%</span>
              </div>
              <h2 className="text-xl font-bold text-white mb-1 tracking-tight">{currentSheet.title}</h2>
              <p className="text-xs text-slate-400">{currentSheet.description}</p>
            </div>

            <div>
              {/* TakeUForward Striver Coral/Orange Gradient Progress Bar */}
              <div className="w-full h-3 bg-white/[0.08] rounded-full overflow-hidden mb-3">
                <div
                  className="h-full bg-gradient-to-r from-orange-500 via-amber-400 to-cyan-400 rounded-full transition-all duration-700 shadow-[0_0_12px_rgba(249,115,22,0.4)]"
                  style={{ width: `${Math.max(progress.percentage, 3)}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>
                  <strong className="text-white font-semibold">{progress.solvedCount}</strong> of{' '}
                  {progress.totalProblems} Problems Completed
                </span>
                {progress.dueCount > 0 && (
                  <span className="text-amber-400 font-semibold flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {progress.dueCount} Due for Spaced Review
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Difficulty Breakdown Card */}
        <div className="p-6 rounded-2xl bg-[#080810] border border-white/[0.08] shadow-xl flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3 block">
              Difficulty Mastery
            </span>
            <div className="space-y-3">
              {/* Easy */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-emerald-400 font-semibold">Easy</span>
                  <span className="text-slate-400 font-mono">
                    {progress.easySolved} / {progress.easyTotal}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full transition-all"
                    style={{
                      width: `${progress.easyTotal ? (progress.easySolved / progress.easyTotal) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>

              {/* Medium */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-amber-400 font-semibold">Medium</span>
                  <span className="text-slate-400 font-mono">
                    {progress.medSolved} / {progress.medTotal}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-500 rounded-full transition-all"
                    style={{
                      width: `${progress.medTotal ? (progress.medSolved / progress.medTotal) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>

              {/* Hard */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-rose-400 font-semibold">Hard</span>
                  <span className="text-slate-400 font-mono">
                    {progress.hardSolved} / {progress.hardTotal}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-rose-500 rounded-full transition-all"
                    style={{
                      width: `${progress.hardTotal ? (progress.hardSolved / progress.hardTotal) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-slate-400">
            <span>Solved Ratio</span>
            <span className="font-mono text-white font-bold">
              {progress.totalProblems > 0
                ? `${Math.round((progress.solvedCount / progress.totalProblems) * 100)}%`
                : '0%'}
            </span>
          </div>
        </div>

        {/* Due Revision Launcher */}
        <div className="p-6 rounded-2xl bg-[#080810] border border-white/[0.08] shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Spaced Repetition
              </span>
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            </div>

            <div className="space-y-1">
              <div className="text-3xl font-black font-mono text-amber-400 flex items-center gap-2">
                <Flame className="w-6 h-6 text-amber-500 fill-amber-500/30" />
                {progress.dueCount}
              </div>
              <p className="text-xs text-slate-300 font-medium">Problems due for memory retention</p>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                SuperMemo-2 calculates optimal review intervals so algorithms stay active in memory.
              </p>
            </div>
          </div>

          <Link
            href={`/review?section=${currentSheet.id}&scope=due`}
            className="w-full mt-4 py-2 px-3 rounded-xl bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-amber-500/10 hover:from-amber-500/30 hover:to-orange-500/25 text-amber-300 hover:text-amber-200 border border-amber-500/30 font-bold text-xs flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(245,158,11,0.15)] transition-all active:scale-95"
          >
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            Launch SM-2 Recall Session
            <ArrowRight className="w-3 h-3 ml-auto" />
          </Link>
        </div>
      </div>

      {/* ── Filters & View Controls ── */}
      <div className="space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search problems by name, number (#), pattern, or subcategory..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#080810] border border-white/[0.08] focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50 text-white placeholder-slate-500 text-sm outline-none transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
            >
              Clear
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 flex-wrap justify-between">
          <div className="flex items-center gap-2 flex-wrap">
            {/* Difficulty Filter */}
            <div className="flex items-center gap-0.5 bg-black/40 border border-white/[0.08] rounded-xl p-1 overflow-x-auto no-scrollbar">
              {(['ALL', 'EASY', 'MEDIUM', 'HARD'] as const).map((diff) => {
                const isActive = difficultyFilter === diff;
                let activeStyle = 'bg-white/[0.12] text-white border border-white/20 shadow-sm';
                if (diff === 'EASY') activeStyle = 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-[0_0_12px_rgba(16,185,129,0.2)]';
                if (diff === 'MEDIUM') activeStyle = 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-[0_0_12px_rgba(245,158,11,0.2)]';
                if (diff === 'HARD') activeStyle = 'bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-[0_0_12px_rgba(244,63,94,0.2)]';

                return (
                  <button
                    key={diff}
                    onClick={() => setDifficultyFilter(diff)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                      isActive ? activeStyle : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {diff === 'ALL' ? 'All' : diff.charAt(0) + diff.slice(1).toLowerCase()}
                  </button>
                );
              })}
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-0.5 bg-black/40 border border-white/[0.08] rounded-xl p-1 overflow-x-auto no-scrollbar">
              {(['ALL', 'SOLVED', 'UNSOLVED', 'DUE'] as const).map((st) => {
                const isActive = statusFilter === st;
                let activeStyle = 'bg-white/[0.12] text-white border border-white/20 shadow-sm';
                if (st === 'SOLVED') activeStyle = 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-[0_0_12px_rgba(16,185,129,0.2)]';
                if (st === 'DUE') activeStyle = 'bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-[0_0_12px_rgba(244,63,94,0.2)]';
                if (st === 'UNSOLVED') activeStyle = 'bg-slate-500/25 text-slate-200 border border-slate-500/40';

                return (
                  <button
                    key={st}
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                      isActive ? activeStyle : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {st === 'ALL' ? 'All' : st === 'SOLVED' ? 'Solved' : st === 'UNSOLVED' ? 'Unsolved' : 'Due'}
                  </button>
                );
              })}
            </div>
          </div>

          {/* View Mode Switcher + Expand/Collapse */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* View Mode Toggle */}
            <div className="flex items-center gap-0.5 bg-black/40 border border-white/[0.08] rounded-xl p-1">
              <button
                onClick={() => setViewMode('split')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  viewMode === 'split'
                    ? 'bg-gradient-to-r from-violet-600/30 to-indigo-600/30 text-white shadow-[0_0_12px_rgba(124,58,237,0.25)] border border-violet-400/40'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Split Boxes &amp; Problem Table"
              >
                <Columns2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Split View</span>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  viewMode === 'list'
                    ? 'bg-gradient-to-r from-violet-600/30 to-indigo-600/30 text-white shadow-[0_0_12px_rgba(124,58,237,0.25)] border border-violet-400/40'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Striver A2Z Hierarchy Accordion"
              >
                <List className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Hierarchy</span>
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  viewMode === 'grid'
                    ? 'bg-gradient-to-r from-violet-600/30 to-indigo-600/30 text-white shadow-[0_0_12px_rgba(124,58,237,0.25)] border border-violet-400/40'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Boxes Grid View"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Boxes</span>
              </button>
            </div>

            {viewMode === 'list' && (
              <div className="flex items-center gap-1">
                <button
                  onClick={expandAll}
                  className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-slate-300 text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  Expand All
                </button>
                <button
                  onClick={collapseAll}
                  className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-slate-300 text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  Collapse All
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── VIEW 1: SPLIT BOX VIEW (Left: Step Boxes Grid | Right: Step Subcategories & Problems) ── */}
      {viewMode === 'split' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Half: Steps in Boxes Grid */}
          <div className={`lg:col-span-5 space-y-3 ${mobileDetailOpen ? 'hidden lg:block' : 'block'}`}>
            <div className="flex items-center justify-between px-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Roadmap Steps ({filteredTopics.length})
              </span>
              <span className="text-[10px] text-slate-500 font-mono">Select step to view</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[760px] overflow-y-auto pr-1.5 custom-scrollbar">
              {filteredTopics.map((topic) => {
                const isSelected = topic.title === (activeTopic?.title || '');
                const topicProg = progress.topicProgress.find((tp) => tp.title === topic.title);
                const solvedCount = topicProg?.solved || 0;
                const totalCount = topic.originalCount;
                const percentage = topicProg?.percentage || 0;
                const dueCount = topicProg?.dueCount || 0;

                return (
                  <button
                    key={topic.title}
                    type="button"
                    onClick={() => {
                      setSelectedTopicTitle(topic.title);
                      setMobileDetailOpen(true);
                      collapseAllSubcategoriesForTopic(topic);
                    }}
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden group flex flex-col justify-between ${
                      isSelected
                        ? 'bg-[#0f1430] border-violet-500/80 shadow-[0_0_20px_rgba(124,58,237,0.3)] ring-1 ring-violet-400/50'
                        : 'bg-[#080810] border-white/[0.08] hover:border-violet-500/40 hover:bg-white/[0.02]'
                    }`}
                  >
                    {/* Step pill + Progress % */}
                    <div className="flex items-center justify-between gap-2 mb-2">
                      {topic.step && (
                        <span
                          className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded ${
                            isSelected
                              ? 'bg-violet-500/30 text-cyan-200 border border-violet-400/40'
                              : 'bg-white/5 text-slate-400 border border-white/10'
                          }`}
                        >
                          {topic.step}
                        </span>
                      )}
                      <span className={`text-[11px] font-mono font-bold ${isSelected ? 'text-cyan-300' : 'text-slate-400'}`}>
                        {percentage}%
                      </span>
                    </div>

                    {/* Step Title */}
                    <h4 className={`text-xs sm:text-sm font-bold leading-snug line-clamp-2 mb-3 ${isSelected ? 'text-white' : 'text-slate-200 group-hover:text-white'}`}>
                      {topic.title}
                    </h4>

                    {/* Progress bar + counts */}
                    <div className="space-y-1.5 mt-auto">
                      <div className="w-full h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            percentage === 100
                              ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]'
                              : percentage > 0
                              ? 'bg-gradient-to-r from-orange-500 via-amber-400 to-cyan-400 shadow-[0_0_8px_rgba(249,115,22,0.4)]'
                              : 'bg-transparent'
                          }`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>

                      <div className="flex items-center justify-between text-[10px]">
                        <span className="text-slate-400 font-mono">
                          {solvedCount}/{totalCount} Solved
                        </span>
                        {dueCount > 0 && (
                          <span className="text-rose-400 font-bold flex items-center gap-1">
                            <Clock className="w-2.5 h-2.5" />
                            {dueCount} Due
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Half: Sub-categories & Problem Table of Active Step */}
          <div
            className={`lg:col-span-7 rounded-2xl bg-[#080810] border border-white/[0.08] shadow-2xl p-4 sm:p-5 lg:sticky lg:top-6 space-y-4 ${
              mobileDetailOpen ? 'block' : 'hidden lg:block'
            }`}
          >
            {activeTopic ? (
              <div className="space-y-4">
                {/* Mobile Back Button */}
                <div className="lg:hidden pb-1">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileDetailOpen(false);
                    }}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] active:bg-white/[0.15] border border-white/10 text-xs font-semibold text-cyan-300 transition-colors shadow-sm"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back to Roadmap Steps</span>
                  </button>
                </div>

                {/* Active Step Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      {activeTopic.step && (
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-violet-500/20 text-cyan-200 border border-violet-400/30 font-semibold">
                          {activeTopic.step}
                        </span>
                      )}
                      <span className="text-xs font-mono text-slate-400">
                        {activeTopicProg?.solved || 0} of {activeTopic.originalCount} Solved ({activeTopicProg?.percentage || 0}%)
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-black text-white tracking-tight">{activeTopic.title}</h3>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    {activeTopic.subcategories && activeTopic.subcategories.length > 0 && (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => expandAllSubcategoriesForTopic(activeTopic)}
                          className="px-2 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-[11px] font-semibold text-slate-300"
                        >
                          Expand All
                        </button>
                        <button
                          type="button"
                          onClick={() => collapseAllSubcategoriesForTopic(activeTopic)}
                          className="px-2 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-[11px] font-semibold text-slate-300"
                        >
                          Collapse All
                        </button>
                      </div>
                    )}
                    <Link
                      href={`/review?section=${currentSheet.id}&topic=${encodeURIComponent(activeTopic.title)}&scope=solved`}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-500 hover:from-violet-500 hover:via-indigo-400 hover:to-cyan-400 text-white font-bold text-xs shadow-md shadow-violet-500/25 transition-all w-fit active:scale-95"
                    >
                      <Zap className="w-3.5 h-3.5" />
                      Revise Step ({activeTopicProg?.solved || 0})
                    </Link>
                  </div>
                </div>

                {/* Sub-categories List (Matching TakeUForward Hierarchy) */}
                <div className="max-h-[640px] overflow-y-auto custom-scrollbar pr-1 space-y-3">
                  {activeTopic.subcategories && activeTopic.subcategories.length > 0 ? (
                    activeTopic.subcategories.map((sub) => {
                      const subKey = `${activeTopic.title}::${sub.title}`;
                      const isSubExpanded = isSubcategoryExpanded(subKey);
                      const subSolved = sub.problems.filter((p) => findUserSolvedMatch(p, userProblems)).length;
                      const subTotal = sub.originalCount || sub.problems.length;
                      const subPercent = subTotal > 0 ? Math.round((subSolved / subTotal) * 100) : 0;

                      return (
                        <div
                          key={sub.title}
                          className="rounded-xl border border-white/[0.08] bg-[#0c101d] overflow-hidden transition-all duration-150"
                        >
                          {/* Subcategory Header Accordion Bar */}
                          <button
                            type="button"
                            onClick={() => toggleSubcategory(subKey)}
                            className="w-full flex items-center justify-between px-4 py-3 bg-[#0c101d] hover:bg-white/[0.04] transition-colors cursor-pointer text-left select-none group"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span className="text-slate-400 group-hover:text-white transition-colors">
                                {isSubExpanded ? (
                                  <ChevronDown className="w-4 h-4 text-slate-300" />
                                ) : (
                                  <ChevronRight className="w-4 h-4 text-slate-400" />
                                )}
                              </span>
                              <span className="text-sm font-bold text-slate-200 group-hover:text-white transition-colors truncate">
                                {sub.title}
                              </span>
                            </div>

                            {/* Striver TakeUForward Orange Progress Bar & Counts */}
                            <div className="flex items-center gap-3 shrink-0">
                              <div className="w-24 sm:w-36 h-2 bg-black/50 rounded-full overflow-hidden border border-white/5">
                                <div
                                  className="h-full bg-gradient-to-r from-orange-500 to-amber-400 rounded-full transition-all duration-500 shadow-[0_0_8px_rgba(249,115,22,0.4)]"
                                  style={{ width: `${subPercent}%` }}
                                />
                              </div>
                              <span className="font-mono text-xs font-bold text-slate-300 min-w-[50px] text-right">
                                {subSolved} / {subTotal}
                              </span>
                            </div>
                          </button>

                          {/* Problems Table inside Subcategory */}
                          {isSubExpanded && (
                            <div className="border-t border-white/[0.06] bg-black/25">
                              {renderProblemTable(sub.problems)}
                            </div>
                          )}
                        </div>
                      );
                    })
                  ) : (
                    renderProblemTable(activeTopic.problems)
                  )}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      )}

      {/* ── VIEW 2: STRIVER SHEET LIST ACCORDION (1:1 Exact Match to takeuforward.org) ── */}
      {viewMode === 'list' && (
        <div className="space-y-4 max-w-6xl mx-auto">
          {filteredTopics.map((topic) => {
            const isExpanded = Boolean(expandedTopics[topic.title]);
            const topicProg = progress.topicProgress.find((tp) => tp.title === topic.title);
            const solvedCount = topicProg?.solved || 0;
            const totalCount = topic.originalCount;
            const percentage = topicProg?.percentage || 0;
            const dueCount = topicProg?.dueCount || 0;

            return (
              <div
                key={topic.title}
                className="rounded-2xl bg-[#080810] border border-white/[0.08] overflow-hidden transition-all shadow-xl"
              >
                {/* Level 1: Step Accordion Header */}
                <div
                  onClick={() => {
                    const willOpen = !isExpanded;
                    toggleTopic(topic.title);
                    if (willOpen) {
                      collapseAllSubcategoriesForTopic(topic);
                    }
                  }}
                  className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-3 cursor-pointer hover:bg-white/[0.02] transition-colors border-b border-white/[0.06] select-none"
                >
                  <div className="flex items-center gap-3">
                    <button className="text-slate-400 hover:text-white transition-colors">
                      {isExpanded ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                    </button>
                    <div>
                      <div className="flex items-center gap-2">
                        {topic.step && (
                          <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-violet-500/15 text-violet-300 border border-violet-500/30">
                            {topic.step}
                          </span>
                        )}
                        <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">{topic.title}</h3>
                      </div>
                      <span className="text-xs text-slate-400">
                        {solvedCount} of {totalCount} Solved ({percentage}%)
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    {/* Striver Orange Progress Bar */}
                    <div className="w-32 sm:w-44 h-2.5 bg-black/50 rounded-full overflow-hidden border border-white/5">
                      <div
                        className="h-full bg-gradient-to-r from-orange-500 to-amber-400 rounded-full transition-all duration-500 shadow-[0_0_8px_rgba(249,115,22,0.4)]"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-200 min-w-[56px] text-right">
                      {solvedCount} / {totalCount}
                    </span>

                    {dueCount > 0 && (
                      <span className="px-2.5 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center gap-1 animate-pulse">
                        <Clock className="w-3 h-3" />
                        {dueCount} Due
                      </span>
                    )}

                    {solvedCount > 0 && (
                      <Link
                        href={`/review?section=${currentSheet.id}&topic=${encodeURIComponent(topic.title)}&scope=solved`}
                        onClick={(e) => e.stopPropagation()}
                        className="px-3 py-1.5 rounded-xl bg-violet-500/15 hover:bg-violet-500/25 text-violet-300 border border-violet-500/30 text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm active:scale-95"
                      >
                        <Zap className="w-3.5 h-3.5 text-violet-400" />
                        Revise
                      </Link>
                    )}
                  </div>
                </div>

                {/* Level 2: Sub-categories Accordions */}
                {isExpanded && (
                  <div className="p-3 sm:p-4 bg-black/30 space-y-3">
                    {topic.subcategories && topic.subcategories.length > 0 ? (
                      topic.subcategories.map((sub) => {
                        const subKey = `${topic.title}::${sub.title}`;
                        const isSubExpanded = isSubcategoryExpanded(subKey);
                        const subSolved = sub.problems.filter((p) => findUserSolvedMatch(p, userProblems)).length;
                        const subTotal = sub.originalCount || sub.problems.length;
                        const subPercent = subTotal > 0 ? Math.round((subSolved / subTotal) * 100) : 0;

                        return (
                          <div
                            key={sub.title}
                            className="rounded-xl border border-white/[0.08] bg-[#0c101d] overflow-hidden"
                          >
                            {/* Subcategory Bar (Exact TakeUForward Style) */}
                            <button
                              type="button"
                              onClick={() => toggleSubcategory(subKey)}
                              className="w-full flex items-center justify-between px-4 py-3 bg-[#0c101d] hover:bg-white/[0.04] transition-colors cursor-pointer text-left select-none group"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span className="text-slate-400 group-hover:text-white transition-colors">
                                  {isSubExpanded ? (
                                    <ChevronDown className="w-4 h-4 text-slate-300" />
                                  ) : (
                                    <ChevronRight className="w-4 h-4 text-slate-400" />
                                  )}
                                </span>
                                <span className="text-sm font-bold text-slate-200 group-hover:text-white transition-colors truncate">
                                  {sub.title}
                                </span>
                              </div>

                              <div className="flex items-center gap-3 shrink-0">
                                <div className="w-24 sm:w-36 h-2 bg-black/50 rounded-full overflow-hidden border border-white/5">
                                  <div
                                    className="h-full bg-gradient-to-r from-orange-500 to-amber-400 rounded-full transition-all duration-500 shadow-[0_0_8px_rgba(249,115,22,0.4)]"
                                    style={{ width: `${subPercent}%` }}
                                  />
                                </div>
                                <span className="font-mono text-xs font-bold text-slate-300 min-w-[50px] text-right">
                                  {subSolved} / {subTotal}
                                </span>
                              </div>
                            </button>

                            {/* Level 3: Problems Table */}
                            {isSubExpanded && (
                              <div className="border-t border-white/[0.06] bg-black/25">
                                {renderProblemTable(sub.problems)}
                              </div>
                            )}
                          </div>
                        );
                      })
                    ) : (
                      renderProblemTable(topic.problems)
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ── VIEW 3: GRID BOXES VIEW ── */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredTopics.map((topic) => {
            const isExpanded = expandedTopics[topic.title] ?? true;
            const topicProg = progress.topicProgress.find((tp) => tp.title === topic.title);
            const solvedCount = topicProg?.solved || 0;
            const totalCount = topic.originalCount;
            const percentage = topicProg?.percentage || 0;
            const dueCount = topicProg?.dueCount || 0;

            return (
              <div
                key={topic.title}
                className="rounded-2xl bg-[#080810] border border-white/[0.08] hover:border-violet-500/40 p-5 shadow-xl transition-all flex flex-col justify-between space-y-4 relative overflow-hidden group"
              >
                {/* Ambient glow in box corner */}
                <div className="absolute top-0 right-0 w-36 h-36 bg-violet-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-violet-500/10 transition-colors" />

                {/* Box Header */}
                <div className="relative z-10 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        {topic.step && (
                          <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-violet-500/15 text-violet-300 border border-violet-500/30 shrink-0">
                            {topic.step}
                          </span>
                        )}
                        <span className="text-[11px] font-mono text-slate-400">
                          {solvedCount}/{totalCount} Solved ({percentage}%)
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-white tracking-tight leading-snug truncate" title={topic.title}>
                        {topic.title}
                      </h3>
                    </div>

                    <button
                      onClick={() => toggleTopic(topic.title)}
                      className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors shrink-0"
                      title={isExpanded ? 'Collapse box' : 'Expand box'}
                    >
                      {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Progress Bar & Actions */}
                  <div className="space-y-2">
                    <div className="w-full h-2 bg-white/[0.06] rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          percentage === 100
                            ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]'
                            : percentage > 0
                            ? 'bg-gradient-to-r from-orange-500 to-amber-400 shadow-[0_0_8px_rgba(249,115,22,0.4)]'
                            : 'bg-transparent'
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      {dueCount > 0 ? (
                        <span className="px-2 py-0.5 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300 text-[10px] font-bold flex items-center gap-1 animate-pulse">
                          <Clock className="w-2.5 h-2.5" />
                          {dueCount} Due
                        </span>
                      ) : (
                        <span className="text-[10px] text-slate-500 font-mono">
                          {topic.problems.length} Problem{topic.problems.length !== 1 ? 's' : ''}
                        </span>
                      )}

                      {solvedCount > 0 && (
                        <Link
                          href={`/review?section=${currentSheet.id}&topic=${encodeURIComponent(topic.title)}&scope=solved`}
                          className="px-2.5 py-1 rounded-lg bg-violet-500/15 hover:bg-violet-500/25 text-violet-300 border border-violet-500/30 text-[11px] font-bold flex items-center gap-1 transition-colors ml-auto"
                        >
                          <Zap className="w-3 h-3 text-violet-400" />
                          Revise
                        </Link>
                      )}
                    </div>
                  </div>
                </div>

                {/* Subcategories preview in box */}
                {isExpanded && (
                  <div className="relative z-10 pt-2 border-t border-white/[0.06] space-y-2 max-h-[300px] overflow-y-auto pr-1">
                    {topic.subcategories && topic.subcategories.length > 0 ? (
                      topic.subcategories.map((sub) => {
                        const subSolved = sub.problems.filter((p) => findUserSolvedMatch(p, userProblems)).length;
                        const subTotal = sub.originalCount || sub.problems.length;
                        const subPercent = subTotal > 0 ? Math.round((subSolved / subTotal) * 100) : 0;

                        return (
                          <div
                            key={sub.title}
                            onClick={() => {
                              setSelectedTopicTitle(topic.title);
                              setViewMode('split');
                              setMobileDetailOpen(true);
                            }}
                            className="p-2.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/[0.06] cursor-pointer transition-colors flex items-center justify-between gap-2"
                          >
                            <span className="text-xs font-semibold text-slate-300 truncate">{sub.title}</span>
                            <div className="flex items-center gap-2 shrink-0">
                              <div className="w-16 h-1.5 bg-black/40 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-gradient-to-r from-orange-500 to-amber-400 rounded-full"
                                  style={{ width: `${subPercent}%` }}
                                />
                              </div>
                              <span className="text-[10px] font-mono text-slate-400">
                                {subSolved}/{subTotal}
                              </span>
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      renderProblemTable(topic.problems)
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Full TakeUForward Striver A2Z Study Guide Article Modal with Touch Swiping */}
      {selectedSheetProblem && (() => {
        const allSheetProblems = currentSheet.topics.flatMap((t) => t.problems);
        const currentModalIndex = allSheetProblems.findIndex((p) => p.leetcodeId === selectedSheetProblem.leetcodeId);
        const handleNextModalProblem = () => {
          if (currentModalIndex >= 0 && currentModalIndex < allSheetProblems.length - 1) {
            setSelectedSheetProblem(allSheetProblems[currentModalIndex + 1]);
          }
        };
        const handlePrevModalProblem = () => {
          if (currentModalIndex > 0) {
            setSelectedSheetProblem(allSheetProblems[currentModalIndex - 1]);
          }
        };

        return (
          <RoadmapProblemModal
            problem={selectedSheetProblem}
            onClose={() => setSelectedSheetProblem(null)}
            onNext={currentModalIndex < allSheetProblems.length - 1 ? handleNextModalProblem : undefined}
            onPrevious={currentModalIndex > 0 ? handlePrevModalProblem : undefined}
            currentIndex={currentModalIndex >= 0 ? currentModalIndex : undefined}
            totalCount={allSheetProblems.length}
            initialView={modalInitialView}
          />
        );
      })()}
    </div>
  );
}

export default function RoadmapsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#000000] flex items-center justify-center text-slate-400 text-sm">
          Loading DSA Revision Roadmaps...
        </div>
      }
    >
      <RoadmapsContent />
    </Suspense>
  );
}
