'use client';

import React, { useState, useMemo } from 'react';
import { Problem, Difficulty } from '@/lib/types';
import { Search, ExternalLink, Code2, ChevronRight, Filter, Calendar, Zap, HardDrive, CheckCircle2 } from 'lucide-react';

interface CleanProblemTableProps {
  problems: Problem[];
  onSelectProblem: (problem: Problem) => void;
}

export default function CleanProblemTable({
  problems,
  onSelectProblem,
}: CleanProblemTableProps) {
  const [search, setSearch] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<'ALL' | Difficulty>('ALL');
  const [languageFilter, setLanguageFilter] = useState<string>('ALL');

  // Extract available languages
  const availableLanguages = useMemo(() => {
    const langs = new Set<string>();
    problems.forEach((p) => {
      if (p.language) langs.add(p.language.toLowerCase());
    });
    return Array.from(langs).sort();
  }, [problems]);

  // Filtered problems
  const filteredProblems = useMemo(() => {
    const q = search.toLowerCase().trim();
    return problems.filter((p) => {
      // Search
      if (q) {
        const titleMatch = p.title.toLowerCase().includes(q);
        const idMatch = String(p.leetcodeId).includes(q);
        const patternMatch = p.pattern?.toLowerCase().includes(q);
        const topicMatch = p.topics?.some((t) => t.toLowerCase().includes(q));
        if (!titleMatch && !idMatch && !patternMatch && !topicMatch) return false;
      }
      // Difficulty
      if (difficultyFilter !== 'ALL' && p.difficulty !== difficultyFilter) {
        return false;
      }
      // Language
      if (languageFilter !== 'ALL' && p.language?.toLowerCase() !== languageFilter.toLowerCase()) {
        return false;
      }
      return true;
    });
  }, [problems, search, difficultyFilter, languageFilter]);

  const getDifficultyBadge = (difficulty: Difficulty) => {
    switch (difficulty) {
      case 'EASY':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            Easy
          </span>
        );
      case 'MEDIUM':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
            Medium
          </span>
        );
      case 'HARD':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
            Hard
          </span>
        );
    }
  };

  const formatDate = (dateStr?: string | Date) => {
    if (!dateStr) return '—';
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return '—';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Table Controls / Filters Header */}
      <div className="p-4 border-b border-slate-200 bg-white">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          {/* Search Bar */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by title, # number, or topic..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-slate-600"
              >
                Clear
              </button>
            )}
          </div>

          {/* Difficulty & Language Filters */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Difficulty Pills */}
            <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50 text-xs font-medium">
              {(['ALL', 'EASY', 'MEDIUM', 'HARD'] as const).map((diff) => (
                <button
                  key={diff}
                  onClick={() => setDifficultyFilter(diff)}
                  className={`px-3 py-1 rounded-md transition-colors ${
                    difficultyFilter === diff
                      ? 'bg-white text-slate-900 shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {diff === 'ALL' ? 'All' : diff.charAt(0) + diff.slice(1).toLowerCase()}
                </button>
              ))}
            </div>

            {/* Language Dropdown */}
            {availableLanguages.length > 0 && (
              <select
                value={languageFilter}
                onChange={(e) => setLanguageFilter(e.target.value)}
                className="px-2.5 py-1.5 text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
              >
                <option value="ALL">All Languages</option>
                {availableLanguages.map((l) => (
                  <option key={l} value={l}>
                    {l.toUpperCase()}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-50/75 text-xs uppercase font-semibold text-slate-500 tracking-wider border-b border-slate-200">
            <tr>
              <th scope="col" className="py-3 px-4 w-16">#</th>
              <th scope="col" className="py-3 px-4">Problem</th>
              <th scope="col" className="py-3 px-4 w-28">Difficulty</th>
              <th scope="col" className="py-3 px-4 w-28">Language</th>
              <th scope="col" className="py-3 px-4 w-44">Performance</th>
              <th scope="col" className="py-3 px-4 w-32">Synced Date</th>
              <th scope="col" className="py-3 px-4 w-24 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredProblems.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-12 text-center text-slate-500">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <Code2 className="w-8 h-8 text-slate-300" />
                    <p className="text-base font-medium text-slate-700">No problems found</p>
                    <p className="text-xs text-slate-500 max-w-sm">
                      {search || difficultyFilter !== 'ALL' || languageFilter !== 'ALL'
                        ? 'Try clearing your search or adjusting the difficulty/language filters.'
                        : 'No submissions synced yet. Click "Sync Now" in the top bar to pull your LeetCode accepted solutions.'}
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              filteredProblems.map((p) => (
                <tr
                  key={p.id || p.slug}
                  onClick={() => onSelectProblem(p)}
                  className="hover:bg-slate-50/80 transition-colors cursor-pointer group"
                >
                  {/* ID */}
                  <td className="py-3.5 px-4 font-mono text-xs text-slate-400 font-medium">
                    #{p.leetcodeId}
                  </td>

                  {/* Title & Tags */}
                  <td className="py-3.5 px-4">
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-slate-900 group-hover:text-blue-600 transition-colors">
                          {p.title}
                        </span>
                        {p.slug && (
                          <a
                            href={`https://leetcode.com/problems/${p.slug}/`}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            title="Open on LeetCode"
                            className="text-slate-400 hover:text-slate-600"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 mt-1">
                        {p.pattern && (
                          <span className="text-[11px] text-slate-500 font-medium">
                            {p.pattern}
                          </span>
                        )}
                        {p.topics && p.topics.length > 0 && (
                          <>
                            <span className="text-slate-300 text-xs">•</span>
                            <span className="text-[11px] text-slate-400">
                              {p.topics.slice(0, 3).join(', ')}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* Difficulty */}
                  <td className="py-3.5 px-4">
                    {getDifficultyBadge(p.difficulty)}
                  </td>

                  {/* Language */}
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-mono font-medium bg-slate-100 text-slate-700">
                      {p.language ? p.language.toUpperCase() : 'C++'}
                    </span>
                  </td>

                  {/* Performance */}
                  <td className="py-3.5 px-4 text-xs">
                    <div className="flex flex-col gap-0.5">
                      {p.runtime && (
                        <div className="flex items-center gap-1 text-slate-700">
                          <Zap className="w-3 h-3 text-amber-500" />
                          <span>{p.runtime}</span>
                          {p.runtimePercentile ? (
                            <span className="text-slate-400 text-[11px]">
                              ({p.runtimePercentile}%)
                            </span>
                          ) : null}
                        </div>
                      )}
                      {p.memory && (
                        <div className="flex items-center gap-1 text-slate-500">
                          <HardDrive className="w-3 h-3 text-slate-400" />
                          <span>{p.memory}</span>
                          {p.memoryPercentile ? (
                            <span className="text-slate-400 text-[11px]">
                              ({p.memoryPercentile}%)
                            </span>
                          ) : null}
                        </div>
                      )}
                      {!p.runtime && !p.memory && (
                        <span className="text-slate-400 text-xs">—</span>
                      )}
                    </div>
                  </td>

                  {/* Synced Date */}
                  <td className="py-3.5 px-4 text-xs text-slate-500 whitespace-nowrap">
                    {formatDate(p.solvedAt || p.createdAt)}
                  </td>

                  {/* Action */}
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProblem(p);
                      }}
                      className="inline-flex items-center justify-center p-1.5 rounded-md text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                      title="View solution"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Table Footer with Summary */}
      <div className="p-3 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex items-center justify-between">
        <span>
          Showing <strong className="text-slate-700">{filteredProblems.length}</strong> of{' '}
          <strong className="text-slate-700">{problems.length}</strong> synced problems
        </span>
        <span className="text-[11px] text-slate-400">
          Click any row to view code and AI breakdown
        </span>
      </div>
    </div>
  );
}
