'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  Compass,
  CheckCircle2,
  Circle,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Search,
  Zap,
  Sparkles,
  Layers,
  ArrowRight,
  Clock,
  Flame,
  Filter,
  Youtube,
  Code2,
  ExternalLink,
  Bot,
} from 'lucide-react';

import {
  ALL_SHEETS,
  NEETCODE_150,
  STRIVER_A2Z,
  NEETCODE_250,
  RoadmapSheet,
  SheetProblem,
  calculateSheetProgress,
  findUserSolvedMatch,
} from '@/lib/sheetsData';
import { Problem } from '@/lib/types';
import { formatNextReviewRelative } from '@/lib/sm2';
import { RoadmapProblemModal } from '@/components/RoadmapProblemModal';

interface RoadmapCockpitProps {
  userProblems: Problem[];
  onSelectProblem?: (problem: Problem) => void;
}

export default function RoadmapCockpit({ userProblems, onSelectProblem }: RoadmapCockpitProps) {
  const [selectedSheetId, setSelectedSheetId] = useState<string>('striverA2Z');
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<'ALL' | 'EASY' | 'MEDIUM' | 'HARD'>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'SOLVED' | 'UNSOLVED' | 'DUE'>('ALL');
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>({});
  const [selectedSheetProblem, setSelectedSheetProblem] = useState<SheetProblem | null>(null);
  const [modalInitialView, setModalInitialView] = useState<'editorial' | 'chat'>('editorial');

  const openProblemModal = (prob: SheetProblem, view: 'editorial' | 'chat' = 'editorial') => {
    setModalInitialView(view);
    setSelectedSheetProblem(prob);
  };

  const currentSheet: RoadmapSheet = useMemo(() => {
    return ALL_SHEETS.find((s) => s.id === selectedSheetId) || STRIVER_A2Z;
  }, [selectedSheetId]);

  // Topics start collapsed by default on sheet change
  useEffect(() => {
    setExpandedTopics({});
  }, [currentSheet]);

  const progress = useMemo(() => {
    return calculateSheetProgress(currentSheet, userProblems);
  }, [currentSheet, userProblems]);

  const toggleTopic = (title: string) => {
    setExpandedTopics((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const expandAll = () => {
    const updated: Record<string, boolean> = {};
    currentSheet.topics.forEach((t) => {
      updated[t.title] = true;
    });
    setExpandedTopics(updated);
  };

  const collapseAll = () => {
    setExpandedTopics({});
  };

  // Filter problems within topics based on search and filters
  const filteredTopics = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const now = Date.now();

    return currentSheet.topics
      .map((topic) => {
        const filteredProblems = topic.problems.filter((prob) => {
          // 1. Search Query
          if (q) {
            const matchesId = String(prob.leetcodeId).includes(q);
            const matchesTitle = prob.title.toLowerCase().includes(q);
            const matchesPattern = prob.pattern.toLowerCase().includes(q);
            if (!matchesId && !matchesTitle && !matchesPattern) return false;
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
        });

        return {
          ...topic,
          problems: filteredProblems,
        };
      })
      .filter((t) => t.problems.length > 0 || !q);
  }, [currentSheet, userProblems, searchQuery, difficultyFilter, statusFilter]);

  const handleOpenProblem = (prob: SheetProblem) => {
    setSelectedSheetProblem(prob);
  };

  return (
    <div className="space-y-6">
      {/* ── Sheet Selection Hero Tabs ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {ALL_SHEETS.map((sheet) => {
          const isSelected = sheet.id === selectedSheetId;
          const sheetProg = calculateSheetProgress(sheet, userProblems);

          return (
            <button
              key={sheet.id}
              onClick={() => setSelectedSheetId(sheet.id)}
              className={`p-5 rounded-2xl border text-left transition-all duration-300 relative overflow-hidden group ${
                isSelected
                  ? 'bg-gradient-to-br from-indigo-950/80 via-slate-900/90 to-purple-950/80 border-indigo-500/50 shadow-lg shadow-indigo-500/20 ring-1 ring-indigo-500/40'
                  : 'bg-white/[0.02] hover:bg-white/[0.05] border-white/10 hover:border-white/20'
              }`}
            >
              {isSelected && (
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
              )}

              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                      isSelected
                        ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                        : 'bg-white/5 text-slate-400 border border-white/10'
                    }`}
                  >
                    <Compass className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 block font-mono">
                      {sheet.badge}
                    </span>
                    <h3 className="text-sm font-bold text-white tracking-tight">{sheet.title}</h3>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-white/10 text-white border border-white/10">
                  {sheetProg.percentage}%
                </span>
              </div>

              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden mb-2">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 rounded-full transition-all duration-500"
                  style={{ width: `${Math.max(sheetProg.percentage, 2)}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span>
                  <strong className="text-white">{sheetProg.solvedCount}</strong> / {sheetProg.totalProblems} Solved
                </span>
                {sheetProg.dueCount > 0 && (
                  <span className="text-amber-400 font-medium flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {sheetProg.dueCount} Due
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* ── Search & Filter Controls ── */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/10">
        <div className="flex items-center gap-3 w-full md:w-auto flex-1">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search problem, topic, pattern..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/60 transition-colors"
            />
          </div>

          {/* Difficulty Filter */}
          <div className="flex items-center gap-1 bg-black/30 border border-white/10 rounded-xl p-1">
            {(['ALL', 'EASY', 'MEDIUM', 'HARD'] as const).map((diff) => (
              <button
                key={diff}
                onClick={() => setDifficultyFilter(diff)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                  difficultyFilter === diff
                    ? 'bg-white/10 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {diff === 'ALL' ? 'All' : diff.charAt(0) + diff.slice(1).toLowerCase()}
              </button>
            ))}
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-1 bg-black/30 border border-white/10 rounded-xl p-1">
            {(['ALL', 'SOLVED', 'UNSOLVED', 'DUE'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                  statusFilter === st
                    ? 'bg-white/10 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {st === 'ALL'
                  ? 'All Status'
                  : st === 'SOLVED'
                  ? 'Solved'
                  : st === 'UNSOLVED'
                  ? 'Unsolved'
                  : 'Due'}
              </button>
            ))}
          </div>
        </div>

        {/* Expand / Collapse All */}
        <div className="flex items-center gap-2 text-xs">
          <button
            onClick={expandAll}
            className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 transition-colors"
          >
            Expand All
          </button>
          <button
            onClick={collapseAll}
            className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 transition-colors"
          >
            Collapse All
          </button>
        </div>
      </div>

      {/* ── Topic Sections & Problems ── */}
      <div className="space-y-4">
        {filteredTopics.length === 0 ? (
          <div className="p-12 text-center text-slate-400 rounded-2xl bg-white/[0.01] border border-white/5">
            <Layers className="w-8 h-8 text-slate-600 mx-auto mb-3" />
            <p className="text-sm font-medium text-slate-300">No problems match your current search or filters.</p>
            <p className="text-xs text-slate-500 mt-1">Try clearing the search query or difficulty filters.</p>
          </div>
        ) : (
          filteredTopics.map((topic) => {
            const isExpanded = Boolean(expandedTopics[topic.title]);
            const topicProg = progress.topicProgress.find((tp) => tp.title === topic.title);
            const solvedCount = topicProg?.solved || 0;
            const totalCount = topic.problems.length;
            const percentage = topicProg?.percentage || 0;
            const dueCount = topicProg?.dueCount || 0;

            return (
              <div
                key={topic.title}
                className="rounded-2xl bg-[#0B101E] border border-white/10 overflow-hidden transition-all shadow-lg"
              >
                {/* Accordion Header */}
                <div
                  onClick={() => toggleTopic(topic.title)}
                  className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.02] transition-colors border-b border-transparent data-[open=true]:border-white/5"
                  data-open={isExpanded}
                >
                  <div className="flex items-center gap-3">
                    <button className="text-slate-400 hover:text-white transition-colors">
                      {isExpanded ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                    </button>
                    <div>
                      <div className="flex items-center gap-2">
                        {topic.step && (
                          <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-white/10 text-slate-300">
                            {topic.step}
                          </span>
                        )}
                        <h3 className="text-base font-bold text-white">{topic.title}</h3>
                      </div>
                      <span className="text-xs text-slate-400">
                        {solvedCount} of {totalCount} Solved ({percentage}%)
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    {/* Topic Progress Bar */}
                    <div className="hidden sm:block w-32 h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          percentage === 100
                            ? 'bg-emerald-500'
                            : percentage > 50
                            ? 'bg-indigo-500'
                            : percentage > 0
                            ? 'bg-amber-500'
                            : 'bg-transparent'
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>

                    {/* Due Badge */}
                    {dueCount > 0 && (
                      <span className="px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-medium flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {dueCount} Due
                      </span>
                    )}
                  </div>
                </div>

                {/* Accordion Body: Problems List */}
                {isExpanded && (
                  <div className="divide-y divide-white/[0.04] bg-black/20">
                    {topic.problems.map((prob) => {
                      const userSolved = findUserSolvedMatch(prob, userProblems);
                      const isSolved = Boolean(userSolved);
                      const isDue =
                        isSolved && userSolved?.nextReview
                          ? new Date(userSolved.nextReview).getTime() <= Date.now()
                          : false;

                      const diffColor =
                        prob.difficulty === 'EASY'
                          ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
                          : prob.difficulty === 'MEDIUM'
                          ? 'text-amber-400 bg-amber-500/10 border-amber-500/20'
                          : 'text-rose-400 bg-rose-500/10 border-rose-500/20';

                      return (
                        <button
                          key={prob.leetcodeId}
                          type="button"
                          className="w-full px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-white/[0.03] transition-colors group cursor-pointer text-left"
                          onClick={() => handleOpenProblem(prob)}
                        >
                          {/* Problem Title & Meta */}
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            {isSolved ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                            ) : (
                              <Circle className="w-4 h-4 text-slate-600 flex-shrink-0" />
                            )}

                            <div className="min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-xs font-mono text-slate-400">#{prob.leetcodeId}</span>
                                <span className="text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors truncate">
                                  {prob.title}
                                </span>

                                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${diffColor}`}>
                                  {prob.difficulty}
                                </span>

                                <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/5">
                                  {prob.pattern}
                                </span>

                                {(prob.bruteForce || prob.betterApproach || prob.optimalSolution) && (
                                  <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 font-mono">
                                    Brute • Better • Optimal
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Action Button: Read Solution Code In-App */}
                          <div className="flex items-center gap-2 sm:gap-3 sm:self-center shrink-0">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                openProblemModal(prob, 'chat');
                              }}
                              title={`Ask AI Doubt Solver for #${prob.leetcodeId} ${prob.title}`}
                              className="px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-purple-600/25 to-indigo-600/25 hover:from-purple-600/40 hover:to-indigo-600/40 text-purple-300 hover:text-white border border-purple-500/35 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer active:scale-95 shadow-sm"
                            >
                              <Bot className="w-3.5 h-3.5 text-cyan-300" />
                              <span>Ask AI</span>
                            </button>

                            {isSolved && userSolved ? (
                              <>
                                <span
                                  className={`text-xs flex items-center gap-1 ${
                                    isDue ? 'text-amber-400 font-medium' : 'text-slate-400'
                                  }`}
                                >
                                  <Clock className="w-3 h-3" />
                                  {isDue ? 'Review Due' : `Next: ${formatNextReviewRelative(userSolved.nextReview)}`}
                                </span>

                                <span className="px-3 py-1.5 rounded-xl bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold flex items-center gap-1.5">
                                  <Code2 className="w-3.5 h-3.5" />
                                  <span>View My Code &amp; Notes</span>
                                </span>
                              </>
                            ) : (
                              <span className="px-3 py-1.5 rounded-xl bg-indigo-600/25 text-indigo-300 border border-indigo-500/30 text-xs font-semibold flex items-center gap-1.5">
                                <Code2 className="w-3.5 h-3.5 text-cyan-400" />
                                <span>Read Solution Code</span>
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* ── TakeUForward Striver A2Z Study Guide Article Modal ── */}
      {selectedSheetProblem && (
        <RoadmapProblemModal
          problem={selectedSheetProblem}
          onClose={() => setSelectedSheetProblem(null)}
          initialView={modalInitialView}
        />
      )}
    </div>
  );
}
