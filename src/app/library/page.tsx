'use client';

export const dynamic = 'force-dynamic';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Library, Search, BookOpen, Filter, ExternalLink, Tag, Clock, Sparkles, RefreshCw, Compass } from 'lucide-react';
import { Problem } from '@/lib/types';
import { enhanceProblemWithKnownSolution } from '@/lib/problemLibrary';
import { problemStore } from '@/lib/store';
import { ProblemDetailDrawer } from '@/components/ProblemDetailDrawer';
import { ALL_SHEETS } from '@/lib/sheetsData';

export default function LibraryPage() {
  const [problems, setProblems] = useState<Problem[]>(() => {
    const local = problemStore.getProblems().map(enhanceProblemWithKnownSolution);
    return local;
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<'ALL' | 'EASY' | 'MEDIUM' | 'HARD'>('ALL');
  const [sheetFilter, setSheetFilter] = useState<'ALL' | 'neetcode150' | 'neetcode250' | 'striverA2Z' | 'geeksforgeeks'>('ALL');
  const [loading, setLoading] = useState(() => problemStore.getProblems().length === 0);
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);
  const [reExplainingId, setReExplainingId] = useState<string | null>(null);
  const [reExplainSuccessId, setReExplainSuccessId] = useState<string | null>(null);

  const handleQuickReExplain = async (e: React.MouseEvent, p: Problem) => {
    e.stopPropagation();
    if (reExplainingId) return;
    setReExplainingId(p.id);

    try {
      const res = await fetch('/api/ai/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: p.id,
          title: p.title,
          problemId: p.leetcodeId,
          difficulty: p.difficulty,
          code: p.code || '',
          language: p.language || 'cpp',
          description: p.description || '',
          slug: p.slug,
          topics: p.topics,
          pattern: p.pattern,
          save: true,
        }),
      });

      const json = await res.json();
      if (json.success && json.data) {
        const updated: Problem = {
          ...p,
          ...json.data,
          isCustomExplanation: true,
          aiExplained: true,
        };
        problemStore.updateProblem(p.id, updated);
        setProblems((prev) => prev.map((item) => (item.id === p.id ? updated : item)));
        setReExplainSuccessId(p.id);
        setTimeout(() => setReExplainSuccessId(null), 3500);
      }
    } catch {
      // ignore
    } finally {
      setReExplainingId(null);
    }
  };

  useEffect(() => {
    // Initial sync from store / local storage
    const initial = problemStore.getProblems().map(enhanceProblemWithKnownSolution);
    if (initial.length > 0) {
      setProblems(initial);
      setLoading(false);
    }

    const loadProblems = async () => {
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

          const sorted = Array.from(mergedMap.values()).sort((a: Problem, b: Problem) => {
            const aTime = new Date(a.solvedAt || a.createdAt || a.updatedAt || 0).getTime();
            const bTime = new Date(b.solvedAt || b.createdAt || b.updatedAt || 0).getTime();
            return bTime - aTime;
          });
          setProblems(sorted);
        }
      } catch {
        /* fall through to store cache */
      } finally {
        setLoading(false);
      }
    };
    loadProblems();
  }, []);

  const filtered = problems.filter((p) => {
    const matchesQuery =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.pattern.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.topics && p.topics.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))) ||
      String(p.leetcodeId).includes(searchQuery);
    const matchesDiff = difficultyFilter === 'ALL' || p.difficulty === difficultyFilter;

    let matchesSheet = true;
    if (sheetFilter !== 'ALL') {
      const sheet = ALL_SHEETS.find((s) => s.id === sheetFilter);
      if (sheet) {
        matchesSheet = sheet.topics.some((t) =>
          t.problems.some((sp) => sp.leetcodeId === p.leetcodeId || sp.slug.toLowerCase() === (p.slug || '').toLowerCase())
        );
      }
    }

    return matchesQuery && matchesDiff && matchesSheet;
  });

  const difficultyBadge = (diff: string) => {
    switch (diff) {
      case 'EASY': return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
      case 'MEDIUM': return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
      case 'HARD': return 'bg-rose-500/15 text-rose-400 border-rose-500/30';
      default: return 'bg-slate-500/15 text-slate-400 border-slate-500/30';
    }
  };

  return (
    <div className="min-h-screen bg-[#000000] text-slate-100 px-3 sm:px-4 lg:px-8 py-4 sm:py-6 pb-28 lg:pb-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/15 flex items-center justify-center border border-indigo-500/30">
            <Library className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Problem Library</h1>
            <p className="text-xs text-slate-500">Browse all {problems.length} problems in your recall vault</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/roadmaps"
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 text-xs font-bold transition-all"
          >
            <Compass className="w-4 h-4" />
            <span>Curated Roadmaps</span>
          </Link>

          <Link
            href="/review?all=true"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold shadow-md shadow-indigo-600/30 transition-all active:scale-95"
          >
            <Sparkles className="w-4 h-4 text-cyan-300" />
            <span>Revise All ({problems.length})</span>
          </Link>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by title, pattern, tag, or number..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#0a0a0a] border border-[#1e1e1e] rounded-xl pl-9 pr-4 py-2.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/30 transition-all"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-500 shrink-0" />
          {(['ALL', 'EASY', 'MEDIUM', 'HARD'] as const).map((d) => (
            <button
              key={d}
              onClick={() => setDifficultyFilter(d)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                difficultyFilter === d
                  ? d === 'ALL'
                    ? 'bg-indigo-600/30 text-indigo-300 border-indigo-500/50'
                    : difficultyBadge(d) + ' border'
                  : 'bg-[#0a0a0a] text-neutral-500 border-[#1e1e1e] hover:text-neutral-200'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Sheet Filter Chips */}
      <div className="flex items-center gap-2 mb-6 flex-wrap">
        <span className="text-xs text-slate-500 font-medium mr-1 flex items-center gap-1">
          <Compass className="w-3.5 h-3.5 text-slate-400" />
          Filter by Roadmap:
        </span>
        {[
          { id: 'ALL', label: 'All Vault' },
          { id: 'neetcode150', label: 'NeetCode 150' },
          { id: 'striverA2Z', label: 'Striver A2Z' },
          { id: 'neetcode250', label: 'NeetCode 250' },
          { id: 'geeksforgeeks', label: 'GeeksforGeeks' },
        ].map((s) => (
          <button
            key={s.id}
            onClick={() => setSheetFilter(s.id as any)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
              sheetFilter === s.id
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 shadow-sm'
                : 'bg-[#0a0a0a] text-slate-400 border-[#1e1e1e] hover:text-white'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Problem Grid */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-slate-500">
          <div className="w-8 h-8 border-2 border-indigo-500/40 border-t-indigo-400 rounded-full animate-spin mb-3" />
          <p className="text-sm">Loading your problem library...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#0a0a0a] border border-dashed border-[#2a2a2a] flex items-center justify-center mb-4">
            <BookOpen className="w-7 h-7 text-slate-600" />
          </div>
          <p className="text-slate-400 font-medium">No problems found</p>
          <p className="text-sm text-slate-600 mt-1">
            {searchQuery ? `No results for "${searchQuery}"` : 'Sync your first LeetCode problem to get started'}
          </p>
          <Link
            href="/"
            className="mt-4 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all"
          >
            Go to Dashboard
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((p) => (
            <div
              key={p.id}
              onClick={() => setSelectedProblem(p)}
              className="group relative rounded-2xl bg-[#0a0a0a] border border-[#1a1a1a] hover:border-indigo-500/40 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/5 cursor-pointer"
            >
              {/* Header row */}
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-neutral-500 bg-[#141414] px-2 py-0.5 rounded">
                    #{p.leetcodeId}
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-lg border ${difficultyBadge(p.difficulty)}`}>
                    {p.difficulty}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={(e) => handleQuickReExplain(e, p)}
                    disabled={reExplainingId === p.id}
                    className="p-1.5 rounded-lg bg-purple-600/10 hover:bg-purple-600/30 text-purple-300 hover:text-white border border-purple-500/20 transition-all text-xs"
                    title="Re-explain with Gemini AI"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${reExplainingId === p.id ? 'animate-spin text-purple-400' : ''}`} />
                  </button>
                  <Link
                    href={`/review?id=${p.id}`}
                    onClick={(e) => e.stopPropagation()}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/40 text-indigo-400"
                    title="Review this problem"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-sm font-bold text-slate-100 mb-2 line-clamp-2 leading-snug">
                {p.title}
              </h3>

              {/* Pattern + Topics */}
              <div className="flex flex-wrap gap-1.5 mb-3">
                <span className="inline-flex items-center gap-1 text-[10px] font-medium text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full">
                  <Tag className="w-2.5 h-2.5" />
                  {p.pattern}
                </span>
                {p.topics?.slice(0, 2).map((t) => (
                  <span key={t} className="text-[10px] font-medium text-slate-400 bg-slate-800/50 border border-slate-700/60 px-2 py-0.5 rounded-full">
                    {t}
                  </span>
                ))}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-800/60">
                <span className="inline-flex items-center gap-1 text-[10px] text-slate-500">
                  <Clock className="w-3 h-3" />
                  {p.nextReview ? new Date(p.nextReview).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'Not scheduled'}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => handleQuickReExplain(e, p)}
                    disabled={reExplainingId === p.id}
                    className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border border-purple-500/20 transition-all disabled:opacity-50"
                  >
                    <RefreshCw className={`w-2.5 h-2.5 ${reExplainingId === p.id ? 'animate-spin' : ''}`} />
                    <span>{reExplainingId === p.id ? 'Regenerating…' : reExplainSuccessId === p.id ? '✓ Saved' : '✨ Re-explain'}</span>
                  </button>

                  <Link
                    href={`/review?id=${p.id}`}
                    onClick={(e) => e.stopPropagation()}
                    className="text-[10px] font-bold text-indigo-400 hover:text-indigo-300 transition-colors"
                  >
                    Review →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedProblem && (
        <ProblemDetailDrawer
          problem={selectedProblem}
          onClose={() => setSelectedProblem(null)}
        />
      )}
    </div>
  );
}
