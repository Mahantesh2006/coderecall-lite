'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Problem, Difficulty } from '@/lib/types';
import { formatNextReviewRelative } from '@/lib/sm2';
import { enhanceProblemWithKnownSolution, isCodeStub, isSyntheticHallucinatedCode } from '@/lib/problemLibrary';
import { getFlashcardStatement, isMeaningfulStatement } from '@/lib/flashcards';
import { problemStore } from '@/lib/store';
import { stripHtml, formatDryRunSteps, formatLatexMath } from '@/lib/leetcode';
import { ProblemChat } from './ProblemChat';
import {
  X,
  Sparkles,
  BookOpen,
  ExternalLink,
  Code2,
  Clock,
  Tag,
  Zap,
  AlertTriangle,
  ListOrdered,
  Layers,
  History,
  TrendingUp,
  Brain,
  MessageSquare,
  Copy,
  Check,
  RefreshCw,
  Activity,
  Edit2,
  Search,
  ChevronRight,
  Filter,
  CheckCircle2,
  Youtube,
  WrapText,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

interface ProblemDetailDrawerProps {
  problem: Problem | null;
  onClose: () => void;
}

export const ProblemDetailDrawer: React.FC<ProblemDetailDrawerProps> = ({ problem, onClose }) => {
  const [activeProblem, setActiveProblem] = useState<Problem | null>(problem);
  const [allVaultProblems, setAllVaultProblems] = useState<Problem[]>([]);
  const [sidebarSearch, setSidebarSearch] = useState('');
  const [sidebarDiff, setSidebarDiff] = useState<'ALL' | 'EASY' | 'MEDIUM' | 'HARD'>('ALL');

  const [activeTab, setActiveTab] = useState<'ai' | 'chat' | 'statement' | 'code' | 'history' | 'vault'>('ai');
  const [codeLang, setCodeLang] = useState<'cpp' | 'python' | 'typescript' | 'java'>('cpp');
  const [isCopied, setIsCopied] = useState(false);
  const [reExplaining, setReExplaining] = useState(false);
  const [reExplainError, setReExplainError] = useState<string | null>(null);
  const [liveExplanation, setLiveExplanation] = useState<Partial<Problem> | null>(null);
  const [isEditingCode, setIsEditingCode] = useState(false);
  const [editedCode, setEditedCode] = useState('');
  const [isSavingCode, setIsSavingCode] = useState(false);
  const [isCodeExpanded, setIsCodeExpanded] = useState(false);
  const [isCodeWrapped, setIsCodeWrapped] = useState(false);
  const [codeFontSize, setCodeFontSize] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('coderecall_code_font_size');
      if (saved) {
        const val = parseFloat(saved);
        if (!isNaN(val) && val >= 10 && val <= 24) return val;
      }
    }
    return 13;
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('coderecall_code_font_size', String(codeFontSize));
      } catch {
        // ignore quota errors
      }
    }
  }, [codeFontSize]);

  // Sync initial problem prop — fired every time the drawer mounts with a new problem
  useEffect(() => {
    setActiveProblem(problem);
    setLiveExplanation(null);
    setReExplainError(null);
    setIsEditingCode(false);
    setActiveTab('ai');
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [problem?.id]);

  // Load vault problems for the right-side list
  useEffect(() => {
    const fetchVaultProblems = async () => {
      let loaded: Problem[] = [];
      try {
        const res = await fetch('/api/problems');
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          loaded = json.data.map(enhanceProblemWithKnownSolution);
        }
      } catch { /* fall through */ }

      const localProbs = problemStore.getProblems().map(enhanceProblemWithKnownSolution);
      const mergedMap = new Map<string, Problem>();

      for (const p of loaded) {
        const key = (p.slug || p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')).toLowerCase().trim();
        mergedMap.set(key, p);
      }
      for (const p of localProbs) {
        const key = (p.slug || p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')).toLowerCase().trim();
        if (!mergedMap.has(key)) {
          mergedMap.set(key, p);
        }
      }

      const list = Array.from(mergedMap.values()).sort((a, b) => (a.leetcodeId || 0) - (b.leetcodeId || 0));
      setAllVaultProblems(list);
    };

    fetchVaultProblems();
  }, [problem?.id]);

  useEffect(() => {
    const target = activeProblem || problem;
    if (target?.language) {
      const lang = target.language.toLowerCase();
      if (lang === 'cpp' || lang === 'c++') setCodeLang('cpp');
      else if (lang === 'python' || lang === 'py') setCodeLang('python');
      else if (lang === 'typescript' || lang === 'ts' || lang === 'js') setCodeLang('typescript');
      else if (lang === 'java') setCodeLang('java');
    }
  }, [activeProblem?.id, problem?.id, problem?.language, activeProblem?.language]);

  const targetProblem = activeProblem || problem;
  if (!targetProblem) return null;

  const rawLang = (targetProblem.language || 'cpp').toLowerCase();
  const probLangKey = rawLang.includes('py') ? 'python' : rawLang.includes('ts') || rawLang.includes('js') ? 'typescript' : rawLang.includes('java') ? 'java' : 'cpp';
  const isUserSubmittedLang = probLangKey === codeLang && Boolean(targetProblem.code && !isCodeStub(targetProblem.code) && !isSyntheticHallucinatedCode(targetProblem.code));

  const handleSaveCode = async () => {
    if (!targetProblem || !editedCode.trim()) return;
    setIsSavingCode(true);
    try {
      const res = await fetch('/api/problems', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: targetProblem.id,
          leetcodeId: targetProblem.leetcodeId,
          title: targetProblem.title,
          slug: targetProblem.slug,
          difficulty: targetProblem.difficulty,
          code: editedCode.trim(),
          language: codeLang,
          solutionCode: {
            ...(typeof targetProblem.solutionCode === 'object' ? targetProblem.solutionCode : {}),
            [codeLang]: editedCode.trim(),
          },
        }),
      });
      const json = await res.json();
      if (json.success && json.data) {
        setActiveProblem(json.data);
      }
      setIsEditingCode(false);
    } catch (err) {
      console.error('Failed to save code:', err);
    } finally {
      setIsSavingCode(false);
    }
  };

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

  const hasUserSubmission = Boolean(
    targetProblem.code &&
    !isCodeStub(targetProblem.code) &&
    !isSyntheticHallucinatedCode(targetProblem.code)
  );

  const getSolutionCodeForLang = (lang: string): string | null => {
    if (!targetProblem.solutionCode || typeof targetProblem.solutionCode !== 'object') return null;
    const sol = targetProblem.solutionCode as Record<string, string>;
    const norm = (lang || '').toLowerCase();
    const key = norm.includes('py') ? 'python' : norm.includes('ts') || norm.includes('js') ? 'typescript' : norm.includes('java') ? 'java' : 'cpp';
    const candidate = sol[key] || sol.cpp;
    if (typeof candidate === 'string' && candidate.trim().length > 10 && !isCodeStub(candidate) && !isSyntheticHallucinatedCode(candidate)) {
      return candidate;
    }
    return null;
  };

  const hasAnyCode = Boolean(hasUserSubmission || getSolutionCodeForLang(codeLang) || getSolutionCodeForLang('cpp'));

  const getDisplayCode = (selectedLang?: string): string => {
    const lang = selectedLang || codeLang;
    const norm = (lang || '').toLowerCase();
    const key = norm.includes('py') ? 'python' : norm.includes('ts') || norm.includes('js') ? 'typescript' : norm.includes('java') ? 'java' : 'cpp';

    // 1. If user submitted code in this language
    if (hasUserSubmission) {
      const userLang = (targetProblem.language || 'cpp').toLowerCase();
      const userKey = userLang.includes('py') ? 'python' : userLang.includes('ts') || userLang.includes('js') ? 'typescript' : userLang.includes('java') ? 'java' : 'cpp';
      if (userKey === key) {
        return targetProblem.code!;
      }
    }

    // 2. Verified solution in this language
    const solCode = getSolutionCodeForLang(key);
    if (solCode) {
      return solCode;
    }

    // 3. Fallback to user submitted code if available in any language
    if (hasUserSubmission) {
      return targetProblem.code!;
    }

    return `// No accepted LeetCode submission found in your vault for #${targetProblem.leetcodeId}: ${targetProblem.title}.
//
// To store your solution:
// 1. Solve this problem on LeetCode with the CodeRecall extension active, or
// 2. Click "Edit Source Code" above to paste your code directly.`;
  };

  /** Trigger a fresh AI explanation using the problem's actual submitted source code */
  const reExplain = async () => {
    if (!targetProblem || reExplaining) return;
    setReExplaining(true);
    setReExplainError(null);

    try {
      const codeToExplain = getDisplayCode(codeLang) || targetProblem.code || '';
      const localApiKey = typeof window !== 'undefined' ? (localStorage.getItem('gemini_api_key') || localStorage.getItem('coderecall_gemini_api_key') || '') : '';
      const res = await fetch('/api/ai/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: targetProblem.id,
          title: targetProblem.title,
          problemId: targetProblem.leetcodeId,
          difficulty: targetProblem.difficulty,
          code: codeToExplain,
          language: targetProblem.language || codeLang,
          description: targetProblem.description || '',
          slug: targetProblem.slug,
          topics: targetProblem.topics,
          pattern: targetProblem.pattern,
          apiKey: localApiKey,
          save: true,
        }),
      });

      const json = await res.json();
      if (json.success && json.data) {
        const d = json.data;
        const updated: Partial<typeof targetProblem> = {
          pattern: (d.pattern && d.pattern !== 'Array' && d.pattern !== 'Algorithm') ? d.pattern : targetProblem.pattern,
          intuition: d.intuition || targetProblem.intuition,
          bruteForce: d.bruteForce || targetProblem.bruteForce,
          betterApproach: d.betterApproach || targetProblem.betterApproach,
          optimalSolution: d.optimalSolution || targetProblem.optimalSolution,
          dryRun: d.dryRun || targetProblem.dryRun,
          strategy: Array.isArray(d.strategy) && d.strategy.length > 0 ? d.strategy : targetProblem.strategy,
          timeComplexity: d.timeComplexity || targetProblem.timeComplexity,
          spaceComplexity: d.spaceComplexity || targetProblem.spaceComplexity,
          edgeCases: Array.isArray(d.edgeCases) && d.edgeCases.length > 0 ? d.edgeCases : targetProblem.edgeCases,
          commonMistakes: Array.isArray(d.commonMistakes) && d.commonMistakes.length > 0 ? d.commonMistakes : targetProblem.commonMistakes,
          keyLearningPoints: Array.isArray(d.keyLearningPoints) && d.keyLearningPoints.length > 0 ? d.keyLearningPoints : targetProblem.keyLearningPoints,
          patternRecognition: d.patternRecognition || targetProblem.patternRecognition,
          interviewDiscussion: d.interviewDiscussion || targetProblem.interviewDiscussion,
          isCustomExplanation: true,
          aiExplained: true,
        };
        setLiveExplanation(updated);
        // Persist to client-side store and local storage permanently
        problemStore.updateProblem(targetProblem.id, updated);

        // Persist to DB directly
        await fetch(`/api/problems/${targetProblem.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...targetProblem, ...updated, isCustomExplanation: true }),
        }).catch(() => {});
      } else {
        setReExplainError(json.error || 'AI explanation failed. Please try again.');
      }
    } catch {
      setReExplainError('Network error. Check your connection and try again.');
    } finally {
      setReExplaining(false);
    }
  };

  // Merge live AI-refreshed explanation over stored problem fields
  const display = liveExplanation ? { ...targetProblem, ...liveExplanation } : targetProblem;

  const filteredSidebarProblems = allVaultProblems.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(sidebarSearch.toLowerCase()) ||
      p.pattern.toLowerCase().includes(sidebarSearch.toLowerCase()) ||
      String(p.leetcodeId).includes(sidebarSearch);
    const matchesDiff = sidebarDiff === 'ALL' || p.difficulty === sidebarDiff;
    return matchesSearch && matchesDiff;
  });

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-3 md:p-4"
      onClick={onClose}
    >

      {/* Dual-Pane Split Layout Container — stopPropagation prevents backdrop close on inner taps */}
      <div
        className="relative w-full max-w-[98vw] sm:max-w-[96vw] h-[96dvh] max-h-[96dvh] bg-[#090b14] border border-white/15 shadow-2xl rounded-2xl md:rounded-3xl flex flex-col lg:flex-row z-10 overflow-hidden animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* LEFT PANE: Selected Problem Breakdown (Full width on Mobile) */}
        <div className="flex-1 w-full lg:w-2/3 xl:w-3/4 h-full flex flex-col lg:border-r border-white/10 overflow-hidden bg-[#090b14]">
          {/* Drawer Header */}
          <div className="p-3.5 sm:p-5 border-b border-white/10 bg-slate-950/90 flex items-start justify-between gap-3 shrink-0">
            <div>
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <span className="font-mono text-xs font-bold text-gray-400 bg-white/5 px-2.5 py-0.5 rounded-md border border-white/10">
                  #{targetProblem.leetcodeId}
                </span>
                <span className={`px-2.5 py-0.5 text-xs font-bold rounded-md border ${getDifficultyBadge(targetProblem.difficulty)}`}>
                  {targetProblem.difficulty}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-0.5 rounded-md">
                  <Tag className="w-3 h-3" />
                  {targetProblem.pattern}
                </span>
              </div>
              <h2 className="text-lg sm:text-2xl font-black text-white tracking-tight leading-snug">{targetProblem.title}</h2>
              {targetProblem.leetcodeUsername && (
                <p className="text-[11px] sm:text-xs text-gray-400 mt-0.5">
                  Solved by <span className="text-purple-300 font-semibold">{targetProblem.leetcodeUsername}</span> • Runtime {targetProblem.runtime || '45 ms'} ({targetProblem.runtimePercentile || 90}% faster)
                </p>
              )}
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap justify-end shrink-0">
              {display.articleUrl && (
                <a
                  href={display.articleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 hover:text-amber-200 border border-amber-500/30 font-bold text-xs transition-all active:scale-95"
                  title="Read Striver's takeUforward Article"
                >
                  <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                  <span className="hidden sm:inline">TUF Article</span>
                </a>
              )}
              {display.youtubeUrl && (
                <a
                  href={display.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 hover:text-rose-200 border border-rose-500/30 font-bold text-xs transition-all active:scale-95"
                  title="Watch Striver's Video Solution"
                >
                  <Youtube className="w-3.5 h-3.5 text-rose-400" />
                  <span className="hidden sm:inline">Video</span>
                </a>
              )}
              {targetProblem.slug && (
                <a
                  href={`https://leetcode.com/problems/${targetProblem.slug}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 font-bold text-xs transition-all active:scale-95"
                  title="Solve on LeetCode"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  <span className="hidden sm:inline">LeetCode</span>
                </a>
              )}
              <Link
                href={`/review?id=${targetProblem.id}`}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-md shadow-purple-600/30 transition-all active:scale-95"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                <span className="hidden sm:inline">Revise Problem</span>
                <span className="sm:hidden">Revise</span>
              </Link>
              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors shrink-0"
                title="Close Drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex items-center gap-2 px-3 sm:px-6 py-2.5 border-b border-white/10 bg-slate-950/60 overflow-x-auto shrink-0 scrollbar-none">
            <button
              onClick={() => setActiveTab('ai')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all shrink-0 ${
                activeTab === 'ai'
                  ? 'bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 text-white shadow-lg shadow-purple-600/30 border border-purple-400/40'
                  : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-300" />
              <span>AI Algorithm Breakdown</span>
            </button>

            <button
              onClick={() => setActiveTab('chat')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all shrink-0 ${
                activeTab === 'chat'
                  ? 'bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 text-white shadow-lg shadow-purple-600/30 border border-purple-400/40'
                  : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5 text-cyan-300" />
              <span>Ask AI Tutor</span>
            </button>

            <button
              onClick={() => setActiveTab('statement')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all shrink-0 ${
                activeTab === 'statement'
                  ? 'bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 text-white shadow-lg shadow-purple-600/30 border border-purple-400/40'
                  : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-indigo-300" />
              <span>Statement</span>
            </button>

            <button
              onClick={() => setActiveTab('code')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all shrink-0 ${
                activeTab === 'code'
                  ? 'bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 text-white shadow-lg shadow-purple-600/30 border border-purple-400/40'
                  : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Code2 className="w-3.5 h-3.5 text-emerald-300" />
              <span>Source Code</span>
            </button>

            <button
              onClick={() => setActiveTab('history')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all shrink-0 ${
                activeTab === 'history'
                  ? 'bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 text-white shadow-lg shadow-purple-600/30 border border-purple-400/40'
                  : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <History className="w-3.5 h-3.5 text-amber-300" />
              <span>Recall History</span>
            </button>

            {/* Mobile-Only Browse Vault Tab */}
            <button
              onClick={() => setActiveTab('vault')}
              className={`lg:hidden px-3.5 py-1.5 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all shrink-0 ${
                activeTab === 'vault'
                  ? 'bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 text-white shadow-lg shadow-purple-600/30 border border-purple-400/40'
                  : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <ListOrdered className="w-3.5 h-3.5 text-purple-300" />
              <span>Browse Vault ({filteredSidebarProblems.length})</span>
            </button>
          </div>

          {/* Drawer Body Content */}
          <div className="flex-1 overflow-y-auto p-3.5 sm:p-6 space-y-6">
            {activeTab === 'vault' && (
              <div className="lg:hidden space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <ListOrdered className="w-4 h-4 text-purple-400" />
                    <span>Problem Library Vault</span>
                  </h3>
                  <span className="text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2 py-0.5 rounded-full">
                    {filteredSidebarProblems.length} Problems
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search title, #ID, or pattern..."
                      value={sidebarSearch}
                      onChange={(e) => setSidebarSearch(e.target.value)}
                      className="w-full bg-slate-900/90 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50"
                    />
                  </div>
                  <div className="flex items-center gap-1 overflow-x-auto text-[10px] font-medium pb-1">
                    {(['ALL', 'EASY', 'MEDIUM', 'HARD'] as const).map((diff) => (
                      <button
                        key={diff}
                        onClick={() => setSidebarDiff(diff)}
                        className={`px-3 py-1.5 rounded-lg transition-all shrink-0 ${
                          sidebarDiff === diff
                            ? 'bg-purple-600/30 text-purple-300 border border-purple-500/40 font-bold'
                            : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                        }`}
                      >
                        {diff}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  {filteredSidebarProblems.map((p) => {
                    const isSelected = targetProblem?.id === p.id || targetProblem?.slug === p.slug;
                    return (
                      <button
                        key={p.id || p.slug}
                        onClick={() => {
                          setActiveProblem(p);
                          setLiveExplanation(null);
                          setReExplainError(null);
                          setActiveTab('ai');
                        }}
                        className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between gap-3 group active:scale-[0.98] ${
                          isSelected
                            ? 'bg-purple-600/25 border-purple-500/50 shadow-md shadow-purple-600/10 text-white'
                            : 'bg-slate-900/50 hover:bg-slate-800/80 border-white/5 text-gray-300 hover:text-white'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                            <span className="font-mono text-[10px] font-bold text-gray-400">
                              #{p.leetcodeId}
                            </span>
                            <span className={`px-1.5 py-0.5 text-[9px] font-bold rounded border ${getDifficultyBadge(p.difficulty)}`}>
                              {p.difficulty}
                            </span>
                            <span className="text-[9px] text-indigo-300 bg-indigo-500/10 px-1.5 py-0.5 rounded truncate max-w-[120px]">
                              {p.pattern}
                            </span>
                          </div>
                          <h4 className="text-xs font-bold truncate group-hover:text-purple-300 transition-colors">
                            {p.title}
                          </h4>
                        </div>
                        <span className="text-[11px] text-indigo-400 font-bold shrink-0">Read →</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            {activeTab === 'chat' && (
              <ProblemChat
                problemId={targetProblem.id}
                problemTitle={targetProblem.title}
                difficulty={targetProblem.difficulty}
                pattern={targetProblem.pattern}
                topics={targetProblem.topics}
                description={targetProblem.description}
                constraints={targetProblem.edgeCases}
                language={targetProblem.language || 'cpp'}
                sourceCode={getDisplayCode(codeLang)}
              />
            )}

            {activeTab === 'ai' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 h-full">
                {/* ── GEMINI AI BREAKDOWN (First on Mobile, Right Column on Desktop) ── */}
                <div className="lg:col-span-6 flex flex-col gap-3 lg:overflow-y-auto pr-0 lg:pr-1 order-1 lg:order-2">
                  {/* Re-explain from source code bar */}
                  <div className="flex items-center justify-between bg-indigo-500/10 border border-indigo-500/20 px-3 py-2 rounded-2xl">
                    <button
                      onClick={reExplain}
                      disabled={reExplaining}
                      className="flex items-center gap-1.5 text-xs font-bold text-indigo-300 hover:text-white transition-colors active:scale-95 disabled:opacity-60"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${reExplaining ? 'animate-spin' : ''}`} />
                      <span>{reExplaining ? 'Regenerating explanation…' : '✨ Re-explain with Gemini AI'}</span>
                    </button>
                    {liveExplanation && !reExplaining && (
                      <span className="text-[11px] text-emerald-400 font-medium font-mono">✓ AI Synced</span>
                    )}
                  </div>

                  {reExplainError && (
                    <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-medium">
                      {reExplainError}
                    </div>
                  )}

                  {/* 1. Core Intuition ("Aha!" Moment) */}
                  <div className="bg-purple-500/10 border border-purple-500/30 rounded-2xl p-4 sm:p-5 shadow-[0_0_15px_rgba(168,85,247,0.1)]">
                    <h4 className="text-xs font-bold text-purple-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                      <span>Problem Intuition</span>
                    </h4>
                    <p className="text-sm text-purple-100 leading-relaxed font-sans">{display.intuition}</p>
                  </div>

                  {/* 2. Step-by-Step Dry Run Execution Trace */}
                  {display.dryRun && (
                    <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-2xl p-4 sm:p-5 shadow-[0_0_15px_rgba(6,182,212,0.1)]">
                      <h4 className="text-xs font-bold text-cyan-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Step-by-Step Execution Trace</span>
                      </h4>
                      <div className="text-xs sm:text-[13px] text-cyan-100 leading-relaxed font-mono bg-slate-950/90 p-3 sm:p-4 rounded-xl border border-cyan-500/20 whitespace-pre-wrap space-y-1 overflow-x-auto">
                        {formatDryRunSteps(display.dryRun)}
                      </div>
                    </div>
                  )}

                  {/* 3. Numbered Algorithmic Steps */}
                  <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-4 sm:p-5">
                    <h4 className="text-xs font-bold text-indigo-300 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                      <ListOrdered className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Algorithm Strategy</span>
                    </h4>
                    {Array.isArray(display.strategy) && display.strategy.length > 0 ? (
                      <ol className="space-y-1.5 text-xs sm:text-sm text-slate-200">
                        {display.strategy.map((step, idx) => (
                          <li key={idx} className="bg-slate-950/60 p-2.5 rounded-xl border border-white/5 leading-relaxed flex items-start gap-2.5">
                            <span className="font-mono text-xs font-bold text-indigo-400 flex-shrink-0 mt-0.5">{idx + 1}.</span>
                            <span className="flex-1 min-w-0 break-words">{step.replace(/^(\d+\.\s*)+/, '')}</span>
                          </li>
                        ))}
                      </ol>
                    ) : (
                      <p className="text-xs sm:text-sm text-slate-400 italic">
                        {typeof display.strategy === 'string'
                          ? display.strategy
                          : '1. Identify pattern invariants. 2. Formulate optimal state/data structure. 3. Handle boundary conditions.'}
                      </p>
                    )}
                  </div>

                  {/* 4. Common Mistakes & Edge Cases */}
                  {Array.isArray(display.commonMistakes) && display.commonMistakes.length > 0 && (
                    <div className="bg-rose-500/10 border border-rose-500/30 rounded-2xl p-4 sm:p-5">
                      <h4 className="text-xs font-bold text-rose-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                        <span>Common Beginner Pitfalls</span>
                      </h4>
                      <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-rose-100 leading-relaxed">
                        {display.commonMistakes.map((cm, idx) => (
                          <li key={idx}>{cm}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* ── CODE INSPECTOR & COMPLEXITY (Second on Mobile, Left Column on Desktop) ── */}
                <div className="lg:col-span-6 flex flex-col gap-3 order-2 lg:order-1">
                  {/* Code Header Bar: User LeetCode Submission */}
                  <div className="flex items-center justify-between bg-slate-950/80 p-2.5 rounded-2xl border border-white/[0.08]">
                    <div className="flex items-center gap-2 text-xs font-mono">
                      <span className={`px-2.5 py-1 rounded-lg border font-bold flex items-center gap-1.5 ${
                        hasUserSubmission
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                          : hasAnyCode
                          ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30'
                          : 'bg-slate-800/60 text-slate-400 border-slate-700/50'
                      }`}>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>
                          {hasUserSubmission
                            ? `${targetProblem.language?.toUpperCase() || 'C++'} (Your Accepted Code)`
                            : hasAnyCode
                            ? `${codeLang.toUpperCase()} (Verified Solution)`
                            : 'No Accepted Code'}
                        </span>
                      </span>
                      {targetProblem.runtime && (
                        <span className="text-[11px] text-slate-400 hidden sm:inline font-mono">
                          Runtime: {targetProblem.runtime}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {/* Zoom Controls: Zoom Out, Percentage, Zoom In */}
                      <div className="flex items-center bg-black/50 border border-white/10 rounded-lg p-0.5 text-slate-300">
                        <button
                          type="button"
                          onClick={() => setCodeFontSize((s) => Math.max(10, Math.round((s - 1.5) * 10) / 10))}
                          disabled={codeFontSize <= 10}
                          className="p-1 rounded hover:bg-white/10 hover:text-white disabled:opacity-25 transition-colors cursor-pointer"
                          title="Zoom Out (Smaller font)"
                        >
                          <ZoomOut className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setCodeFontSize(13)}
                          className="px-1.5 py-0.5 text-[10px] font-mono font-bold text-slate-300 hover:text-indigo-300 transition-colors cursor-pointer"
                          title="Reset Zoom to 100% (13px)"
                        >
                          {Math.round((codeFontSize / 13) * 100)}%
                        </button>
                        <button
                          type="button"
                          onClick={() => setCodeFontSize((s) => Math.min(22, Math.round((s + 1.5) * 10) / 10))}
                          disabled={codeFontSize >= 22}
                          className="p-1 rounded hover:bg-white/10 hover:text-white disabled:opacity-25 transition-colors cursor-pointer"
                          title="Zoom In (Larger font)"
                        >
                          <ZoomIn className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => {
                          if (!isEditingCode) {
                            const current = getDisplayCode(codeLang);
                            setEditedCode(current.startsWith('// No accepted LeetCode') || current.startsWith('// Source code not yet') ? '' : current);
                          }
                          setIsEditingCode(!isEditingCode);
                        }}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-xl border text-xs transition-all active:scale-95 cursor-pointer ${
                          isEditingCode
                            ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/40'
                            : 'bg-white/[0.06] hover:bg-white/[0.12] border-white/[0.08] text-slate-200'
                        }`}
                      >
                        <Edit2 className="w-3 h-3 text-indigo-400" />
                        <span className="text-[11px] font-medium">{isEditingCode ? 'Close Editor' : 'Edit Source Code'}</span>
                      </button>

                      <button
                        onClick={() => {
                          const codeText = getDisplayCode(codeLang);
                          navigator.clipboard.writeText(codeText);
                          setIsCopied(true);
                          setTimeout(() => setIsCopied(false), 2000);
                        }}
                        className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.08] text-xs text-slate-200 transition-all active:scale-95 shrink-0 cursor-pointer"
                      >
                        {isCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-slate-400" />}
                        <span className="text-[11px] font-medium">{isCopied ? 'Copied!' : 'Copy Code'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Code Editor Container */}
                  <div className="relative flex-1 min-h-[220px] sm:min-h-[280px] lg:min-h-[360px] rounded-2xl bg-[#090b14] border border-white/[0.08] overflow-hidden flex flex-col shadow-inner">
                    <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b border-white/[0.06] bg-[#0c0f1d]/90 text-[11px] text-slate-400 font-mono">
                      <div className="flex items-center gap-2">
                        <span className="flex items-center gap-1.5 text-slate-300 font-bold">
                          <Code2 className="w-3.5 h-3.5 text-indigo-400" />
                          <span>Solution.{codeLang === 'cpp' ? 'cpp' : codeLang === 'python' ? 'py' : codeLang === 'typescript' ? 'ts' : 'java'}</span>
                        </span>
                        {/* Language Selector Pills */}
                        <div className="flex items-center gap-1 bg-black/40 p-0.5 rounded-lg border border-white/5">
                          {(['cpp', 'python', 'typescript', 'java'] as const).map((lang) => (
                            <button
                              key={lang}
                              onClick={() => setCodeLang(lang)}
                              className={`px-2 py-0.5 text-[10px] rounded font-mono uppercase transition-all ${
                                codeLang === lang
                                  ? 'bg-indigo-600 text-white font-bold shadow'
                                  : 'text-slate-400 hover:text-white'
                              }`}
                            >
                              {lang === 'cpp' ? 'C++' : lang === 'typescript' ? 'TS/JS' : lang === 'python' ? 'Python' : 'Java'}
                            </button>
                          ))}
                        </div>
                      </div>

                      {isUserSubmittedLang ? (
                        <span className="text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-md font-sans font-bold flex items-center gap-1">
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span>Your LeetCode Submission</span>
                        </span>
                      ) : hasAnyCode ? (
                        <span className="text-[10px] text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 px-2 py-0.5 rounded-md font-sans font-bold flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-cyan-400" />
                          <span>Verified Solution</span>
                        </span>
                      ) : (
                        <span className="text-[10px] text-slate-500 font-sans">No Submission Synced</span>
                      )}
                    </div>

                    {isEditingCode ? (
                      <div className="p-3.5 flex-1 flex flex-col gap-2">
                        <div className="flex items-center justify-between text-xs text-slate-400">
                          <span>Paste your accepted LeetCode submission ({codeLang.toUpperCase()}):</span>
                          <span className="text-[10px] text-emerald-400">Saved permanently to your vault</span>
                        </div>
                        <textarea
                          value={editedCode}
                          onChange={(e) => setEditedCode(e.target.value)}
                          placeholder={`Paste your accepted ${codeLang.toUpperCase()} code here...`}
                          className="w-full flex-1 min-h-[220px] p-3 rounded-xl bg-[#000000] border border-indigo-500/40 font-mono text-xs text-emerald-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                        />
                        <div className="flex items-center justify-end gap-2 pt-1">
                          <button
                            onClick={() => setIsEditingCode(false)}
                            className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs text-white transition-all"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={handleSaveCode}
                            disabled={isSavingCode || !editedCode.trim()}
                            className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs text-white font-bold disabled:opacity-50 flex items-center gap-1.5 shadow-lg shadow-emerald-600/30 transition-all"
                          >
                            {isSavingCode ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Check className="w-3 h-3" />}
                            <span>{isSavingCode ? 'Saving…' : 'Save Submission Code'}</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="p-3.5 overflow-x-auto overflow-y-auto flex-1 max-h-[300px] sm:max-h-[380px] lg:max-h-none font-mono text-emerald-300 select-text transition-[font-size] duration-75">
                        <pre className="font-mono" style={{ fontSize: `${codeFontSize}px`, lineHeight: 1.6 }}>
                          <code>{getDisplayCode(codeLang)}</code>
                        </pre>
                      </div>
                    )}
                  </div>

                  {/* Complexity Chips at Bottom of Code */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-2.5 flex items-center justify-between shadow-[0_0_10px_rgba(16,185,129,0.1)]">
                      <div>
                        <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-wider block">Time Complexity</span>
                        <p className="text-xs font-black text-white font-mono mt-0.5">{formatLatexMath(display.timeComplexity)}</p>
                      </div>
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded-full font-bold">O(N)</span>
                    </div>

                    <div className="bg-purple-500/10 border border-purple-500/30 rounded-xl p-2.5 flex items-center justify-between shadow-[0_0_10px_rgba(168,85,247,0.1)]">
                      <div>
                        <span className="text-[9px] font-bold text-purple-400 uppercase tracking-wider block">Space Complexity</span>
                        <p className="text-xs font-black text-white font-mono mt-0.5">{formatLatexMath(display.spaceComplexity)}</p>
                      </div>
                      <span className="text-[10px] font-mono text-purple-400 bg-purple-500/20 px-2 py-0.5 rounded-full font-bold">O(1)</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'statement' && (() => {
              const hasRealStatement = isMeaningfulStatement(targetProblem.statement) || isMeaningfulStatement(targetProblem.description);
              const realText = hasRealStatement
                ? stripHtml((targetProblem.statement || targetProblem.description)!).trim()
                : null;

              // Filter out placeholder examples
              const isPlaceholderExample = (ex: { input?: string; output?: string }) =>
                !ex.input ||
                !ex.output ||
                ex.input.toLowerCase().includes('sample') ||
                ex.output.toLowerCase().includes('sample') ||
                ex.input.toLowerCase().includes('test input') ||
                ex.output.toLowerCase().includes('expected output');

              const realExamples = (targetProblem.examples || []).filter(ex => !isPlaceholderExample(ex));

              return (
                <div className="space-y-4">
                  {/* Problem Statement */}
                  <div className="bg-white/5 border border-white/10 rounded-xl p-4 sm:p-5">
                    <h4 className="text-xs sm:text-sm font-bold text-indigo-300 uppercase tracking-wider mb-3 flex items-center gap-2">
                      <Layers className="w-4 h-4 text-indigo-400" />
                      Problem Statement
                    </h4>

                    {hasRealStatement ? (
                      <div className="text-sm text-gray-200 leading-relaxed font-sans space-y-2 max-h-80 overflow-y-auto pr-1">
                        {realText!.split('\n').filter((l: string) => l.trim()).map((para: string, i: number) => (
                          <p key={i}>{para}</p>
                        ))}
                      </div>
                    ) : (
                      /* No real statement — show clean "not available" card */
                      <div className="flex flex-col items-center gap-3 py-4 text-center">
                        <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                          <ExternalLink className="w-5 h-5 text-amber-400" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white mb-1">Statement not stored locally</p>
                          <p className="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto">
                            The full problem description wasn&apos;t saved during sync. View it directly on LeetCode to read the constraints and examples.
                          </p>
                        </div>
                        {targetProblem.leetcodeId && (
                          <a
                            href={`https://leetcode.com/problems/${targetProblem.slug || targetProblem.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}/`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 hover:text-white text-xs font-bold transition-all active:scale-95"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            Open #{targetProblem.leetcodeId} on LeetCode
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  {/* AI Intuition — shown when no real statement, as a substitute */}
                  {!hasRealStatement && targetProblem.intuition && isMeaningfulStatement(targetProblem.intuition) && (
                    <div className="bg-purple-500/10 border border-purple-500/25 rounded-xl p-4">
                      <h4 className="text-xs font-bold text-purple-300 uppercase mb-2 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                        AI Problem Intuition
                      </h4>
                      <p className="text-sm text-purple-100 leading-relaxed font-sans">
                        {stripHtml(targetProblem.intuition!).trim()}
                      </p>
                    </div>
                  )}

                  {/* Examples — only real ones */}
                  {realExamples.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-gray-400 uppercase flex items-center gap-2">
                        <Code2 className="w-3.5 h-3.5 text-indigo-400" />
                        Examples
                      </h4>
                      {realExamples.map((ex, idx) => (
                        <div key={idx} className="bg-slate-950 p-3 rounded-xl border border-white/10 text-xs font-mono space-y-1">
                          <div><span className="text-purple-400 font-bold">Input:</span>  <span className="text-slate-200">{ex.input}</span></div>
                          <div><span className="text-emerald-400 font-bold">Output:</span> <span className="text-slate-200">{ex.output}</span></div>
                          {ex.explanation && (
                            <div className="mt-1 text-gray-400 font-sans text-[11px] pt-1 border-t border-white/5">
                              <span className="font-bold text-gray-300">Explanation:</span> {ex.explanation}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })()}


            {activeTab === 'code' && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-white/10 font-mono text-[11px]">
                    {(['cpp', 'python', 'typescript', 'java'] as const).map((lang) => (
                      <button
                        key={lang}
                        onClick={() => setCodeLang(lang)}
                        className={`px-3 py-1 rounded-lg uppercase transition-all ${
                          codeLang === lang
                            ? 'bg-purple-600 text-white font-bold shadow-md shadow-purple-600/30'
                            : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        {lang === 'cpp' ? 'C++' : lang === 'typescript' ? 'TS/JS' : lang}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => {
                      const codeText = getDisplayCode(codeLang);
                      navigator.clipboard.writeText(codeText);
                      setIsCopied(true);
                      setTimeout(() => setIsCopied(false), 2000);
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-gray-300 transition-colors"
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{isCopied ? 'Copied!' : 'Copy Code'}</span>
                  </button>

                  {/* Wrap Lines Toggle */}
                  <button
                    type="button"
                    onClick={() => setIsCodeWrapped((w) => !w)}
                    className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs border transition-colors ${
                      isCodeWrapped
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        : 'bg-white/5 hover:bg-white/10 text-gray-300 border-white/10'
                    }`}
                    title={isCodeWrapped ? 'Switch to horizontal scroll' : 'Wrap long lines for mobile'}
                  >
                    <WrapText className="w-3.5 h-3.5" />
                    <span className="hidden xs:inline">{isCodeWrapped ? 'Wrapped' : 'Wrap'}</span>
                  </button>

                  {/* Expand Window Toggle */}
                  <button
                    type="button"
                    onClick={() => setIsCodeExpanded((exp) => !exp)}
                    className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs border transition-colors ${
                      isCodeExpanded
                        ? 'bg-indigo-500/25 text-indigo-300 border-indigo-500/40'
                        : 'bg-white/5 hover:bg-white/10 text-gray-300 border-white/10'
                    }`}
                    title={isCodeExpanded ? 'Collapse code window' : 'Expand code window'}
                  >
                    {isCodeExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                    <span className="hidden xs:inline">{isCodeExpanded ? 'Collapse' : 'Expand'}</span>
                  </button>
                </div>

                <div className="relative">
                  <pre
                    style={{ tabSize: 2, MozTabSize: 2 }}
                    className={`bg-slate-950 p-3.5 sm:p-4 rounded-xl border border-white/10 text-[11px] sm:text-xs md:text-[13px] font-mono text-emerald-300 leading-relaxed transition-all ${
                      isCodeWrapped ? 'whitespace-pre-wrap break-words overflow-x-hidden' : 'whitespace-pre overflow-x-auto'
                    } ${
                      isCodeExpanded ? 'max-h-none min-h-[420px]' : 'min-h-[260px] max-h-[600px] sm:max-h-[720px]'
                    }`}
                  >
                    <code>{getDisplayCode(codeLang)}</code>
                  </pre>
                </div>
              </div>
            )}

            {activeTab === 'history' && (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white/5 border border-white/10 p-3 rounded-xl">
                    <div className="text-xs text-gray-400">Ease Factor</div>
                    <div className="text-sm font-bold text-cyan-300">{targetProblem.efactor}</div>
                  </div>
                  <div className="bg-white/5 border border-white/10 p-3 rounded-xl">
                    <div className="text-xs text-gray-400">Interval</div>
                    <div className="text-sm font-bold text-emerald-300">{targetProblem.interval} Days</div>
                  </div>
                  <div className="bg-white/5 border border-white/10 p-3 rounded-xl">
                    <div className="text-xs text-gray-400">Recall Score</div>
                    <div className="text-sm font-bold text-amber-300">{targetProblem.recallScore || 90}%</div>
                  </div>
                </div>

                <h4 className="text-xs font-bold text-gray-400 uppercase">Review Sessions Log</h4>
                {targetProblem.reviewHistory && targetProblem.reviewHistory.length > 0 ? (
                  <div className="space-y-2">
                    {targetProblem.reviewHistory.map((log, idx) => (
                      <div key={idx} className="bg-white/5 border border-white/10 rounded-lg p-2.5 flex items-center justify-between text-xs">
                        <span>{new Date(log.date).toLocaleDateString()}</span>
                        <span className="font-semibold text-purple-300">Rating {log.quality}/5 ({log.status})</span>
                        <span className="font-mono text-gray-400">+{log.interval} days</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center text-xs text-gray-400 py-6">
                    No previous flashcard reviews logged yet. Start studying below!
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Left Pane Footer Actions */}
          <div className="p-3.5 border-t border-white/10 bg-slate-950/90 flex items-center justify-between gap-3 shrink-0">
            <a
              href={targetProblem.slug ? `https://leetcode.com/problems/${targetProblem.slug}` : `https://leetcode.com/problems/`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 text-xs font-semibold border border-white/10 flex items-center gap-1.5 transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Open LeetCode</span>
            </a>

            <Link
              href={`/review?id=${targetProblem.id}`}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-purple-600/30 transition-all flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4" />
              <span>Start Recall Flashcard</span>
            </Link>
          </div>
        </div>

        {/* RIGHT PANE: Vault Problems Navigation List (Desktop Only, Mobile uses Browse Vault Tab) */}
        <div className="hidden lg:flex lg:w-1/3 xl:w-1/4 h-full flex-col bg-slate-950/90 border-l border-white/10 overflow-hidden">
          {/* Sidebar Header */}
          <div className="p-4 border-b border-white/10 bg-slate-900/80 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ListOrdered className="w-4 h-4 text-purple-400" />
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">Problem Vault</h3>
              <span className="text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2 py-0.5 rounded-full">
                {filteredSidebarProblems.length}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
              title="Close Modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Search & Filters */}
          <div className="p-3 border-b border-white/10 space-y-2 bg-slate-950/60">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search title, #ID, or pattern..."
                value={sidebarSearch}
                onChange={(e) => setSidebarSearch(e.target.value)}
                className="w-full bg-slate-900/90 border border-white/10 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50"
              />
            </div>
            <div className="flex items-center gap-1 overflow-x-auto text-[10px] font-medium">
              {(['ALL', 'EASY', 'MEDIUM', 'HARD'] as const).map((diff) => (
                <button
                  key={diff}
                  onClick={() => setSidebarDiff(diff)}
                  className={`px-2.5 py-1 rounded-lg transition-all shrink-0 ${
                    sidebarDiff === diff
                      ? 'bg-purple-600/30 text-purple-300 border border-purple-500/40 font-bold'
                      : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>

          {/* Problems List */}
          <div className="flex-1 overflow-y-auto p-2.5 space-y-1.5">
            {filteredSidebarProblems.map((p) => {
              const isSelected = targetProblem?.id === p.id || targetProblem?.slug === p.slug;
              return (
                <button
                  key={p.id || p.slug}
                  onClick={() => {
                    setActiveProblem(p);
                    setLiveExplanation(null);
                    setReExplainError(null);
                  }}
                  className={`w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between gap-3 group ${
                    isSelected
                      ? 'bg-purple-600/25 border-purple-500/50 shadow-md shadow-purple-600/10 text-white'
                      : 'bg-slate-900/50 hover:bg-slate-800/80 border-white/5 text-gray-300 hover:text-white'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                      <span className="font-mono text-[10px] font-bold text-gray-400">
                        #{p.leetcodeId}
                      </span>
                      <span className={`px-1.5 py-0.5 text-[9px] font-bold rounded border ${getDifficultyBadge(p.difficulty)}`}>
                        {p.difficulty}
                      </span>
                      <span className="text-[9px] text-indigo-300 bg-indigo-500/10 px-1.5 py-0.5 rounded truncate max-w-[100px]">
                        {p.pattern}
                      </span>
                    </div>
                    <h4 className="text-xs font-bold truncate group-hover:text-purple-300 transition-colors">
                      {p.title}
                    </h4>
                  </div>
                  <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${isSelected ? 'text-purple-400 translate-x-0.5' : 'text-gray-600 group-hover:text-gray-400'}`} />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemDetailDrawer;
