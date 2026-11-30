'use client';

import React, { useState } from 'react';
import { Problem, Difficulty } from '@/lib/types';
import { getFlashcardStatement, toFlashcard, FlashcardData } from '@/lib/flashcards';
import {
  Eye,
  Brain,
  Sparkles,
  Clock,
  Code2,
  Zap,
  ListOrdered,
  Tag,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
} from 'lucide-react';
import { problemStore } from '@/lib/store';
import { isCodeStub, isSyntheticHallucinatedCode } from '@/lib/problemLibrary';

interface FlashcardProps {
  problem?: Problem;
  flashcard?: FlashcardData;
  onRating?: (quality: number) => void;
  showRatingControls?: boolean;
}

export const Flashcard: React.FC<FlashcardProps> = ({
  problem,
  flashcard,
  onRating,
  showRatingControls = true,
}) => {
  const [isRevealed, setIsRevealed] = useState(false);
  const [activeTab, setActiveTab] = useState<'intuition' | 'strategy' | 'complexity' | 'code' | 'edgeCases'>('intuition');
  const [codeLanguage, setCodeLanguage] = useState<'cpp' | 'python' | 'typescript' | 'java'>('cpp');
  const [reExplaining, setReExplaining] = useState(false);
  const [reExplainMsg, setReExplainMsg] = useState('');
  const [overrideExplanation, setOverrideExplanation] = useState<Partial<FlashcardData> | null>(null);

  React.useEffect(() => {
    if (problem?.language) {
      const l = problem.language.toLowerCase();
      if (l.includes('py')) setCodeLanguage('python');
      else if (l.includes('ts') || l.includes('js')) setCodeLanguage('typescript');
      else if (l.includes('java')) setCodeLanguage('java');
      else setCodeLanguage('cpp');
    }
  }, [problem?.language]);

  const baseCardData: FlashcardData | null = flashcard || (problem ? toFlashcard(problem) : null);
  const cardData = overrideExplanation && baseCardData ? { ...baseCardData, ...overrideExplanation } : baseCardData;

  const handleReExplain = async () => {
    if (reExplaining || !cardData) return;
    setReExplaining(true);
    setReExplainMsg('Regenerating explanation…');

    try {
      const codeToExplain = cardData.solutionCode[codeLanguage] || cardData.code || '';
      const probId = problem?.id || String(cardData.leetcodeId);
      const res = await fetch('/api/ai/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: probId,
          title: cardData.title,
          problemId: cardData.leetcodeId,
          difficulty: cardData.difficulty,
          code: codeToExplain,
          language: codeLanguage,
          description: cardData.statement || '',
          slug: problem?.slug,
          topics: problem?.topics,
          pattern: cardData.pattern,
          save: true,
        }),
      });

      const json = await res.json();
      if (json.success && json.data) {
        const d = json.data;
        const updatedFields: Partial<FlashcardData> = {
          intuition: d.intuition || cardData.intuition,
          strategy: Array.isArray(d.strategy) && d.strategy.length > 0 ? d.strategy : cardData.strategy,
          timeComplexity: d.timeComplexity || cardData.timeComplexity,
          spaceComplexity: d.spaceComplexity || cardData.spaceComplexity,
          edgeCases: Array.isArray(d.edgeCases) && d.edgeCases.length > 0 ? d.edgeCases : cardData.edgeCases,
        };
        setOverrideExplanation(updatedFields);

        if (problem) {
          problemStore.updateProblem(problem.id, {
            ...problem,
            ...d,
            isCustomExplanation: true,
            aiExplained: true,
          });
        }
        setReExplainMsg('✓ Saved permanently!');
        setTimeout(() => setReExplainMsg(''), 4000);
      } else {
        setReExplainMsg(json.error || 'AI regeneration failed.');
        setTimeout(() => setReExplainMsg(''), 5000);
      }
    } catch {
      setReExplainMsg('Network error. Try again.');
      setTimeout(() => setReExplainMsg(''), 5000);
    } finally {
      setReExplaining(false);
    }
  };

  if (!cardData) {
    return (
      <div className="glass-card rounded-2xl p-8 text-center border border-white/10">
        <p className="text-gray-400">No flashcard data available.</p>
      </div>
    );
  }

  const getDifficultyBadge = (diff: string) => {
    switch (diff.toUpperCase()) {
      case 'EASY':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'MEDIUM':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'HARD':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
    }
  };

  const getDifficultyGlow = (diff: string) => {
    switch (diff.toUpperCase()) {
      case 'EASY':   return 'card-glow-easy';
      case 'MEDIUM': return 'card-glow-medium';
      case 'HARD':   return 'card-glow-hard';
      default:       return '';
    }
  };

  const rawLang = (problem?.language || '').toLowerCase();
  const probLangKey = rawLang.includes('py') ? 'python' : rawLang.includes('ts') || rawLang.includes('js') ? 'typescript' : rawLang.includes('java') ? 'java' : 'cpp';
  const isUserSubmittedLang = probLangKey === codeLanguage && Boolean(cardData.code && cardData.code.trim().length > 10 && !isCodeStub(cardData.code) && !isSyntheticHallucinatedCode(cardData.code));

  const codeText = (() => {
    if (codeLanguage === probLangKey) {
      if (isUserSubmittedLang) return cardData.code;
      return `// No ${codeLanguage.toUpperCase()} submission code synced yet for this problem.\n// To sync your accepted code, visit your submission on LeetCode with the CodeRecall Extension active.`;
    }

    const solForLang = cardData.solutionCode?.[codeLanguage];
    if (solForLang && !isCodeStub(solForLang) && !isSyntheticHallucinatedCode(solForLang)) {
      return solForLang;
    }

    return `// Reference solution for ${codeLanguage.toUpperCase()} is being prepared.\n// Your accepted code was submitted in ${probLangKey.toUpperCase()}. Switch to the ${probLangKey.toUpperCase()} tab to view it.`;
  })();

  return (
    <div className={`glass-card rounded-2xl p-6 shadow-2xl flex flex-col border border-slate-800/80 bg-slate-900/60 backdrop-blur-xl transition-shadow duration-500 ${getDifficultyGlow(cardData.difficulty)}`}>
      {/* Header Info */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm font-bold text-gray-400 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
            #{String(cardData.leetcodeId).padStart(4, '0')}
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">{cardData.title}</h2>
        </div>

        <div className="flex items-center gap-2">
          <span className={`px-2.5 py-1 text-xs font-bold rounded-lg border ${getDifficultyBadge(cardData.difficulty)}`}>
            {cardData.difficulty}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-lg font-mono">
            <Tag className="w-3 h-3 text-indigo-400" />
            #{cardData.pattern}
          </span>
        </div>
      </div>

      {/* Guaranteed Non-Empty Statement */}
      <div className="mb-6 bg-slate-950/60 border border-white/5 rounded-xl p-4">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span>Problem Statement & Context</span>
        </h3>
        <div className="text-sm text-slate-200 leading-relaxed font-sans whitespace-pre-wrap space-y-3">
          {cardData.statement}
        </div>
      </div>

      {/* Active Recall Challenge */}
      <div className="relative my-2 flex-1 flex flex-col">
        {!isRevealed ? (
          <div className="relative rounded-xl border border-purple-500/30 p-8 flex flex-col items-center justify-center text-center bg-slate-950/80 overflow-hidden min-h-[220px]">
            <div className="absolute inset-0 blur-solution opacity-15 p-6 text-left font-mono text-xs pointer-events-none">
              <p>{cardData.intuition}</p>
            </div>

            <div className="relative z-10 max-w-md">
              <div className="w-12 h-12 rounded-full bg-purple-500/20 text-purple-400 border border-purple-500/30 flex items-center justify-center mx-auto mb-3 animate-pulse">
                <Brain className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-white mb-1">Active Recall Challenge</h4>
              <p className="text-xs text-gray-300 mb-5">
                Mentally reconstruct the invariant logic and data structures for <br />
                <span className="text-purple-300 font-medium">"{cardData.pattern}"</span> pattern.
              </p>
              <button
                onClick={() => setIsRevealed(true)}
                className="w-full py-2.5 px-5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 text-white font-bold text-sm shadow-xl shadow-purple-600/25 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                <Eye className="w-4 h-4" />
                <span>Reveal AI Solution Breakdown</span>
              </button>

              <button
                onClick={handleReExplain}
                disabled={reExplaining}
                className="mt-2.5 w-full py-1.5 px-3 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-xs font-semibold border border-white/10 transition-all flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                <RefreshCw className={`w-3 h-3 ${reExplaining ? 'animate-spin' : ''}`} />
                <span>{reExplaining ? 'Regenerating…' : '✨ Re-explain with Gemini AI'}</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-white/10 bg-slate-950/80 p-5 space-y-4 animate-card-flip-in flex-1">
            {/* 🌟 Re-explain action bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
              <button
                onClick={handleReExplain}
                disabled={reExplaining}
                className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-300 hover:text-white border border-indigo-500/30 text-xs font-bold transition-all active:scale-95 disabled:opacity-50"
              >
                <RefreshCw className={`w-3 h-3 ${reExplaining ? 'animate-spin' : ''}`} />
                <span>{reExplaining ? 'Regenerating explanation…' : '✨ Re-explain with Gemini AI'}</span>
              </button>
              {reExplainMsg && (
                <span className="text-xs font-mono font-medium text-emerald-300 animate-fade-in-up">
                  {reExplainMsg}
                </span>
              )}
            </div>

            {/* Solution Tabs */}
            <div className="flex items-center gap-1.5 border-b border-white/10 pb-3 overflow-x-auto">
              <button
                onClick={() => setActiveTab('intuition')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all ${
                  activeTab === 'intuition' ? 'bg-purple-600 text-white shadow-md' : 'text-gray-400 hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Aha! Intuition</span>
              </button>

              <button
                onClick={() => setActiveTab('strategy')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all ${
                  activeTab === 'strategy' ? 'bg-purple-600 text-white shadow-md' : 'text-gray-400 hover:text-white'
                }`}
              >
                <ListOrdered className="w-3.5 h-3.5" />
                <span>Strategy</span>
              </button>

              <button
                onClick={() => setActiveTab('complexity')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all ${
                  activeTab === 'complexity' ? 'bg-purple-600 text-white shadow-md' : 'text-gray-400 hover:text-white'
                }`}
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Complexity</span>
              </button>

              <button
                onClick={() => setActiveTab('code')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all ${
                  activeTab === 'code' ? 'bg-purple-600 text-white shadow-md' : 'text-gray-400 hover:text-white'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Optimal Code</span>
              </button>
            </div>

            {/* Tab Contents */}
            <div className="pt-2 text-xs leading-relaxed text-gray-200">
              {activeTab === 'intuition' && (
                <div className="space-y-2">
                  <h4 className="font-bold text-purple-300 text-sm">Key Aha! Intuition</h4>
                  <p className="text-gray-300 font-sans">{cardData.intuition}</p>
                </div>
              )}

              {activeTab === 'strategy' && (
                <div className="space-y-2">
                  <h4 className="font-bold text-purple-300 text-sm">Step-by-Step Strategy</h4>
                  <ul className="space-y-1.5 list-disc list-inside text-gray-300 font-sans">
                    {cardData.strategy.map((st, i) => (
                      <li key={i}>{st.replace(/^(\d+\.\s*)+/, '')}</li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'complexity' && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                    <span className="text-[10px] text-gray-400 uppercase font-bold">Time Complexity</span>
                    <p className="font-mono font-bold text-emerald-400 text-sm mt-1">{cardData.timeComplexity}</p>
                  </div>
                  <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                    <span className="text-[10px] text-gray-400 uppercase font-bold">Space Complexity</span>
                    <p className="font-mono font-bold text-cyan-400 text-sm mt-1">{cardData.spaceComplexity}</p>
                  </div>
                </div>
              )}

              {activeTab === 'code' && (
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex gap-1.5">
                      {(['cpp', 'python', 'typescript', 'java'] as const).map((lang) => {
                        const isUserLang = lang === probLangKey;
                        return (
                          <button
                            key={lang}
                            onClick={() => setCodeLanguage(lang)}
                            className={`px-2 py-0.5 text-[10px] font-mono font-bold rounded uppercase flex items-center gap-1 ${
                              codeLanguage === lang
                                ? 'bg-purple-600 text-white'
                                : 'bg-white/5 text-gray-400 hover:text-white'
                            }`}
                          >
                            <span>{lang}</span>
                            {isUserLang && (
                              <span className="text-[8px] font-sans px-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                                Submitted
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {isUserSubmittedLang ? (
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded font-bold">
                        ✓ Your LeetCode Submission
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono text-purple-300 bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded">
                        Verified Algorithm
                      </span>
                    )}
                  </div>
                  <div className="bg-slate-950 p-3 rounded-xl border border-white/10 font-mono text-xs text-purple-200 overflow-x-auto max-h-60">
                    <pre>{codeText}</pre>
                  </div>
                </div>
              )}
            </div>

            {/* SM-2 Quality Rating Controls */}
            {showRatingControls && onRating && (
              <div className="pt-4 border-t border-white/10 flex flex-col items-center gap-3 w-full">
                <div className="flex items-center justify-between w-full text-xs">
                  <span className="text-slate-400 font-medium">Rate your recall accuracy (SM-2):</span>
                  <span className="text-[10px] text-slate-500 font-mono hidden sm:inline">Press 1-4 or click</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full">
                  <button
                    onClick={() => onRating(1)}
                    className="relative py-3.5 sm:py-2.5 px-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/25 text-rose-300 hover:text-white border border-rose-500/30 hover:border-rose-500/60 shadow-[0_0_12px_rgba(244,63,94,0.15)] text-xs font-bold transition-all flex flex-col items-center gap-0.5 active:scale-95 touch-manipulation"
                  >
                    <span className="absolute top-1 right-1.5 text-[9px] font-mono font-bold bg-rose-500/20 text-rose-300 px-1 rounded border border-rose-500/30 hidden sm:inline">1</span>
                    <span>Again</span>
                    <span className="text-[9px] text-rose-300/70 font-mono">&lt; 1 Day</span>
                  </button>
                  <button
                    onClick={() => onRating(3)}
                    className="relative py-3.5 sm:py-2.5 px-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/25 text-amber-300 hover:text-white border border-amber-500/30 hover:border-amber-500/60 shadow-[0_0_12px_rgba(245,158,11,0.15)] text-xs font-bold transition-all flex flex-col items-center gap-0.5 active:scale-95 touch-manipulation"
                  >
                    <span className="absolute top-1 right-1.5 text-[9px] font-mono font-bold bg-amber-500/20 text-amber-300 px-1 rounded border border-amber-500/30 hidden sm:inline">2</span>
                    <span>Hard</span>
                    <span className="text-[9px] text-amber-300/70 font-mono">3 Days</span>
                  </button>
                  <button
                    onClick={() => onRating(4)}
                    className="relative py-3.5 sm:py-2.5 px-3 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/25 text-indigo-300 hover:text-white border border-indigo-500/30 hover:border-indigo-500/60 shadow-[0_0_12px_rgba(99,102,241,0.15)] text-xs font-bold transition-all flex flex-col items-center gap-0.5 active:scale-95 touch-manipulation"
                  >
                    <span className="absolute top-1 right-1.5 text-[9px] font-mono font-bold bg-indigo-500/20 text-indigo-300 px-1 rounded border border-indigo-500/30 hidden sm:inline">3</span>
                    <span>Good</span>
                    <span className="text-[9px] text-indigo-300/70 font-mono">6 Days</span>
                  </button>
                  <button
                    onClick={() => onRating(5)}
                    className="relative py-3.5 sm:py-2.5 px-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/25 text-emerald-300 hover:text-white border border-emerald-500/30 hover:border-emerald-500/60 shadow-[0_0_12px_rgba(16,185,129,0.15)] text-xs font-bold transition-all flex flex-col items-center gap-0.5 active:scale-95 touch-manipulation"
                  >
                    <span className="absolute top-1 right-1.5 text-[9px] font-mono font-bold bg-emerald-500/20 text-emerald-300 px-1 rounded border border-emerald-500/30 hidden sm:inline">4</span>
                    <span>Easy</span>
                    <span className="text-[9px] text-emerald-300/70 font-mono">12+ Days</span>
                  </button>
                </div>
              </div>
            )}

          </div>
        )}
      </div>
    </div>
  );
};
