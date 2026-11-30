'use client';

import React, { useMemo } from 'react';
import { Trophy, Tag, ChevronRight, Sparkles } from 'lucide-react';
import { Problem } from '@/lib/types';

interface TopicConfig {
  label: string;
  keywords: string[];
  color: string;
  target: number;
  colorClass: {
    bg: string;
    border: string;
    hoverBorder: string;
    iconBg: string;
    iconText: string;
    bar: string;
    barGlow: string;
    easyPill: string;
    medPill: string;
    hardPill: string;
  };
}

const TOPIC_CONFIG: TopicConfig[] = [
  {
    label: 'Array',
    keywords: ['array', 'arrays'],
    color: 'emerald',
    target: 25,
    colorClass: {
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/25',
      hoverBorder: 'hover:border-emerald-400 hover:shadow-[0_0_20px_rgba(16,185,129,0.25)]',
      iconBg: 'bg-emerald-500/20',
      iconText: 'text-emerald-400',
      bar: 'bg-emerald-400',
      barGlow: 'shadow-[0_0_10px_rgba(16,185,129,0.8)]',
      easyPill: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30',
      medPill: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
      hardPill: 'bg-rose-500/20 text-rose-300 border border-rose-500/30',
    },
  },
  {
    label: 'Hash Map',
    keywords: ['hash table', 'hashmap', 'hash map', 'hash'],
    color: 'cyan',
    target: 20,
    colorClass: {
      bg: 'bg-cyan-500/10',
      border: 'border-cyan-500/25',
      hoverBorder: 'hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.25)]',
      iconBg: 'bg-cyan-500/20',
      iconText: 'text-cyan-400',
      bar: 'bg-cyan-400',
      barGlow: 'shadow-[0_0_10px_rgba(6,182,212,0.8)]',
      easyPill: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30',
      medPill: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
      hardPill: 'bg-rose-500/20 text-rose-300 border border-rose-500/30',
    },
  },
  {
    label: 'Strings',
    keywords: ['string', 'strings', 'substring'],
    color: 'purple',
    target: 18,
    colorClass: {
      bg: 'bg-purple-500/10',
      border: 'border-purple-500/25',
      hoverBorder: 'hover:border-purple-400 hover:shadow-[0_0_20px_rgba(168,85,247,0.25)]',
      iconBg: 'bg-purple-500/20',
      iconText: 'text-purple-400',
      bar: 'bg-purple-400',
      barGlow: 'shadow-[0_0_10px_rgba(168,85,247,0.8)]',
      easyPill: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30',
      medPill: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
      hardPill: 'bg-rose-500/20 text-rose-300 border border-rose-500/30',
    },
  },
  {
    label: 'Two Pointers',
    keywords: ['two pointers', 'two pointer'],
    color: 'indigo',
    target: 15,
    colorClass: {
      bg: 'bg-indigo-500/10',
      border: 'border-indigo-500/25',
      hoverBorder: 'hover:border-indigo-400 hover:shadow-[0_0_20px_rgba(99,102,241,0.25)]',
      iconBg: 'bg-indigo-500/20',
      iconText: 'text-indigo-400',
      bar: 'bg-indigo-400',
      barGlow: 'shadow-[0_0_10px_rgba(99,102,241,0.8)]',
      easyPill: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30',
      medPill: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
      hardPill: 'bg-rose-500/20 text-rose-300 border border-rose-500/30',
    },
  },
  {
    label: 'Dynamic Programming',
    keywords: ['dynamic programming', 'dp', 'memoization'],
    color: 'amber',
    target: 20,
    colorClass: {
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/25',
      hoverBorder: 'hover:border-amber-400 hover:shadow-[0_0_20px_rgba(245,158,11,0.25)]',
      iconBg: 'bg-amber-500/20',
      iconText: 'text-amber-400',
      bar: 'bg-amber-400',
      barGlow: 'shadow-[0_0_10px_rgba(245,158,11,0.8)]',
      easyPill: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30',
      medPill: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
      hardPill: 'bg-rose-500/20 text-rose-300 border border-rose-500/30',
    },
  },
  {
    label: 'Trees & BST',
    keywords: ['tree', 'binary tree', 'bst', 'binary search tree', 'trie'],
    color: 'rose',
    target: 18,
    colorClass: {
      bg: 'bg-rose-500/10',
      border: 'border-rose-500/25',
      hoverBorder: 'hover:border-rose-400 hover:shadow-[0_0_20px_rgba(244,63,94,0.25)]',
      iconBg: 'bg-rose-500/20',
      iconText: 'text-rose-400',
      bar: 'bg-rose-400',
      barGlow: 'shadow-[0_0_10px_rgba(244,63,94,0.8)]',
      easyPill: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30',
      medPill: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
      hardPill: 'bg-rose-500/20 text-rose-300 border border-rose-500/30',
    },
  },
  {
    label: 'Graphs',
    keywords: ['graph', 'bfs', 'dfs', 'breadth-first', 'depth-first', 'topological'],
    color: 'violet',
    target: 15,
    colorClass: {
      bg: 'bg-violet-500/10',
      border: 'border-violet-500/25',
      hoverBorder: 'hover:border-violet-400 hover:shadow-[0_0_20px_rgba(139,92,246,0.25)]',
      iconBg: 'bg-violet-500/20',
      iconText: 'text-violet-400',
      bar: 'bg-violet-400',
      barGlow: 'shadow-[0_0_10px_rgba(139,92,246,0.8)]',
      easyPill: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30',
      medPill: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
      hardPill: 'bg-rose-500/20 text-rose-300 border border-rose-500/30',
    },
  },
  {
    label: 'Binary Search',
    keywords: ['binary search'],
    color: 'sky',
    target: 12,
    colorClass: {
      bg: 'bg-sky-500/10',
      border: 'border-sky-500/25',
      hoverBorder: 'hover:border-sky-400 hover:shadow-[0_0_20px_rgba(14,165,233,0.25)]',
      iconBg: 'bg-sky-500/20',
      iconText: 'text-sky-400',
      bar: 'bg-sky-400',
      barGlow: 'shadow-[0_0_10px_rgba(14,165,233,0.8)]',
      easyPill: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30',
      medPill: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
      hardPill: 'bg-rose-500/20 text-rose-300 border border-rose-500/30',
    },
  },
  {
    label: 'Sliding Window',
    keywords: ['sliding window'],
    color: 'teal',
    target: 10,
    colorClass: {
      bg: 'bg-teal-500/10',
      border: 'border-teal-500/25',
      hoverBorder: 'hover:border-teal-400 hover:shadow-[0_0_20px_rgba(20,184,166,0.25)]',
      iconBg: 'bg-teal-500/20',
      iconText: 'text-teal-400',
      bar: 'bg-teal-400',
      barGlow: 'shadow-[0_0_10px_rgba(20,184,166,0.8)]',
      easyPill: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30',
      medPill: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
      hardPill: 'bg-rose-500/20 text-rose-300 border border-rose-500/30',
    },
  },
  {
    label: 'Bit Manipulation',
    keywords: ['bit manipulation', 'bitwise', 'bits'],
    color: 'orange',
    target: 8,
    colorClass: {
      bg: 'bg-orange-500/10',
      border: 'border-orange-500/25',
      hoverBorder: 'hover:border-orange-400 hover:shadow-[0_0_20px_rgba(249,115,22,0.25)]',
      iconBg: 'bg-orange-500/20',
      iconText: 'text-orange-400',
      bar: 'bg-orange-400',
      barGlow: 'shadow-[0_0_10px_rgba(249,115,22,0.8)]',
      easyPill: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30',
      medPill: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
      hardPill: 'bg-rose-500/20 text-rose-300 border border-rose-500/30',
    },
  },
];

