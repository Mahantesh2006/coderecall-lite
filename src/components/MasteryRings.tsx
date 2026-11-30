'use client';

import React, { useEffect, useRef } from 'react';
import { Problem } from '@/lib/types';

interface MasteryRingsProps {
  problems: Problem[];
  onFilterByTopic?: (topic: string) => void;
}

interface TopicRing {
  label: string;
  shortLabel: string;
  keywords: string[];
  target: number;
  color: string;
  glow: string;
  trackColor: string;
  emoji: string;
}

const TOPIC_RINGS: TopicRing[] = [
  // LeetCode Easy mint — immediately recognisable for "Arrays"
  { label: 'Arrays', shortLabel: 'Arrays', keywords: ['array', 'arrays'], target: 25,
    color: '#00d4aa', glow: 'rgba(0,212,170,0.65)', trackColor: 'rgba(0,212,170,0.10)', emoji: '📊' },
  // Hot pink — stands out hard for Trees
  { label: 'Trees', shortLabel: 'Trees', keywords: ['tree', 'binary tree', 'bst', 'trie'], target: 18,
    color: '#ff4da6', glow: 'rgba(255,77,166,0.65)', trackColor: 'rgba(255,77,166,0.10)', emoji: '🌳' },
  // Electric violet — classic DP "brain" color
  { label: 'Dynamic Programming', shortLabel: 'DP', keywords: ['dynamic programming', 'dp', 'memoization'], target: 20,
    color: '#a855f7', glow: 'rgba(168,85,247,0.65)', trackColor: 'rgba(168,85,247,0.10)', emoji: '⚡' },
  // Warm gold — LeetCode Medium energy for Graphs
  { label: 'Graphs', shortLabel: 'Graphs', keywords: ['graph', 'bfs', 'dfs', 'topological'], target: 15,
    color: '#ffc01e', glow: 'rgba(255,192,30,0.65)', trackColor: 'rgba(255,192,30,0.10)', emoji: '🕸️' },
  // Sky blue — crisp precision for Binary Search
  { label: 'Binary Search', shortLabel: 'BinSearch', keywords: ['binary search'], target: 12,
    color: '#38bdf8', glow: 'rgba(56,189,248,0.65)', trackColor: 'rgba(56,189,248,0.10)', emoji: '🔍' },
  // Neon cyan — sliding movement vibe
  { label: 'Sliding Window', shortLabel: 'Sliding W.', keywords: ['sliding window'], target: 10,
    color: '#00e5ff', glow: 'rgba(0,229,255,0.65)', trackColor: 'rgba(0,229,255,0.10)', emoji: '🪟' },
  // Sunset orange — energetic for Hash Map
  { label: 'Hash Map', shortLabel: 'Hash Map', keywords: ['hash table', 'hashmap', 'hash map'], target: 20,
    color: '#ff6b2b', glow: 'rgba(255,107,43,0.65)', trackColor: 'rgba(255,107,43,0.10)', emoji: '🗺️' },
  // Soft lavender — gentle tone for Strings
  { label: 'Strings', shortLabel: 'Strings', keywords: ['string', 'strings', 'substring'], target: 18,
    color: '#c084fc', glow: 'rgba(192,132,252,0.65)', trackColor: 'rgba(192,132,252,0.10)', emoji: '🔤' },
];

interface RingProps {
  topic: TopicRing;
  mastery: number;
  solved: number;
  onClick: () => void;
}

function RingCard({ topic, mastery, solved, onClick }: RingProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const currentAngle = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 76;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;
    const r = 28;
    const lineW = 5;
    const start = -Math.PI / 2;
    const target = (mastery / 100) * 2 * Math.PI;

    currentAngle.current = 0;

    const animate = () => {
      ctx.clearRect(0, 0, size, size);

      // Track ring
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = topic.trackColor;
      ctx.lineWidth = lineW;
      ctx.stroke();

      // Animated progress
      if (currentAngle.current < target) {
        currentAngle.current = Math.min(currentAngle.current + 0.07, target);
        animRef.current = requestAnimationFrame(animate);
      }

      if (currentAngle.current > 0.01) {
        ctx.shadowColor = topic.glow;
        ctx.shadowBlur = 18;
        ctx.beginPath();
        ctx.arc(cx, cy, r, start, start + currentAngle.current);
        ctx.strokeStyle = topic.color;
        ctx.lineWidth = lineW + 0.5;
        ctx.lineCap = 'round';
        ctx.stroke();
        // Second pass — sharper inner ring
        ctx.shadowBlur = 0;
        ctx.lineWidth = lineW - 1;
        ctx.stroke();
      }
    };

    animRef.current = requestAnimationFrame(animate);
    return () => { if (animRef.current) cancelAnimationFrame(animRef.current); };
  }, [mastery, topic]);

  return (
    <button
      onClick={onClick}
      className="group flex flex-col items-center gap-1.5 p-2.5 rounded-xl border border-white/[0.06] bg-white/[0.015] hover:bg-white/[0.05] hover:border-white/[0.14] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
    >
      <div className="relative">
        <canvas ref={canvasRef} />
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-[11px] leading-none">{topic.emoji}</span>
          <span className="text-[11px] font-black font-mono leading-tight mt-0.5" style={{ color: topic.color }}>
            {mastery}%
          </span>
        </div>
      </div>
      <div className="text-center">
        <p className="text-[9.5px] font-bold text-slate-300 leading-tight">{topic.shortLabel}</p>
        <p className="text-[8.5px] text-slate-500 font-mono">{solved}/{topic.target}</p>
      </div>
    </button>
  );
}

export default function MasteryRings({ problems, onFilterByTopic }: MasteryRingsProps) {
  const stats = TOPIC_RINGS.map((topic) => {
    const matched = problems.filter((p) => {
      const haystack = [p.pattern || '', ...(p.topics || []), p.title || ''].join(' ').toLowerCase();
      return topic.keywords.some((kw) => haystack.includes(kw.toLowerCase()));
    });
    const solved = matched.length;
    const mastery = Math.min(Math.round((solved / topic.target) * 100), 100);
    return { topic, solved, mastery };
  });

  return (
    <div className="rounded-2xl border border-white/[0.07] bg-[#0c0c14] p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
          <h3 className="text-xs font-bold text-slate-200 tracking-tight">Topic Mastery Rings</h3>
          <span className="text-[10px] text-slate-500 bg-slate-800/60 border border-slate-700/50 px-1.5 py-0.5 rounded font-mono">HackerRank Style</span>
        </div>
        <span className="text-[10px] text-slate-500 font-mono">Click to filter ↓</span>
      </div>
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
        {stats.map(({ topic, solved, mastery }) => (
          <RingCard
            key={topic.label}
            topic={topic}
            mastery={mastery}
            solved={solved}
            onClick={() => onFilterByTopic?.(topic.label === 'Dynamic Programming' ? 'DP' : topic.label)}
          />
        ))}
      </div>
    </div>
  );
}
