'use client';

import React, { useState } from 'react';
import { X, CheckCircle2, Clock, BookOpen, Layers, ChevronRight, Search, Sparkles } from 'lucide-react';
import { RoadmapSheet, SheetProgress } from '@/lib/sheetsData';

interface SheetTopicDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  sheet: RoadmapSheet;
  progress: SheetProgress;
  selectedTopic: string;
  onSelectTopic: (topicTitle: string, scope?: 'solved' | 'due' | 'all') => void;
}

export function SheetTopicDrawer({
  isOpen,
  onClose,
  sheet,
  progress,
  selectedTopic,
  onSelectTopic,
}: SheetTopicDrawerProps) {
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const filteredTopics = progress.topicProgress.filter((t) =>
    t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (t.step && t.step.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-200">
      <div 
        className="w-full max-w-lg h-full bg-slate-900/95 border-l border-white/10 shadow-2xl flex flex-col backdrop-blur-xl animate-in slide-in-from-right duration-300"
        role="dialog"
        aria-modal="true"
      >
        {/* Drawer Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white tracking-tight">{sheet.title}</h2>
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  {sheet.badge}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {progress.solvedCount} of {progress.totalProblems} solved ({progress.percentage}%) • {progress.dueCount} due
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
            title="Close Drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Input */}
        <div className="p-4 border-b border-white/5 bg-slate-900/50">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search steps or topics..."
              className="w-full pl-9 pr-4 py-2 bg-slate-950/60 border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50"
            />
          </div>
        </div>

        {/* Action: Select All Steps */}
        <div className="px-4 py-2 bg-slate-950/30 border-b border-white/5 flex items-center justify-between">
          <button
            onClick={() => {
              onSelectTopic('', 'solved');
              onClose();
            }}
            className={`w-full py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-between transition-all ${
              !selectedTopic
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20'
                : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            <span className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              Revise Entire Sheet (All Steps Combined)
            </span>
            <span className="text-[11px] opacity-80">{progress.solvedCount} Solved</span>
          </button>
        </div>

        {/* Topic List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5 custom-scrollbar">
          {filteredTopics.map((topic, idx) => {
            const isSelected = selectedTopic.toLowerCase() === topic.title.toLowerCase();

            return (
              <div
                key={idx}
                className={`p-3.5 rounded-xl border transition-all ${
                  isSelected
                    ? 'bg-purple-950/30 border-purple-500/40 shadow-md shadow-purple-950/40'
                    : 'bg-slate-950/40 border-white/5 hover:border-white/15 hover:bg-slate-950/70'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {topic.step && (
                        <span className="px-2 py-0.5 text-[9px] font-mono font-bold rounded bg-purple-500/10 text-purple-400 border border-purple-500/20">
                          {topic.step}
                        </span>
                      )}
                      <span className="text-[11px] font-medium text-slate-400">
                        {topic.solved} / {topic.total} solved ({topic.percentage}%)
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-slate-200 truncate">{topic.title}</h3>
                  </div>

                  {/* Progress Ring or Due Indicator */}
                  {topic.dueCount > 0 ? (
                    <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-300 border border-amber-500/20">
                      <Clock className="w-3 h-3" />
                      {topic.dueCount} due
                    </span>
                  ) : topic.solved > 0 ? (
                    <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                      <CheckCircle2 className="w-3 h-3" />
                      Ready
                    </span>
                  ) : (
                    <span className="text-[10px] text-slate-500">Unstarted</span>
                  )}
                </div>

                {/* Progress bar */}
                <div className="w-full h-1.5 bg-slate-800 rounded-full mt-2.5 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      topic.percentage === 100
                        ? 'bg-emerald-500'
                        : topic.percentage > 0
                        ? 'bg-gradient-to-r from-purple-500 to-indigo-500'
                        : 'bg-transparent'
                    }`}
                    style={{ width: `${topic.percentage}%` }}
                  />
                </div>

                {/* Revision Quick Triggers */}
                <div className="flex items-center gap-2 mt-3 pt-2.5 border-t border-white/5">
                  <button
                    onClick={() => {
                      onSelectTopic(topic.title, 'solved');
                      onClose();
                    }}
                    disabled={topic.solved === 0}
                    className="flex-1 py-1.5 px-2.5 rounded-lg text-[11px] font-medium bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 disabled:opacity-40 disabled:hover:bg-purple-500/10 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    Revise Solved ({topic.solved})
                  </button>

                  {topic.dueCount > 0 && (
                    <button
                      onClick={() => {
                        onSelectTopic(topic.title, 'due');
                        onClose();
                      }}
                      className="py-1.5 px-2.5 rounded-lg text-[11px] font-medium bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 transition-colors flex items-center justify-center gap-1"
                    >
                      <Clock className="w-3 h-3" />
                      Due ({topic.dueCount})
                    </button>
                  )}

                  <button
                    onClick={() => {
                      onSelectTopic(topic.title, 'all');
                      onClose();
                    }}
                    className="py-1.5 px-2.5 rounded-lg text-[11px] font-medium bg-white/5 hover:bg-white/10 text-slate-300 transition-colors flex items-center justify-center gap-1"
                    title="Study all problems including unsolved"
                  >
                    <BookOpen className="w-3 h-3" />
                    All ({topic.total})
                  </button>
                </div>
              </div>
            );
          })}

          {filteredTopics.length === 0 && (
            <div className="text-center py-12 text-slate-500 text-xs">
              No matching steps or topics found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
