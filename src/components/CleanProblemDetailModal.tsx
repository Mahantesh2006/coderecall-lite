'use client';

import React, { useState } from 'react';
import { Problem, Difficulty } from '@/lib/types';
import {
  X,
  Copy,
  Check,
  ExternalLink,
  Code2,
  Brain,
  FileText,
  Zap,
  HardDrive,
  Calendar,
  Languages,
} from 'lucide-react';

interface CleanProblemDetailModalProps {
  problem: Problem | null;
  onClose: () => void;
}

export default function CleanProblemDetailModal({
  problem,
  onClose,
}: CleanProblemDetailModalProps) {
  const [activeTab, setActiveTab] = useState<'code' | 'ai' | 'statement' | 'languages'>('code');
  const [selectedLang, setSelectedLang] = useState<'cpp' | 'python' | 'typescript' | 'java'>('cpp');
  const [copied, setCopied] = useState(false);

  if (!problem) return null;

  const handleCopy = (text?: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getDifficultyBadge = (difficulty: Difficulty) => {
    switch (difficulty) {
      case 'EASY':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            Easy
          </span>
        );
      case 'MEDIUM':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
            Medium
          </span>
        );
      case 'HARD':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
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

  const multiLangSolutions = (problem.solutionCode && typeof problem.solutionCode === 'object')
    ? (problem.solutionCode as Record<string, string>)
    : null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div
        className="bg-white w-full max-w-4xl rounded-2xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-200 flex items-start justify-between gap-4 bg-slate-50/50">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2.5 mb-1">
              <span className="font-mono text-sm font-semibold text-slate-400">
                #{problem.leetcodeId}
              </span>
              {getDifficultyBadge(problem.difficulty)}
              {problem.pattern && (
                <span className="text-xs font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                  {problem.pattern}
                </span>
              )}
            </div>
            <h2 className="text-xl font-bold text-slate-900 truncate">
              {problem.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {problem.slug && (
              <a
                href={`https://leetcode.com/problems/${problem.slug}/`}
                target="_blank"
                rel="noopener noreferrer"
                title="View on LeetCode"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg shadow-sm transition-colors"
              >
                <span>LeetCode</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
            )}
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
              title="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Quick Stats Strip */}
        <div className="px-5 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center gap-4 text-xs text-slate-600">
          <div className="flex items-center gap-1.5">
            <span className="text-slate-400">Language:</span>
            <span className="font-mono font-medium text-slate-800 uppercase">
              {problem.language || 'C++'}
            </span>
          </div>
          {problem.runtime && (
            <div className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              <span className="text-slate-400">Runtime:</span>
              <span className="font-medium text-slate-800">
                {problem.runtime} {problem.runtimePercentile ? `(${problem.runtimePercentile}%)` : ''}
              </span>
            </div>
          )}
          {problem.memory && (
            <div className="flex items-center gap-1.5">
              <HardDrive className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-400">Memory:</span>
              <span className="font-medium text-slate-800">
                {problem.memory} {problem.memoryPercentile ? `(${problem.memoryPercentile}%)` : ''}
              </span>
            </div>
          )}
          <div className="flex items-center gap-1.5 ml-auto text-slate-400">
            <Calendar className="w-3.5 h-3.5" />
            <span>Solved {formatDate(problem.solvedAt || problem.createdAt)}</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="px-5 border-b border-slate-200 flex gap-6 text-sm">
          <button
            onClick={() => setActiveTab('code')}
            className={`py-3 font-medium border-b-2 flex items-center gap-2 transition-colors ${
              activeTab === 'code'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Code2 className="w-4 h-4" />
            <span>Your Submitted Code</span>
          </button>

          <button
            onClick={() => setActiveTab('ai')}
            className={`py-3 font-medium border-b-2 flex items-center gap-2 transition-colors ${
              activeTab === 'ai'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Brain className="w-4 h-4" />
            <span>AI Breakdown & Complexity</span>
          </button>

          <button
            onClick={() => setActiveTab('statement')}
            className={`py-3 font-medium border-b-2 flex items-center gap-2 transition-colors ${
              activeTab === 'statement'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Problem Statement</span>
          </button>

          {multiLangSolutions && (
            <button
              onClick={() => setActiveTab('languages')}
              className={`py-3 font-medium border-b-2 flex items-center gap-2 transition-colors ${
                activeTab === 'languages'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Languages className="w-4 h-4" />
              <span>Multi-Language Solutions</span>
            </button>
          )}
        </div>

        {/* Tab Body */}
        <div className="p-5 overflow-y-auto flex-1">
          {/* TAB 1: User Submitted Code */}
          {activeTab === 'code' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  {problem.language ? `${problem.language.toUpperCase()} Solution` : 'C++ Solution'}
                </span>
                <button
                  onClick={() => handleCopy(problem.code)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-500" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>

              {problem.code ? (
                <div className="relative rounded-xl border border-slate-200 bg-slate-950 text-slate-100 p-4 font-mono text-xs overflow-x-auto shadow-inner leading-relaxed">
                  <pre>{problem.code}</pre>
                </div>
              ) : (
                <div className="py-12 text-center text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                  <Code2 className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <p className="text-sm font-medium text-slate-700">No code snippet stored</p>
                  <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                    Ensure your LeetCode session cookie is set, or sync submissions using the CodeRecall browser extension.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: AI Breakdown & Complexity */}
          {activeTab === 'ai' && (
            <div className="space-y-6">
              {/* Complexity Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                    Time Complexity
                  </div>
                  <div className="text-base font-bold text-slate-900 font-mono">
                    {problem.timeComplexity || 'O(N)'}
                  </div>
                </div>
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                    Space Complexity
                  </div>
                  <div className="text-base font-bold text-slate-900 font-mono">
                    {problem.spaceComplexity || 'O(1)'}
                  </div>
                </div>
              </div>

              {/* Intuition */}
              {problem.intuition && (
                <div className="p-4 rounded-xl border border-slate-200 bg-white">
                  <h3 className="text-sm font-semibold text-slate-900 mb-2">
                    Core Intuition & Algorithmic Insight
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                    {problem.intuition}
                  </p>
                </div>
              )}

              {/* Strategy Steps */}
              {problem.strategy && problem.strategy.length > 0 && (
                <div className="p-4 rounded-xl border border-slate-200 bg-white">
                  <h3 className="text-sm font-semibold text-slate-900 mb-3">
                    Optimal Execution Strategy
                  </h3>
                  <ol className="list-decimal list-inside space-y-1.5 text-sm text-slate-600">
                    {problem.strategy.map((step, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Key Learning Points */}
              {problem.keyLearningPoints && problem.keyLearningPoints.length > 0 && (
                <div className="p-4 rounded-xl border border-slate-200 bg-white">
                  <h3 className="text-sm font-semibold text-slate-900 mb-2">
                    Key Learning Points & Patterns
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {problem.keyLearningPoints.map((pt, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100"
                      >
                        {pt}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Edge Cases */}
              {problem.edgeCases && problem.edgeCases.length > 0 && (
                <div className="p-4 rounded-xl border border-slate-200 bg-white">
                  <h3 className="text-sm font-semibold text-slate-900 mb-2">
                    Crucial Edge Cases
                  </h3>
                  <ul className="list-disc list-inside space-y-1 text-sm text-slate-600">
                    {problem.edgeCases.map((ec, idx) => (
                      <li key={idx}>{ec}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: Problem Statement */}
          {activeTab === 'statement' && (
            <div className="space-y-4">
              <div className="prose prose-slate max-w-none text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                {problem.description || problem.summary || 'No description available.'}
              </div>

              {/* Examples */}
              {Array.isArray(problem.examples) && problem.examples.length > 0 && (
                <div className="space-y-3 mt-4">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Examples
                  </h4>
                  {problem.examples.map((ex: any, idx: number) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-mono space-y-1.5"
                    >
                      <div>
                        <strong className="text-slate-600">Input: </strong>
                        <span className="text-slate-800">{ex.input}</span>
                      </div>
                      <div>
                        <strong className="text-slate-600">Output: </strong>
                        <span className="text-slate-800">{ex.output}</span>
                      </div>
                      {ex.explanation && (
                        <div className="font-sans text-slate-500 mt-1">
                          <strong>Explanation: </strong>
                          <span>{ex.explanation}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: Multi-Language Solutions */}
          {activeTab === 'languages' && multiLangSolutions && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                {(['cpp', 'python', 'typescript', 'java'] as const).map((lang) => {
                  const hasCode = !!multiLangSolutions[lang];
                  if (!hasCode) return null;
                  return (
                    <button
                      key={lang}
                      onClick={() => setSelectedLang(lang)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                        selectedLang === lang
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {lang.toUpperCase()}
                    </button>
                  );
                })}
              </div>

              <div className="relative rounded-xl border border-slate-200 bg-slate-950 text-slate-100 p-4 font-mono text-xs overflow-x-auto leading-relaxed">
                <pre>{multiLangSolutions[selectedLang] || '// No solution available for this language'}</pre>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs text-slate-500">
          <span>LeetCode ID: #{problem.leetcodeId}</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
