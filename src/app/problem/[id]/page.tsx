'use client';

export const dynamic = 'force-dynamic';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { problemStore } from '@/lib/store';
import { Problem, Difficulty } from '@/lib/types';
import { formatNextReviewRelative } from '@/lib/sm2';
import { stripHtml, formatDryRunSteps } from '@/lib/leetcode';
import { enhanceProblemWithKnownSolution, isCodeStub, isSyntheticHallucinatedCode, isTextStub } from '@/lib/problemLibrary';
import {
  ArrowLeft,
  BookOpen,
  Tag,
  Clock,
  Sparkles,
  ListOrdered,
  Zap,
  Code2,
  AlertTriangle,
  RefreshCw,
  Edit2,
  Check,
} from 'lucide-react';

export default function ProblemDetailPage() {
  const params = useParams();
  const rawId = params?.id;
  const id = Array.isArray(rawId) ? rawId[0] : (rawId as string) || '';

  const [problem, setProblem] = useState<Problem | undefined>(undefined);
  const [codeLanguage, setCodeLanguage] = useState<'cpp' | 'python' | 'typescript' | 'java'>('cpp');
  const [reExplaining, setReExplaining] = useState(false);
  const [reExplainMsg, setReExplainMsg] = useState('');

  useEffect(() => {
    if (!id) return;
    fetch(`/api/problems/${id}`)
      .then((r) => r.json())
      .then((json) => {
        if (json.success && json.data) {
          setProblem(json.data);
          const lang = (json.data.language || 'cpp').toLowerCase();
          if (lang === 'cpp' || lang === 'c++') setCodeLanguage('cpp');
          else if (lang === 'python' || lang === 'py') setCodeLanguage('python');
          else if (lang === 'typescript' || lang === 'ts' || lang === 'js') setCodeLanguage('typescript');
          else if (lang === 'java') setCodeLanguage('java');
        }
      })
      .catch(() => setProblem(problemStore.getProblem(id)));
  }, [id]);

  const handleReExplain = async () => {
    if (!problem || reExplaining) return;
    setReExplaining(true);
    setReExplainMsg('Regenerating explanation with Gemini AI…');

    try {
      const codeToExplain = getDisplayCode(codeLanguage) || problem.code || '';
      const res = await fetch('/api/ai/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: problem.id,
          title: problem.title,
          problemId: problem.leetcodeId,
          difficulty: problem.difficulty,
          code: codeToExplain,
          language: problem.language || codeLanguage,
          description: problem.description || '',
          slug: problem.slug,
          topics: problem.topics,
          pattern: problem.pattern,
          save: true,
        }),
      });

      const json = await res.json();
      if (json.success && json.data) {
        const d = json.data;
        const updatedProblem: Problem = {
          ...problem,
          intuition: d.intuition || problem.intuition,
          bruteForce: d.bruteForce || problem.bruteForce,
          betterApproach: d.betterApproach || problem.betterApproach,
          optimalSolution: d.optimalSolution || problem.optimalSolution,
          dryRun: d.dryRun || problem.dryRun,
          strategy: Array.isArray(d.strategy) && d.strategy.length > 0 ? d.strategy : problem.strategy,
          timeComplexity: d.timeComplexity || problem.timeComplexity,
          spaceComplexity: d.spaceComplexity || problem.spaceComplexity,
          edgeCases: Array.isArray(d.edgeCases) && d.edgeCases.length > 0 ? d.edgeCases : problem.edgeCases,
          commonMistakes: Array.isArray(d.commonMistakes) && d.commonMistakes.length > 0 ? d.commonMistakes : problem.commonMistakes,
          keyLearningPoints: Array.isArray(d.keyLearningPoints) && d.keyLearningPoints.length > 0 ? d.keyLearningPoints : problem.keyLearningPoints,
          patternRecognition: d.patternRecognition || problem.patternRecognition,
          interviewDiscussion: d.interviewDiscussion || problem.interviewDiscussion,
          isCustomExplanation: true,
          aiExplained: true,
        };

        setProblem(updatedProblem);
        problemStore.updateProblem(problem.id, updatedProblem);
        setReExplainMsg('✓ Explanation regenerated and saved permanently!');
        setTimeout(() => setReExplainMsg(''), 4000);
      } else {
        setReExplainMsg(json.error || 'AI regeneration failed.');
        setTimeout(() => setReExplainMsg(''), 5000);
      }
    } catch {
      setReExplainMsg('Network error. Check connection and try again.');
      setTimeout(() => setReExplainMsg(''), 5000);
    } finally {
      setReExplaining(false);
    }
  };

  if (!problem) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-950">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
          <h2 className="text-xl font-bold text-white mb-2">Problem Not Found</h2>
          <p className="text-gray-400 mb-4">The problem with ID "{id}" could not be located.</p>
          <Link href="/" className="px-4 py-2 bg-purple-600 text-white font-semibold rounded-lg">
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const getDifficultyBadge = (diff: Difficulty) => {
    switch (diff) {
      case 'EASY':
        return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40';
      case 'MEDIUM':
        return 'bg-amber-500/20 text-amber-400 border-amber-500/40';
      case 'HARD':
        return 'bg-rose-500/20 text-rose-400 border-rose-500/40';
    }
  };

  const rawLang = (problem.language || 'cpp').toLowerCase();
  const probLangKey = rawLang.includes('py') ? 'python' : rawLang.includes('ts') || rawLang.includes('js') ? 'typescript' : rawLang.includes('java') ? 'java' : 'cpp';
  const isUserSubmittedLang = probLangKey === codeLanguage && Boolean(problem.code && !isCodeStub(problem.code) && !isSyntheticHallucinatedCode(problem.code));

  const [isEditingCode, setIsEditingCode] = useState(false);
  const [editedCode, setEditedCode] = useState('');
  const [isSavingCode, setIsSavingCode] = useState(false);

  const handleSaveCode = async () => {
    if (!problem || !editedCode.trim()) return;
    setIsSavingCode(true);
    try {
      const res = await fetch('/api/problems', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: problem.id,
          leetcodeId: problem.leetcodeId,
          title: problem.title,
          slug: problem.slug,
          difficulty: problem.difficulty,
          code: editedCode.trim(),
          language: codeLanguage,
          solutionCode: {
            ...(typeof problem.solutionCode === 'object' ? problem.solutionCode : {}),
            [codeLanguage]: editedCode.trim(),
          },
        }),
      });
      const json = await res.json();
      if (json.success && json.data) {
        setProblem(json.data);
      }
      setIsEditingCode(false);
    } catch (err) {
      console.error('Failed to save code:', err);
    } finally {
      setIsSavingCode(false);
    }
  };

  const getDisplayCode = (selectedLang: string): string => {
    const key = selectedLang === 'cpp' || selectedLang === 'c++' ? 'cpp' : selectedLang === 'ts' || selectedLang === 'js' ? 'typescript' : selectedLang === 'py' ? 'python' : selectedLang;

    // Priority 1: User's own submitted code for their submission language
    if (probLangKey === key && problem.code && !isCodeStub(problem.code) && !isSyntheticHallucinatedCode(problem.code)) {
      return problem.code;
    }

    // Priority 2: solutionCode map (for reference languages or verified solutions)
    if (problem.solutionCode && typeof problem.solutionCode === 'object') {
      const sol = problem.solutionCode as Record<string, string>;
      const codeStr = sol[key] || sol.cpp;
      if (typeof codeStr === 'string' && codeStr.trim().length > 10 && !isCodeStub(codeStr) && !isSyntheticHallucinatedCode(codeStr)) {
        return codeStr;
      }
    }

    // Priority 3: Any user submitted code
    if (problem.code && !isCodeStub(problem.code) && !isSyntheticHallucinatedCode(problem.code)) {
      return problem.code;
    }

    return `// Source code not yet retrieved from LeetCode.
// Solved in: ${(problem.language || 'C++').toUpperCase()}${problem.runtime ? ` (Runtime: ${problem.runtime})` : ''}
//
// To store your solution:
// 1. Visit this submission on LeetCode with the CodeRecall extension active, or
// 2. Click "Edit Source Code" above to paste your LeetCode submission directly.`;
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-white transition-colors bg-white/5 px-3 py-1.5 rounded-lg border border-white/10"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </Link>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={handleReExplain}
              disabled={reExplaining}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-lg shadow-purple-600/30 transition-all active:scale-95 disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${reExplaining ? 'animate-spin' : ''}`} />
              <span>{reExplaining ? 'Regenerating…' : '✨ Re-explain with Gemini AI'}</span>
            </button>

            <Link
              href={`/review?id=${problem.id}`}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-600/30 transition-all active:scale-95"
            >
              <BookOpen className="w-4 h-4" />
              <span>Start Recall</span>
            </Link>
          </div>
        </div>

        {reExplainMsg && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-bold animate-fade-in-up">
            {reExplainMsg}
          </div>
        )}

        {/* Header Information */}
        <div className="glass-card rounded-2xl p-6 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm font-bold text-gray-400 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
                #{problem.leetcodeId}
              </span>
              <h1 className="text-3xl font-black text-white tracking-tight">{problem.title}</h1>
            </div>

            <div className="flex items-center gap-2">
              <span className={`px-3 py-1 text-xs font-bold rounded-lg border ${getDifficultyBadge(problem.difficulty)}`}>
                {problem.difficulty}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-lg">
                <Tag className="w-3.5 h-3.5" />
                {problem.pattern}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-purple-300 bg-purple-500/10 border border-purple-500/20 px-3 py-1 rounded-lg">
                <Clock className="w-3.5 h-3.5" />
                Next Review: {formatNextReviewRelative(problem.nextReview)}
              </span>
            </div>
          </div>

          <div className="text-sm text-gray-300 leading-relaxed font-sans whitespace-pre-wrap space-y-3">
            {stripHtml(problem.description || problem.summary)}
          </div>
        </div>

        {/* Mandatory Deep Breakdown Sections */}
        <div className="space-y-6">
          {/* Section 1: Core Intuition */}
          <div className="glass-card rounded-2xl p-6 border-purple-500/30">
            <h3 className="text-sm font-bold text-purple-300 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <span>1. Core "Aha!" Intuition</span>
            </h3>
            <p className="text-sm text-purple-100 leading-relaxed font-sans">{problem.intuition}</p>
          </div>

          {/* Section 2: Brute Force Contrast (Only if available) */}
          {problem.bruteForce && !isTextStub(problem.bruteForce) && (
            <div className="glass-card rounded-2xl p-6 border-amber-500/20">
              <h3 className="text-sm font-bold text-amber-300 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-400" />
                <span>2. Brute Force vs Optimal Contrast</span>
              </h3>
              <p className="text-sm text-gray-200 leading-relaxed">{problem.bruteForce}</p>
            </div>
          )}

          {/* Better Approach (Only if available) */}
          {problem.betterApproach && !isTextStub(problem.betterApproach) && (
            <div className="glass-card rounded-2xl p-6 border-cyan-500/20">
              <h3 className="text-sm font-bold text-cyan-300 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Zap className="w-5 h-5 text-cyan-400" />
                <span>Better Approach Optimization</span>
              </h3>
              <p className="text-sm text-gray-200 leading-relaxed">{problem.betterApproach}</p>
            </div>
          )}

          {/* Section 3: Step-by-Step Execution Strategy */}
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-3 flex items-center gap-2">
              <ListOrdered className="w-5 h-5 text-indigo-400" />
              <span>3. Step-by-Step Execution Strategy</span>
            </h3>
            <ol className="list-decimal list-inside space-y-2.5 text-sm text-gray-200">
              {problem.strategy.map((step, idx) => (
                <li key={idx} className="bg-white/5 p-3 rounded-xl border border-white/5 leading-relaxed">
                  <span className="break-words">{step.replace(/^(\d+\.\s*)+/, '')}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Section 4: Dry Run Execution */}
          {problem.dryRun && (
            <div className="glass-card rounded-2xl p-6 border-cyan-500/30">
              <h3 className="text-sm font-bold text-cyan-300 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Zap className="w-5 h-5 text-cyan-400" />
                <span>4. Step-by-Step State Dry Run</span>
              </h3>
              <div className="text-xs text-cyan-100 leading-relaxed font-mono bg-slate-950/80 p-4 rounded-xl border border-cyan-500/30 whitespace-pre-wrap space-y-1">
                {formatDryRunSteps(problem.dryRun)}
              </div>
            </div>
          )}

          {/* Section 5: Time & Space Complexity */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="glass-card rounded-2xl p-6 border-emerald-500/20">
              <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Zap className="w-5 h-5" />
                <span>5. Time Complexity</span>
              </h3>
              <p className="text-sm font-medium text-white">{problem.timeComplexity}</p>
            </div>

            <div className="glass-card rounded-2xl p-6 border-cyan-500/20">
              <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Zap className="w-5 h-5" />
                <span>6. Space Complexity</span>
              </h3>
              <p className="text-sm font-medium text-white">{problem.spaceComplexity}</p>
            </div>
          </div>

          {/* Section 6: Optimal Code Implementation */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2">
                <Code2 className="w-5 h-5 text-cyan-400" />
                <span>7. Source Code & Implementation</span>
              </h3>

              <div className="flex items-center gap-2 flex-wrap">
                <div className="flex items-center gap-1 font-mono text-[11px] overflow-x-auto bg-slate-900/80 p-1 rounded-xl border border-white/10">
                  {(['cpp', 'python', 'typescript', 'java'] as const).map((lang) => {
                    const isUserLang = lang === probLangKey;
                    return (
                      <button
                        key={lang}
                        onClick={() => setCodeLanguage(lang)}
                        className={`px-2.5 py-1 rounded-lg uppercase transition-all font-bold flex items-center gap-1 ${
                          codeLanguage === lang
                            ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/40'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <span>{lang === 'cpp' ? 'C++' : lang === 'typescript' ? 'TS/JS' : lang}</span>
                        {isUserLang && (
                          <span className="text-[9px] font-sans px-1 py-0.2 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                            Submitted
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      if (!isEditingCode) {
                        const current = getDisplayCode(codeLanguage);
                        setEditedCode(current.startsWith('// Source code not yet') ? '' : current);
                      }
                      setIsEditingCode(!isEditingCode);
                    }}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-lg border text-xs transition-all active:scale-95 ${
                      isEditingCode
                        ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/40'
                        : 'bg-white/[0.06] hover:bg-white/[0.12] border-white/[0.08] text-slate-200'
                    }`}
                  >
                    <Edit2 className="w-3.5 h-3.5 text-indigo-400" />
                    <span className="text-[11px] font-medium">{isEditingCode ? 'Close Editor' : 'Edit Source Code'}</span>
                  </button>

                  {isUserSubmittedLang ? (
                    <span className="px-2.5 py-1 text-xs font-mono font-bold rounded-md bg-emerald-600/20 text-emerald-300 border border-emerald-500/40">
                      ✓ Your LeetCode Submission
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 text-xs font-mono font-bold rounded-md bg-purple-600/30 text-purple-200 border border-purple-500/40">
                      Verified Algorithm
                    </span>
                  )}
                </div>
              </div>
            </div>

            {isEditingCode ? (
              <div className="flex flex-col gap-2 p-1">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Paste your accepted LeetCode submission ({codeLanguage.toUpperCase()}):</span>
                  <span className="text-[10px] text-emerald-400">Will be saved permanently</span>
                </div>
                <textarea
                  value={editedCode}
                  onChange={(e) => setEditedCode(e.target.value)}
                  placeholder={`Paste your accepted ${codeLanguage.toUpperCase()} code here...`}
                  className="w-full min-h-[260px] p-4 rounded-xl bg-slate-950 border border-indigo-500/40 font-mono text-xs text-emerald-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    onClick={() => setIsEditingCode(false)}
                    className="px-4 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs text-white"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSaveCode}
                    disabled={isSavingCode || !editedCode.trim()}
                    className="px-5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs text-white font-bold disabled:opacity-50 flex items-center gap-1.5 shadow-lg shadow-emerald-600/30"
                  >
                    {isSavingCode ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Check className="w-3 h-3" />}
                    <span>{isSavingCode ? 'Saving…' : 'Save Source Code'}</span>
                  </button>
                </div>
              </div>
            ) : (
              <pre className="bg-slate-950 p-4 rounded-xl font-mono text-xs text-purple-200 overflow-x-auto border border-white/10">
                <code>{getDisplayCode(codeLanguage)}</code>
              </pre>
            )}
          </div>

          {/* Section 7: Edge Cases & Flaws */}
          <div className="glass-card rounded-2xl p-6 border-rose-500/30">
            <h3 className="text-sm font-bold text-rose-300 uppercase tracking-wider mb-3 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-rose-400" />
              <span>8. Edge Cases & Pitfalls</span>
            </h3>
            <ul className="list-disc list-inside space-y-2 text-sm text-gray-300">
              {problem.edgeCases.map((ec, idx) => (
                <li key={idx} className="bg-rose-500/10 p-3 rounded-xl border border-rose-500/20">
                  {ec}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