interface TopicStat {
  config: TopicConfig;
  solved: number;
  easy: number;
  medium: number;
  hard: number;
  mastery: number;
}

function matchesTopic(problem: Problem, keywords: string[]): boolean {
  const haystack = [
    problem.pattern || '',
    ...(problem.topics || []),
    problem.title || '',
  ]
    .join(' ')
    .toLowerCase();
  return keywords.some((kw) => haystack.includes(kw.toLowerCase()));
}

interface TopicWiseMasteryProps {
  problems: Problem[];
  onFilterByTopic?: (topic: string) => void;
}

export default function TopicWiseMastery({ problems, onFilterByTopic }: TopicWiseMasteryProps) {
  const stats: TopicStat[] = useMemo(() => {
    return TOPIC_CONFIG.map((config) => {
      const matched = problems.filter((p) => matchesTopic(p, config.keywords));
      const easy = matched.filter((p) => p.difficulty === 'EASY').length;
      const medium = matched.filter((p) => p.difficulty === 'MEDIUM').length;
      const hard = matched.filter((p) => p.difficulty === 'HARD').length;
      const solved = matched.length;
      const mastery = Math.min(Math.round((solved / config.target) * 100), 100);
      return { config, solved, easy, medium, hard, mastery };
    });
  }, [problems]);

  const hasAnyData = stats.some((s) => s.solved > 0);

  return (
    <section className="space-y-4 my-6">
      {/* Section header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-amber-500 to-rose-500 p-0.5 shadow-md shadow-amber-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Trophy className="w-4 h-4 text-amber-400" />
            </div>
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-white tracking-tight flex items-center gap-2">
              Topic-Wise DSA Mastery
              <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            </h2>
            <p className="text-xs text-slate-400">
              {hasAnyData
                ? 'Click any topic card to filter your Second Brain library'
                : 'Sync your LeetCode problems to unlock your mastery breakdown'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-300 bg-slate-900/80 border border-slate-700/80 rounded-xl px-3.5 py-1.5 shadow-sm">
          <Tag className="w-3.5 h-3.5 text-cyan-400" />
          <span>{problems.length} Problems Total</span>
        </div>
      </div>

      {/* Topic cards grid */}
      {!hasAnyData ? (
        <div className="flex flex-col items-center justify-center py-12 rounded-3xl bg-slate-900/40 border border-dashed border-slate-800 text-center">
          <div className="w-12 h-12 rounded-2xl bg-slate-800/80 flex items-center justify-center mb-3">
            <Trophy className="w-6 h-6 text-slate-500" />
          </div>
          <p className="text-sm font-semibold text-slate-400">No topic data indexed yet</p>
          <p className="text-xs text-slate-500 mt-1">Sync your first problem to generate the knowledge map</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {stats.map(({ config, solved, easy, medium, hard, mastery }) => {
            const c = config.colorClass;
            return (
              <button
                key={config.label}
                onClick={() => onFilterByTopic?.(config.label === 'Hash Map' ? 'Hash' : config.label === 'Trees & BST' ? 'Tree' : config.label)}
                className={`
                  group relative text-left rounded-2xl p-4 border
                  backdrop-blur-xl bg-slate-900/70
                  ${c.border} ${c.hoverBorder}
                  transition-all duration-300
                  hover:-translate-y-1
                  focus:outline-none focus:ring-2 focus:ring-indigo-500/50
                `}
              >
                {/* Topic icon + label */}
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-8 h-8 rounded-xl ${c.iconBg} flex items-center justify-center shrink-0 shadow-sm`}>
                    <Tag className={`w-4 h-4 ${c.iconText}`} />
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-white transition-colors mt-0.5" />
                </div>

                <p className="text-xs font-bold text-white mb-1.5 leading-tight truncate">
                  {config.label}
                </p>

                {/* Difficulty pills row */}
                <div className="flex items-center gap-1 mb-3 flex-wrap">
                  {easy > 0 && (
                    <span className={`text-[9px] font-black px-1.5 py-0.5 rounded-md ${c.easyPill}`}>
                      {easy}E
                    </span>
                  )}
                  {medium > 0 && (
                    <span className={`text-[9px] font-black px-1.5 py-0.5 rounded-md ${c.medPill}`}>
                      {medium}M
                    </span>
                  )}
                  {hard > 0 && (
                    <span className={`text-[9px] font-black px-1.5 py-0.5 rounded-md ${c.hardPill}`}>
                      {hard}H
                    </span>
                  )}
                  {solved === 0 && (
                    <span className="text-[9px] text-slate-500 font-medium">0 Solved</span>
                  )}
                </div>

                {/* Progress bar */}
                <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden mb-1.5 border border-slate-700/50">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${c.bar} ${mastery > 0 ? c.barGlow : ''}`}
                    style={{ width: `${mastery}%` }}
                  />
                </div>

                {/* Solved / target counter */}
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-slate-400 font-mono">
                    {solved}/{config.target}
                  </span>
                  <span className={`font-black font-mono ${mastery >= 80 ? c.iconText : 'text-slate-400'}`}>
                    {mastery}%
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}

