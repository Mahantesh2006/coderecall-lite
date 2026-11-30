'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  X,
  BookOpen,
  Youtube,
  ExternalLink,
  Check,
  Copy,
  Layers,
  Sparkles,
  AlertTriangle,
  ListOrdered,
  Code2,
  GraduationCap,
  ArrowUpRight,
  ArrowRight,
  Maximize2,
  Minimize2,
  WrapText,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Bot,
  Columns2,
  LayoutList,
  ZoomIn,
  ZoomOut,
  FileText,
} from 'lucide-react';
import { SheetProblem } from '@/lib/sheetsData';
import { getStriverArticleData, ApproachDetails, getApproachButtonLabel, getCleanApproachTitle } from '@/lib/striverArticleData';
import { isCodeStub, isTextStub } from '@/lib/problemLibrary';
import { ProblemChat } from './ProblemChat';

interface RoadmapProblemModalProps {
  problem: SheetProblem | null;
  onClose: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
  currentIndex?: number;
  totalCount?: number;
  initialView?: 'editorial' | 'chat';
}

const LANGS = ['cpp', 'java', 'python', 'typescript'] as const;
type Lang = typeof LANGS[number];
const LANG_LABELS: Record<Lang, string> = { cpp: 'C++', java: 'Java', python: 'Python', typescript: 'JS' };

function getShortComplexity(comp?: string): string {
  if (!comp) return '';
  const match = comp.match(/O\([^)]+\)/i);
  if (match) return match[0];
  const parts = comp.split(/[—,]/);
  return parts[0]?.trim() || comp.trim();
}

export function RoadmapProblemModal({
  problem,
  onClose,
  onNext,
  onPrevious,
  currentIndex,
  totalCount,
  initialView = 'editorial',
}: RoadmapProblemModalProps) {
  const [selectedApproachIndex, setSelectedApproachIndex] = useState<number>(0);
  const [selectedLanguage, setSelectedLanguage] = useState<Lang>('cpp');
  const [isCopied, setIsCopied] = useState(false);
  const [isCodeExpanded, setIsCodeExpanded] = useState(false);
  const [isCodeWrapped, setIsCodeWrapped] = useState(false);
  const [editorialMode, setEditorialMode] = useState<'full' | 'code-only'>('full');
  const [isStatementExpandedInSolutions, setIsStatementExpandedInSolutions] = useState(false);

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

  // Touch pinch-to-zoom support for code reading comfort on mobile
  const pinchStartDistRef = useRef<number | null>(null);
  const pinchStartFontSizeRef = useRef<number>(13);

  const handleCodeTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      pinchStartDistRef.current = dist;
      pinchStartFontSizeRef.current = codeFontSize;
    }
  };

  const handleCodeTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && pinchStartDistRef.current !== null) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const ratio = dist / pinchStartDistRef.current;
      const rawNewSize = pinchStartFontSizeRef.current * ratio;
      const clamped = Math.min(22, Math.max(10, Math.round(rawNewSize * 2) / 2));
      setCodeFontSize(clamped);
    }
  };

  const handleCodeTouchEnd = (e: React.TouchEvent) => {
    if (e.touches.length < 2) {
      pinchStartDistRef.current = null;
    }
  };

  const [activeView, setActiveView] = useState<'editorial' | 'chat'>(initialView);
  const [mobileTab, setMobileTab] = useState<'solutions' | 'statement' | 'chat'>(
    initialView === 'chat' ? 'chat' : 'solutions'
  );
  const [desktopLayout, setDesktopLayout] = useState<'split' | 'unified'>('split');
  const [splitLeftTab, setSplitLeftTab] = useState<'algorithm' | 'statement' | 'all'>('algorithm');

  const [isFullscreen, setIsFullscreen] = useState<boolean>(true);
  const [swipeOffset, setSwipeOffset] = useState<number>(0);
  const [isSwiping, setIsSwiping] = useState<boolean>(false);
  const backdropRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const touchStartTimeRef = useRef<number>(0);
  const gestureDirectionRef = useRef<'horizontal' | 'vertical' | null>(null);
  const isTrackingRef = useRef<boolean>(false);

  const data = useMemo(() => {
    if (!problem) return null;
    return getStriverArticleData(problem);
  }, [problem]);

  // Window-level safety reset listeners: guarantee swipeOffset CAN NEVER get stuck
  useEffect(() => {
    const handleGlobalTouchEnd = () => {
      setSwipeOffset(0);
      setIsSwiping(false);
      isTrackingRef.current = false;
      gestureDirectionRef.current = null;
      touchStartXRef.current = null;
      touchStartYRef.current = null;
    };

    window.addEventListener('touchend', handleGlobalTouchEnd, { passive: true });
    window.addEventListener('touchcancel', handleGlobalTouchEnd, { passive: true });
    window.addEventListener('blur', handleGlobalTouchEnd);

    return () => {
      window.removeEventListener('touchend', handleGlobalTouchEnd);
      window.removeEventListener('touchcancel', handleGlobalTouchEnd);
      window.removeEventListener('blur', handleGlobalTouchEnd);
    };
  }, []);

  // Reset selected approach, copied state, AND swipe offset unconditionally on problem change
  useEffect(() => {
    setSelectedApproachIndex(0);
    setIsCopied(false);
    setSwipeOffset(0);
    setIsSwiping(false);
    isTrackingRef.current = false;
    gestureDirectionRef.current = null;
    touchStartXRef.current = null;
    touchStartYRef.current = null;
    setIsStatementExpandedInSolutions(false);
    setActiveView(initialView);
    setMobileTab(initialView === 'chat' ? 'chat' : 'solutions');
  }, [problem?.leetcodeId, problem?.slug, problem?.title, initialView]);

  // Touch swipe support for mobile problem navigation (swipe left = next, swipe right = prev)
  const handleTouchStart = (e: React.TouchEvent) => {
    // When chatting or using multiple fingers, disable modal-level horizontal swiping
    if (activeView === 'chat' || mobileTab === 'chat' || e.touches.length !== 1) {
      isTrackingRef.current = false;
      return;
    }

    const target = e.target as HTMLElement | null;
    if (
      target?.closest('pre') ||
      target?.closest('code') ||
      target?.closest('table') ||
      target?.closest('button') ||
      target?.closest('a') ||
      target?.closest('input') ||
      target?.closest('select') ||
      target?.closest('textarea') ||
      target?.closest('[role="button"]') ||
      target?.closest('.no-swipe')
    ) {
      isTrackingRef.current = false;
      return;
    }

    const touch = e.touches[0];
    touchStartXRef.current = touch.clientX;
    touchStartYRef.current = touch.clientY;
    touchStartTimeRef.current = Date.now();
    gestureDirectionRef.current = null;
    isTrackingRef.current = true;
    setIsSwiping(false);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isTrackingRef.current || touchStartXRef.current === null || touchStartYRef.current === null) return;

    const touch = e.touches[0];
    const diffX = touch.clientX - touchStartXRef.current;
    const diffY = touch.clientY - touchStartYRef.current;
    const absX = Math.abs(diffX);
    const absY = Math.abs(diffY);

    // Lock gesture axis once 15px of movement has occurred
    if (gestureDirectionRef.current === null && (absX > 15 || absY > 15)) {
      if (absY >= absX * 0.8) {
        // Vertical scroll intent: release swipe tracking immediately
        gestureDirectionRef.current = 'vertical';
        isTrackingRef.current = false;
        setSwipeOffset(0);
        setIsSwiping(false);
        return;
      } else if (absX > 25 && absX > absY * 1.5) {
        // Dominant horizontal swipe intent: lock to problem navigation
        gestureDirectionRef.current = 'horizontal';
        setIsSwiping(true);
      }
    }

    if (gestureDirectionRef.current === 'horizontal') {
      // Elastic resistance if boundary reached
      if ((diffX > 0 && !onPrevious) || (diffX < 0 && !onNext)) {
        setSwipeOffset(diffX * 0.2);
      } else {
        setSwipeOffset(diffX);
      }
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!isTrackingRef.current || gestureDirectionRef.current !== 'horizontal') {
      isTrackingRef.current = false;
      gestureDirectionRef.current = null;
      setSwipeOffset(0);
      setIsSwiping(false);
      return;
    }

    isTrackingRef.current = false;
    const touch = e.changedTouches[0];
    const startX = touchStartXRef.current ?? touch.clientX;
    const diffX = touch.clientX - startX;
    const duration = Math.max(1, Date.now() - touchStartTimeRef.current);
    const velocity = Math.abs(diffX) / duration; // px per ms

    const isFlick = Math.abs(diffX) > 35 && velocity > 0.3;
    const isDrag = Math.abs(diffX) > 85;

    if ((isFlick || isDrag) && diffX < 0 && onNext) {
      onNext();
    } else if ((isFlick || isDrag) && diffX > 0 && onPrevious) {
      onPrevious();
    }

    setSwipeOffset(0);
    setIsSwiping(false);
    touchStartXRef.current = null;
    touchStartYRef.current = null;
    gestureDirectionRef.current = null;
  };

  const handleTouchCancel = () => {
    isTrackingRef.current = false;
    setSwipeOffset(0);
    setIsSwiping(false);
    touchStartXRef.current = null;
    touchStartYRef.current = null;
    gestureDirectionRef.current = null;
  };

  // Keyboard navigation: Left/Right arrows for problem navigation, Escape to close
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (e.key === 'ArrowRight' && onNext) onNext();
      if (e.key === 'ArrowLeft' && onPrevious) onPrevious();
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose, onNext, onPrevious]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  if (!data || !problem) return null;

  // Filter approaches so only genuinely available approaches are included
  const availableApproaches = useMemo(() => {
    if (!data?.approaches || data.approaches.length === 0) return [];
    return data.approaches.filter((app) => {
      if (!app) return false;
      const code = app.code;
      if (!code) return false;
      const cpp = code.cpp || '';
      const java = code.java || '';
      const py = code.python || '';
      const ts = code.typescript || '';
      const hasRealCode = [cpp, java, py, ts].some(
        (c) => typeof c === 'string' && c.trim().length > 20 && !isCodeStub(c)
      );
      const hasRealIntuition = Boolean(app.intuition && app.intuition.trim().length > 15 && !isTextStub(app.intuition));
      return hasRealCode || hasRealIntuition;
    });
  }, [data?.approaches]);

  // Always clamp approach index safely to avoid out-of-bounds
  const safeApproachIndex =
    availableApproaches.length > 0
      ? Math.min(Math.max(0, selectedApproachIndex), availableApproaches.length - 1)
      : 0;
  const currentApproach: ApproachDetails | undefined = availableApproaches[safeApproachIndex];
  const currentCode = currentApproach?.code?.[selectedLanguage] || currentApproach?.code?.cpp || '';

  const codeLines = useMemo(() => {
    return currentCode ? currentCode.split('\n') : [];
  }, [currentCode]);

  const handleCopyCode = () => {
    if (!currentCode) return;
    navigator.clipboard.writeText(currentCode).catch(() => {});
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === backdropRef.current) onClose();
  };

  const diffBadgeColor =
    data.difficulty === 'EASY'
      ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
      : data.difficulty === 'MEDIUM'
      ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
      : 'bg-rose-500/15 text-rose-400 border-rose-500/30';

  // ─────────────────────────────────────────────────────────────────────────────
  // SUB-RENDER: Full Code Viewer Component (Zoom, Wrap, Expand, Copy, Languages)
  // ─────────────────────────────────────────────────────────────────────────────
  const renderCodeEditor = (isMobile: boolean) => {
    if (!currentApproach) return null;

    return (
      <div className="rounded-2xl bg-[#070913] border border-white/10 shadow-xl overflow-hidden flex flex-col no-swipe">
        {/* Code Header Bar: Sticky with Language Selector & Controls */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 px-3 py-2 bg-[#0a0c16]/95 backdrop-blur-md gap-2">
          {/* Language switch */}
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {LANGS.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setSelectedLanguage(lang)}
                className={`px-2.5 py-1 rounded-md text-[10px] sm:text-xs font-bold font-mono transition-all border ${
                  selectedLanguage === lang
                    ? 'bg-indigo-600/30 text-indigo-300 border-indigo-500/50 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-white/5'
                }`}
              >
                {LANG_LABELS[lang]}
              </button>
            ))}
          </div>

          {/* Controls: Zoom In/Out, Wrap, Fullscreen/Expand, Copy */}
          <div className="flex items-center gap-1.5 flex-shrink-0">
            {/* Zoom Controls: Zoom Out, Percentage/Reset, Zoom In */}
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

            {/* Soft Wrap Toggle */}
            <button
              type="button"
              onClick={() => setIsCodeWrapped((w) => !w)}
              className={`flex items-center gap-1 px-2 py-1 rounded-md text-[10px] border transition-colors cursor-pointer ${
                isCodeWrapped
                  ? 'bg-indigo-600/30 text-indigo-300 border-indigo-500/50'
                  : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
              }`}
              title={isCodeWrapped ? 'Switch to horizontal scroll' : 'Wrap long lines for mobile reading'}
            >
              <WrapText className="w-3 h-3" />
              <span className="hidden xs:inline">{isCodeWrapped ? 'Wrapped' : 'Wrap'}</span>
            </button>

            {/* Expand Toggle */}
            <button
              type="button"
              onClick={() => setIsCodeExpanded((exp) => !exp)}
              className={`flex items-center gap-1 px-2 py-1 rounded-md text-[10px] border transition-colors cursor-pointer ${
                isCodeExpanded
                  ? 'bg-indigo-600/30 text-indigo-300 border-indigo-500/50'
                  : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
              }`}
              title={isCodeExpanded ? 'Collapse code window' : 'Expand full height'}
            >
              {isCodeExpanded ? <Minimize2 className="w-3 h-3" /> : <Maximize2 className="w-3 h-3" />}
              <span className="hidden xs:inline">{isCodeExpanded ? 'Collapse' : 'Expand'}</span>
            </button>

            {/* Copy Code */}
            <button
              type="button"
              onClick={handleCopyCode}
              className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 text-[10px] text-slate-300 border border-white/10 transition-colors cursor-pointer"
            >
              {isCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-slate-400" />}
              <span>{isCopied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        {/* Code Viewer with Line Numbers (Table layout guarantees 100% line alignment during wrap) */}
        <div
          onTouchStart={handleCodeTouchStart}
          onTouchMove={handleCodeTouchMove}
          onTouchEnd={handleCodeTouchEnd}
          style={{
            tabSize: 2,
            MozTabSize: 2,
            fontSize: `${codeFontSize}px`,
            lineHeight: 1.6,
          }}
          className={`p-2 sm:p-3 font-mono leading-relaxed text-emerald-300 transition-[font-size] duration-75 custom-scrollbar select-text ${
            isCodeWrapped ? 'overflow-x-hidden' : 'overflow-x-auto'
          } ${
            isMobile
              ? 'min-h-[300px] max-h-none'
              : isCodeExpanded
              ? 'max-h-none min-h-[480px]'
              : 'min-h-[280px] max-h-[calc(100vh-340px)] overflow-y-auto overscroll-contain'
          }`}
        >
          {codeLines.length === 0 ? (
            <div className="py-12 px-4 text-center text-slate-500 font-mono text-xs flex flex-col items-center justify-center gap-2">
              <Code2 className="w-6 h-6 text-slate-600" />
              <p>No {LANG_LABELS[selectedLanguage]} code snippet available for this approach.</p>
              <p className="text-[11px] text-slate-600">Try switching languages or asking the AI Doubt Solver!</p>
            </div>
          ) : (
            <div className="table w-full border-collapse">
              {codeLines.map((line, idx) => (
                <div key={idx} className="table-row hover:bg-white/[0.03] transition-colors">
                  <span
                    style={{
                      fontSize: `${Math.max(9.5, Math.round(codeFontSize * 0.85 * 10) / 10)}px`,
                      lineHeight: 1.6,
                    }}
                    className="table-cell select-none pr-3 sm:pr-4 py-0.5 text-right text-slate-600 font-mono border-r border-white/10 w-10 shrink-0 align-top"
                  >
                    {idx + 1}
                  </span>
                  <span
                    style={{
                      fontSize: `${codeFontSize}px`,
                      lineHeight: 1.6,
                    }}
                    className={`table-cell pl-3 sm:pl-4 py-0.5 text-emerald-300 align-top font-mono ${
                      isCodeWrapped ? 'break-words whitespace-pre-wrap' : 'whitespace-pre'
                    }`}
                  >
                    {line.length > 0 ? line : '\u00A0'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Complexity Derivation Bar */}
        <div className="border-t border-white/10 bg-black/40 p-3 grid grid-cols-2 gap-2 text-xs">
          <div className="bg-emerald-950/20 p-2.5 rounded-xl border border-emerald-500/20 space-y-0.5">
            <span className="font-bold text-emerald-400 uppercase tracking-wider text-[9px] block">
              Time Complexity
            </span>
            <p className="text-slate-200 font-mono text-xs sm:text-[13px] font-medium leading-snug">
              {currentApproach.timeComplexity}
            </p>
          </div>
          <div className="bg-purple-950/20 p-2.5 rounded-xl border border-purple-500/20 space-y-0.5">
            <span className="font-bold text-purple-400 uppercase tracking-wider text-[9px] block">
              Space Complexity
            </span>
            <p className="text-slate-200 font-mono text-xs sm:text-[13px] font-medium leading-snug">
              {currentApproach.spaceComplexity}
            </p>
          </div>
        </div>
      </div>
    );
  };

  // ─────────────────────────────────────────────────────────────────────────────
  // SUB-RENDER: Problem Statement, Examples, & Constraints Card
  // ─────────────────────────────────────────────────────────────────────────────
  const renderProblemStatementCard = () => (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5 space-y-4">
      <h3 className="text-xs sm:text-sm font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-2">
        <Layers className="w-4 h-4 text-indigo-400" />
        Problem Statement
      </h3>
      <p className="text-[14.5px] sm:text-base text-slate-100 leading-relaxed font-sans font-normal">
        {data.statement}
      </p>

      {/* Examples */}
      {data.examples?.length > 0 && (
        <div className="space-y-3 pt-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Examples</span>
          <div className="grid grid-cols-1 gap-2.5">
            {data.examples.map((ex, idx) => (
              <div
                key={idx}
                className="bg-black/40 border border-white/10 rounded-xl p-3 sm:p-3.5 font-mono text-xs sm:text-[13px] space-y-1.5"
              >
                <div className="flex items-start gap-2">
                  <span className="text-indigo-400 font-bold shrink-0">Input:</span>
                  <span className="text-slate-200 break-words flex-1 min-w-0">{ex.input}</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold shrink-0">Output:</span>
                  <span className="text-slate-200 break-words flex-1 min-w-0">{ex.output}</span>
                </div>
                {ex.explanation && (
                  <div className="text-xs sm:text-sm text-slate-200 font-sans pt-1.5 border-t border-white/5 leading-relaxed">
                    <span className="text-slate-400 font-mono">Explanation: </span>
                    {ex.explanation}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Constraints */}
      {data.constraints?.length > 0 &&
        data.constraints[0] !== 'Refer to the LeetCode problem description for exact constraints.' && (
          <div className="space-y-1.5 pt-1">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Constraints</span>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-200 font-mono list-disc list-inside">
              {data.constraints.map((c, idx) => (
                <li key={idx}>{c}</li>
              ))}
            </ul>
          </div>
        )}
    </div>
  );

  // ─────────────────────────────────────────────────────────────────────────────
  // SUB-RENDER: Dedicated Problem Statement Tab View (Full problem context)
  // ─────────────────────────────────────────────────────────────────────────────
  const renderStatementTabView = () => (
    <div className="space-y-4 pb-16">
      {/* Theory Card */}
      {data.isTheory && (
        <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-indigo-950/40 to-black p-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/30 text-indigo-400 flex-shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-wider">
                Theory &amp; Concept Lesson
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white">{data.title}</h3>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{data.statement}</p>
          <div className="flex items-center gap-2 flex-wrap pt-1">
            {data.articleUrl && (
              <a
                href={data.articleUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 transition-all"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Read Article</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            )}
            {data.youtubeUrl && (
              <a
                href={data.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-rose-600 text-white font-bold text-xs hover:bg-rose-500 transition-all"
              >
                <Youtube className="w-3.5 h-3.5" />
                <span>Watch Video</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>
      )}

      {/* Problem Statement Card */}
      {!data.isTheory && renderProblemStatementCard()}

      {/* Edge Cases & Pitfalls */}
      {!data.isTheory && (data.edgeCases?.length > 0 || data.commonMistakes?.length > 0) && (
        <div className="grid grid-cols-1 gap-3">
          {data.edgeCases?.length > 0 && (
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-3.5 sm:p-4 space-y-1.5">
              <h4 className="text-[10px] font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1">
                <AlertTriangle className="w-3 h-3 text-amber-400" />
                Edge Cases to Consider
              </h4>
              <ul className="space-y-1 text-xs sm:text-sm text-slate-300 list-disc list-inside">
                {data.edgeCases.map((ec, idx) => (
                  <li key={idx}>{ec}</li>
                ))}
              </ul>
            </div>
          )}
          {data.commonMistakes?.length > 0 && (
            <div className="rounded-2xl border border-rose-500/20 bg-rose-950/10 p-3.5 sm:p-4 space-y-1.5">
              <h4 className="text-[10px] font-bold text-rose-300 uppercase tracking-wider flex items-center gap-1">
                <AlertTriangle className="w-3 h-3 text-rose-400" />
                Common Pitfalls
              </h4>
              <ul className="space-y-1 text-xs sm:text-sm text-rose-200 list-disc list-inside">
                {data.commonMistakes.map((cm, idx) => (
                  <li key={idx}>{cm}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* External Study Resources */}
      {!data.isTheory && (data.articleUrl || data.youtubeUrl) && (
        <div className="rounded-xl border border-white/5 bg-white/[0.015] p-3 flex items-center justify-between gap-2 flex-wrap">
          <span className="text-[10px] text-slate-500 font-mono">External Study Resources:</span>
          <div className="flex items-center gap-1.5 flex-wrap">
            {data.articleUrl && (
              <a
                href={data.articleUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/20 text-[11px] font-semibold transition-all"
              >
                <BookOpen className="w-3 h-3" />
                {data.articleUrl.includes('geeksforgeeks.org') ? 'GFG Tutorial' : 'TUF Article'}
              </a>
            )}
            {data.youtubeUrl && (
              <a
                href={data.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/20 text-[11px] font-semibold transition-all"
              >
                <Youtube className="w-3 h-3" />
                Video
              </a>
            )}
            <a
              href={data.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 text-slate-400 border border-white/10 text-[11px] font-semibold transition-all"
            >
              <ExternalLink className="w-3 h-3" />
              Practice
            </a>
          </div>
        </div>
      )}

      {/* Jump to Solutions Button */}
      {!data.isTheory && availableApproaches.length > 0 && (
        <button
          type="button"
          onClick={() => {
            setMobileTab('solutions');
            setActiveView('editorial');
          }}
          className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/25 active:scale-[0.98] transition-all cursor-pointer"
        >
          <Code2 className="w-4 h-4 text-indigo-200" />
          <span>
            {availableApproaches.length > 1
              ? `Explore Solutions & Code (${availableApproaches.length} Approaches)`
              : 'Explore Solution & Code'}
          </span>
          <ArrowRight className="w-3.5 h-3.5 ml-1" />
        </button>
      )}
    </div>
  );

  // ─────────────────────────────────────────────────────────────────────────────
  // SUB-RENDER: Unified Approach View (TUF+ / LeetCode Style)
  // Intuition + Step-by-Step Algorithm + Solution Code together per approach!
  // ─────────────────────────────────────────────────────────────────────────────
  const renderUnifiedSolutionsView = (isMobile: boolean) => (
    <div className="space-y-4 pb-16">
      {/* Quick Problem Statement Reference Accordion (Read problem while reading code without switching tabs!) */}
      {!data.isTheory && (
        <div className="rounded-xl border border-white/10 bg-white/[0.02] overflow-hidden transition-all">
          <button
            type="button"
            onClick={() => setIsStatementExpandedInSolutions((exp) => !exp)}
            className="w-full px-3.5 py-2.5 flex items-center justify-between text-left hover:bg-white/[0.02] transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2 min-w-0 pr-2">
              <BookOpen className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <span className="text-xs font-semibold text-slate-300 truncate">
                Problem Reference: #{data.leetcodeId} {data.title}
              </span>
            </div>
            <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium shrink-0">
              <span>{isStatementExpandedInSolutions ? 'Hide' : 'Quick Glance'}</span>
              {isStatementExpandedInSolutions ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </div>
          </button>

          {isStatementExpandedInSolutions && (
            <div className="p-3.5 sm:p-4 border-t border-white/10 bg-black/40 space-y-3 animate-fadeIn">
              <p className="text-xs sm:text-[13.5px] text-slate-200 leading-relaxed font-sans font-normal">
                {data.statement}
              </p>
              {data.examples?.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Key Example:
                  </span>
                  <div className="bg-black/60 border border-white/10 rounded-lg p-2.5 font-mono text-xs space-y-1">
                    <div className="text-slate-300 flex items-start gap-1.5">
                      <span className="text-indigo-400 font-bold shrink-0">Input: </span>
                      <span className="break-words flex-1 min-w-0">{data.examples[0].input}</span>
                    </div>
                    <div className="text-slate-300 flex items-start gap-1.5">
                      <span className="text-emerald-400 font-bold shrink-0">Output: </span>
                      <span className="break-words flex-1 min-w-0">{data.examples[0].output}</span>
                    </div>
                  </div>
                </div>
              )}
              {data.constraints?.length > 0 && (
                <div className="text-[11px] text-slate-400 font-mono">
                  <span className="text-slate-500 font-bold">Constraints: </span>
                  {data.constraints.join(' | ')}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Approach Selection Bar - Only show selector if multiple approaches are available */}
      {!data.isTheory && availableApproaches.length > 1 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Code2 className="w-3 h-3 text-indigo-400" />
              <span>Select Approach ({availableApproaches.length}):</span>
            </span>

            {/* View Mode Toggle: Full Editorial (Intuition + Steps + Code) vs Code Focus */}
            <div className="flex items-center gap-1 bg-black/50 border border-white/10 rounded-lg p-0.5">
              <button
                type="button"
                onClick={() => setEditorialMode('full')}
                className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-all flex items-center gap-1 cursor-pointer ${
                  editorialMode === 'full'
                    ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Full Editorial: Algorithmic intuition, step-by-step logic, and code together"
              >
                <FileText className="w-2.5 h-2.5" />
                <span>Editorial + Code</span>
              </button>
              <button
                type="button"
                onClick={() => setEditorialMode('code-only')}
                className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-all flex items-center gap-1 cursor-pointer ${
                  editorialMode === 'code-only'
                    ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Code Focus: Quick code revision with line numbers and copy"
              >
                <Code2 className="w-2.5 h-2.5" />
                <span>Code Only</span>
              </button>
            </div>
          </div>

          <div className="flex items-stretch gap-1.5 p-1 rounded-xl bg-black/40 border border-white/10 overflow-x-auto no-scrollbar">
            {availableApproaches.map((app, idx) => {
              const isSelected = safeApproachIndex === idx;
              const activeClass =
                app.tag === 'BRUTE'
                  ? 'bg-rose-600 text-white shadow-sm shadow-rose-600/30'
                  : app.tag === 'BETTER'
                  ? 'bg-amber-600 text-white shadow-sm shadow-amber-600/30'
                  : 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/30';
              const icon = app.tag === 'BRUTE' ? '🔴' : app.tag === 'BETTER' ? '🟡' : '🟢';

              return (
                <button
                  key={app.id || idx}
                  type="button"
                  onClick={() => setSelectedApproachIndex(idx)}
                  className={`flex-1 py-1.5 px-3 rounded-lg text-[11px] sm:text-xs font-bold transition-all flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ${
                    isSelected ? activeClass : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{icon}</span>
                  <span>{getApproachButtonLabel(app, idx)}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Selected Approach Details: Intuition + Algorithm Steps */}
      {!data.isTheory && currentApproach && editorialMode === 'full' && (
        <div className="rounded-2xl border border-white/10 bg-black/30 p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded border ${currentApproach.badgeColor}`}>
                {currentApproach.tag}
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white">{getCleanApproachTitle(currentApproach, safeApproachIndex)}</h3>
            </div>
            <div className="flex items-center gap-1.5 font-mono text-[10px] sm:text-xs flex-wrap">
              <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-semibold whitespace-nowrap" title={currentApproach.timeComplexity}>
                ⏱ {getShortComplexity(currentApproach.timeComplexity)}
              </span>
              <span className="px-2 py-0.5 rounded-md bg-purple-500/10 text-purple-300 border border-purple-500/20 font-semibold whitespace-nowrap" title={currentApproach.spaceComplexity}>
                💾 {getShortComplexity(currentApproach.spaceComplexity)}
              </span>
            </div>
          </div>

          {/* Intuition */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Core Algorithmic Insight
            </h4>
            <p className="text-[14px] sm:text-[15px] text-slate-100 leading-relaxed bg-black/40 p-3.5 sm:p-4 rounded-xl border border-white/5 whitespace-pre-line font-sans">
              {currentApproach.intuition}
            </p>
          </div>

          {/* Algorithm steps */}
          {currentApproach.algorithmSteps?.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <ListOrdered className="w-3.5 h-3.5 text-cyan-400" />
                Step-by-Step Algorithm
              </h4>
              <ol className="space-y-2">
                {currentApproach.algorithmSteps.map((step, idx) => (
                  <li
                    key={idx}
                    className="text-[13px] sm:text-sm text-slate-200 bg-black/30 px-3.5 py-2.5 rounded-xl border border-white/5 flex items-start gap-2.5 leading-relaxed font-sans"
                  >
                    <span className="font-mono text-xs font-bold text-indigo-400 flex-shrink-0 mt-0.5">
                      {idx + 1}.
                    </span>
                    <span className="flex-1 min-w-0 break-words">{step.replace(/^(\d+\.\s*)+/, '')}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      )}

      {/* Code Editor Window: Positioned directly below the intuition and steps */}
      {!data.isTheory && renderCodeEditor(isMobile)}

      {/* AI Doubt Mentor Callout Card */}
      <div className="rounded-2xl border border-purple-500/25 bg-gradient-to-r from-purple-950/30 via-indigo-950/20 to-black p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-purple-500/20 border border-purple-500/30 text-purple-300 shrink-0">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-white">Have doubts about this implementation?</h4>
            <p className="text-[11px] sm:text-xs text-slate-300">
              Ask AI to dry run the code with test cases or explain line-by-line.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setActiveView('chat');
            setMobileTab('chat');
          }}
          className="w-full sm:w-auto px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-95 shrink-0"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Ask AI About This Code</span>
        </button>
      </div>
    </div>
  );

  // ─────────────────────────────────────────────────────────────────────────────
  // SUB-RENDER: AI Doubt Solver Chat View
  // ─────────────────────────────────────────────────────────────────────────────
  const renderChatContent = () => (
    <div className="space-y-4 animate-fadeIn">
      {/* Problem Context Header Card */}
      <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-purple-950/40 via-indigo-950/30 to-black border border-purple-500/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-lg">
        <div className="flex items-center gap-3 min-w-0">
          <div className="p-2.5 rounded-xl bg-purple-500/20 border border-purple-500/30 text-purple-300 shrink-0">
            <Bot className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-[10px] font-mono uppercase text-purple-400 font-bold tracking-wider">
                AI Doubt Mentor Active
              </span>
              <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${diffBadgeColor}`}>
                {data.difficulty}
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-bold text-white truncate">
              Clarify Doubts for #{data.leetcodeId} {data.title}
            </h3>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setActiveView('editorial');
            setMobileTab('solutions');
          }}
          className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 shrink-0"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>View Editorial &amp; Code</span>
        </button>
      </div>

      {/* Chat Container */}
      <div className="rounded-2xl border border-white/10 bg-slate-950/70 overflow-hidden shadow-2xl">
        <ProblemChat
          problemId={String(data.leetcodeId || problem.leetcodeId)}
          problemTitle={data.title}
          difficulty={data.difficulty}
          pattern={data.pattern}
          topics={problem.topic ? [problem.topic] : [data.pattern]}
          description={data.statement}
          constraints={data.constraints}
          language={selectedLanguage}
          sourceCode={currentCode}
          messagesMaxHeightClass="min-h-[360px] max-h-[50vh] sm:max-h-[58vh]"
          suggestionChips={[
            'Explain optimal intuition simply',
            'Walk me through the code step-by-step',
            'Why this data structure?',
            'What edge cases could break this?',
            'Explain time and space complexity',
          ]}
        />
      </div>
    </div>
  );

  return (
    <div
      ref={backdropRef}
      className={`fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-end sm:items-center justify-center ${
        isFullscreen ? 'p-0' : 'p-0 sm:p-3 md:p-4'
      }`}
      onClick={handleBackdropClick}
    >
      {/* Modal panel */}
      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchCancel}
        style={{
          transform: swipeOffset !== 0 ? `translateX(${swipeOffset}px)` : 'none',
          transition: isSwiping ? 'none' : 'transform 0.24s cubic-bezier(0.16, 1, 0.3, 1)',
          willChange: isSwiping ? 'transform' : 'auto',
          touchAction: 'pan-y',
        }}
        className={`relative w-full bg-[#0a0c14] shadow-2xl flex flex-col overflow-hidden text-slate-100 ${
          isFullscreen
            ? 'h-full w-full max-w-none rounded-none border-0'
            : 'sm:max-w-4xl lg:max-w-7xl h-[94vh] sm:h-[92vh] border border-white/10 rounded-t-2xl sm:rounded-2xl'
        }`}
      >
        {/* ── Sticky Header ── */}
        <div className="flex-shrink-0 px-4 py-3 sm:px-6 sm:py-4 border-b border-white/10 bg-[#0a0c14]">
          <div className={isFullscreen ? 'max-w-7xl mx-auto w-full' : 'w-full'}>
            {/* Top row: badges on left + external links & actions on right */}
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                <span className="text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/25 uppercase font-mono whitespace-nowrap">
                  TakeUForward · A2Z
                </span>
                <span className={`text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full border ${diffBadgeColor}`}>
                  {data.difficulty}
                </span>
                <span className="text-[9px] sm:text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-slate-400 border border-white/10 font-mono hidden sm:inline">
                  {data.pattern}
                </span>
              </div>

              {/* Action buttons (Cleanly spaced without overlapping) */}
              <div className="flex items-center gap-1.5 flex-shrink-0">
                {/* Desktop problem stepper in header */}
                {(onPrevious || onNext) && (
                  <div className="hidden sm:flex items-center gap-0.5 bg-white/5 border border-white/10 rounded-lg p-0.5">
                    <button
                      type="button"
                      disabled={!onPrevious}
                      onClick={onPrevious}
                      className="p-1 rounded text-slate-400 hover:text-white disabled:opacity-25 transition-all cursor-pointer"
                      title="Previous Problem"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    {currentIndex !== undefined && totalCount !== undefined && (
                      <span className="text-[10px] font-mono text-slate-400 px-1">
                        {currentIndex + 1}/{totalCount}
                      </span>
                    )}
                    <button
                      type="button"
                      disabled={!onNext}
                      onClick={onNext}
                      className="p-1 rounded text-slate-400 hover:text-white disabled:opacity-25 transition-all cursor-pointer"
                      title="Next Problem"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {data.articleUrl && (
                  <a
                    href={data.articleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-1.5 sm:px-2 sm:py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 transition-all flex items-center gap-1"
                    title="TakeUForward Article"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span className="hidden md:inline text-[11px] font-semibold">TUF</span>
                  </a>
                )}
                {data.youtubeUrl && (
                  <a
                    href={data.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-1.5 sm:px-2 sm:py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 transition-all flex items-center gap-1"
                    title="YouTube Video"
                  >
                    <Youtube className="w-3.5 h-3.5" />
                    <span className="hidden md:inline text-[11px] font-semibold">Video</span>
                  </a>
                )}
                <a
                  href={data.leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="p-1.5 sm:px-2 sm:py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 border border-white/10 transition-all flex items-center gap-1"
                  title="LeetCode"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden md:inline text-[11px] font-semibold">LC</span>
                </a>

                {/* AI Doubt Solver Header Button */}
                <button
                  type="button"
                  onClick={() => {
                    const next = activeView === 'chat' ? 'editorial' : 'chat';
                    setActiveView(next);
                    setMobileTab(next === 'chat' ? 'chat' : 'solutions');
                  }}
                  className={`p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg border transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeView === 'chat'
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white border-purple-400 shadow-md shadow-purple-600/30 font-bold'
                      : 'bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border-purple-500/30 font-semibold'
                  }`}
                  title={activeView === 'chat' ? 'Back to Editorial' : 'Ask AI Doubt Solver'}
                >
                  <Bot className="w-3.5 h-3.5 text-cyan-300" />
                  <span className="text-[11px]">Ask AI</span>
                  {activeView === 'chat' ? (
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  ) : null}
                </button>

                <button
                  type="button"
                  onClick={() => setIsFullscreen(!isFullscreen)}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-slate-400 hover:text-white border border-white/10 transition-colors hidden sm:inline-flex"
                  title={isFullscreen ? 'Exit Full Screen' : 'Full Screen'}
                >
                  {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-slate-400 hover:text-white border border-white/10 transition-colors"
                  title="Close (Esc)"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Problem Title & Mobile Problem Stepper */}
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base sm:text-xl font-bold text-white leading-tight min-w-0 truncate">
                <span className="text-slate-500 font-mono text-sm">#{data.leetcodeId} </span>
                {data.title}
              </h2>

              {/* Mobile compact problem stepper indicator */}
              {(onPrevious || onNext) && currentIndex !== undefined && totalCount !== undefined && (
                <span className="sm:hidden text-[10px] font-mono text-slate-400 px-2 py-0.5 rounded-md bg-white/5 border border-white/10 shrink-0">
                  {currentIndex + 1}/{totalCount}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* ── Sub-header Navigation (Mobile Tabs & Desktop Layout Switcher) ── */}
        <div className="flex-shrink-0 px-4 sm:px-6 py-2 border-b border-white/10 bg-[#080911] flex items-center justify-between gap-2">
          {/* MOBILE NAVIGATION TABS */}
          <div className="flex lg:hidden items-center gap-1 p-0.5 rounded-xl bg-black/40 border border-white/10 w-full sm:w-auto overflow-x-auto no-scrollbar">
            {!data.isTheory && (
              <button
                type="button"
                onClick={() => {
                  setMobileTab('solutions');
                  setActiveView('editorial');
                }}
                className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  mobileTab === 'solutions' && activeView === 'editorial'
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Solutions &amp; Code</span>
                {currentApproach && (
                  <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-white/20 text-white font-bold">
                    {currentApproach.tag}
                  </span>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setMobileTab('statement');
                setActiveView('editorial');
              }}
              className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
                (mobileTab === 'statement' || data.isTheory) && activeView === 'editorial'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Problem Details</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileTab('chat');
                setActiveView('chat');
              }}
              className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
                mobileTab === 'chat' || activeView === 'chat'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Bot className="w-3.5 h-3.5 text-cyan-400" />
              <span>Ask AI</span>
            </button>
          </div>

          {/* DESKTOP NAVIGATION & SPLIT-VIEW CONTROLS */}
          <div className="hidden lg:flex items-center justify-between w-full">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 p-0.5 rounded-xl bg-black/40 border border-white/10">
                <button
                  type="button"
                  onClick={() => setActiveView('editorial')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeView === 'editorial'
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Editorial &amp; Code</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveView('chat')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeView === 'chat'
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Bot className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Ask AI Mentor</span>
                  <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30 font-bold">
                    Doubt Solver
                  </span>
                </button>
              </div>

              {/* Layout Switcher on Desktop (Side-by-Side Split View vs Full Width) */}
              {activeView === 'editorial' && !data.isTheory && (
                <div className="flex items-center gap-1 p-0.5 rounded-xl bg-black/30 border border-white/10">
                  <button
                    type="button"
                    onClick={() => setDesktopLayout('split')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                      desktopLayout === 'split'
                        ? 'bg-white/15 text-white shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                    title="Side-by-Side: Problem & Intuition on left, Code on right"
                  >
                    <Columns2 className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Split Screen</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDesktopLayout('unified')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                      desktopLayout === 'unified'
                        ? 'bg-white/15 text-white shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                    title="Single Column: Continuous full-width view"
                  >
                    <LayoutList className="w-3.5 h-3.5 text-amber-400" />
                    <span>Full Width</span>
                  </button>
                </div>
              )}
            </div>

            <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-mono">
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>
                {activeView === 'chat'
                  ? 'Instant doubt resolution powered by Gemini'
                  : desktopLayout === 'split'
                  ? 'Synchronized dual viewports: changing approach updates both intuition and code'
                  : 'Continuous full-width editorial flow'}
              </span>
            </div>
          </div>
        </div>

        {/* ── Scrollable Body ── */}
        <div
          className={`flex-1 min-h-0 px-4 py-4 sm:px-6 sm:py-5 ${
            desktopLayout === 'split' && activeView !== 'chat' && mobileTab !== 'chat'
              ? 'overflow-y-auto lg:overflow-hidden'
              : 'overflow-y-auto overscroll-contain'
          }`}
        >
          <div className={isFullscreen ? 'max-w-7xl mx-auto w-full h-full min-h-0 flex flex-col' : 'w-full h-full min-h-0 flex flex-col'}>
            {activeView === 'chat' || mobileTab === 'chat' ? (
              renderChatContent()
            ) : (
              <>
                {/* ── DESKTOP SPLIT VIEW ── */}
                {!data.isTheory && (
                  <div
                    className={`${
                      desktopLayout === 'split'
                        ? 'hidden lg:grid lg:grid-cols-2 gap-6 h-full min-h-0'
                        : 'hidden'
                    }`}
                  >
                    {/* Left Column: Problem Statement + Intuition + Steps */}
                    <div className="overflow-y-auto overscroll-contain pr-3 pb-16 space-y-4 rounded-xl custom-scrollbar h-full min-h-0">
                      {/* Sub-navigation for Left Column: Focus on Algorithm Steps or Problem Statement */}
                      <div className="sticky top-0 z-10 py-1 bg-[#0a0c14]/90 backdrop-blur-sm flex items-center justify-between gap-2 border-b border-white/5">
                        <div className="flex items-center gap-1 p-0.5 rounded-xl bg-black/50 border border-white/10 text-xs">
                          <button
                            type="button"
                            onClick={() => setSplitLeftTab('algorithm')}
                            className={`px-3 py-1 rounded-lg font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                              splitLeftTab === 'algorithm'
                                ? 'bg-indigo-600 text-white shadow-sm'
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            <Sparkles className="w-3 h-3 text-amber-400" />
                            <span>Algorithm &amp; Steps</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setSplitLeftTab('statement')}
                            className={`px-3 py-1 rounded-lg font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                              splitLeftTab === 'statement'
                                ? 'bg-indigo-600 text-white shadow-sm'
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            <BookOpen className="w-3 h-3 text-indigo-400" />
                            <span>Problem Statement</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setSplitLeftTab('all')}
                            className={`px-2.5 py-1 rounded-lg font-semibold transition-all flex items-center gap-1 cursor-pointer ${
                              splitLeftTab === 'all'
                                ? 'bg-indigo-600 text-white shadow-sm'
                                : 'text-slate-400 hover:text-white'
                            }`}
                            title="Show both Algorithm Steps and Problem Statement"
                          >
                            <span>Both</span>
                          </button>
                        </div>
                      </div>

                      {/* Selected Approach Intuition & Algorithm Steps in Split View */}
                      {(splitLeftTab === 'algorithm' || splitLeftTab === 'all') && currentApproach && (
                        <div className="rounded-2xl border border-white/10 bg-black/30 p-4 sm:p-5 space-y-4">
                          <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                            <div className="flex items-center gap-2">
                              <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded border ${currentApproach.badgeColor}`}>
                                {currentApproach.tag}
                              </span>
                              <h3 className="text-sm font-bold text-white">{getCleanApproachTitle(currentApproach, safeApproachIndex)}</h3>
                            </div>
                            <div className="flex items-center gap-1.5 font-mono text-[11px] flex-shrink-0">
                              <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-semibold whitespace-nowrap" title={currentApproach.timeComplexity}>
                                ⏱ {getShortComplexity(currentApproach.timeComplexity)}
                              </span>
                              <span className="px-2 py-0.5 rounded-md bg-purple-500/10 text-purple-300 border border-purple-500/20 font-semibold whitespace-nowrap" title={currentApproach.spaceComplexity}>
                                💾 {getShortComplexity(currentApproach.spaceComplexity)}
                              </span>
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                              Core Algorithmic Insight
                            </h4>
                            <p className="text-xs sm:text-sm text-slate-100 leading-relaxed bg-black/40 p-3.5 rounded-xl border border-white/5 whitespace-pre-line font-sans">
                              {currentApproach.intuition}
                            </p>
                          </div>

                          {currentApproach.algorithmSteps?.length > 0 && (
                            <div className="space-y-2">
                              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                                <ListOrdered className="w-3.5 h-3.5 text-cyan-400" />
                                Step-by-Step Algorithm
                              </h4>
                              <ol className="space-y-2">
                                {currentApproach.algorithmSteps.map((step, idx) => (
                                  <li
                                    key={idx}
                                    className="text-xs sm:text-[13.5px] text-slate-200 bg-black/30 px-3.5 py-2.5 rounded-xl border border-white/5 flex items-start gap-2.5 leading-relaxed font-sans"
                                  >
                                    <span className="font-mono text-xs font-bold text-indigo-400 flex-shrink-0 mt-0.5">
                                      {idx + 1}.
                                    </span>
                                    <span className="flex-1 min-w-0 break-words">{step.replace(/^(\d+\.\s*)+/, '')}</span>
                                  </li>
                                ))}
                              </ol>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Problem Statement Card */}
                      {(splitLeftTab === 'statement' || splitLeftTab === 'all') && renderProblemStatementCard()}
                    </div>

                    {/* Right Column: Approach Selector + Code Editor + Complexity */}
                    <div className="overflow-y-auto overscroll-contain pl-1 pb-16 space-y-4 rounded-xl custom-scrollbar h-full min-h-0 flex flex-col">
                      {/* Approach Selector Bar - Only show selector if multiple approaches are available */}
                      {availableApproaches.length > 1 && (
                        <div className="flex items-stretch gap-1.5 p-1 rounded-xl bg-black/40 border border-white/10 overflow-x-auto no-scrollbar">
                          {availableApproaches.map((app, idx) => {
                            const isSelected = safeApproachIndex === idx;
                            const activeClass =
                              app.tag === 'BRUTE'
                                ? 'bg-rose-600 text-white shadow-sm shadow-rose-600/30'
                                : app.tag === 'BETTER'
                                ? 'bg-amber-600 text-white shadow-sm shadow-amber-600/30'
                                : 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/30';
                            const icon = app.tag === 'BRUTE' ? '🔴' : app.tag === 'BETTER' ? '🟡' : '🟢';

                            return (
                              <button
                                key={app.id || idx}
                                type="button"
                                onClick={() => setSelectedApproachIndex(idx)}
                                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ${
                                  isSelected ? activeClass : 'text-slate-400 hover:text-white hover:bg-white/5'
                                }`}
                              >
                                <span>{icon}</span>
                                <span>{getApproachButtonLabel(app, idx)}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {renderCodeEditor(false)}
                    </div>
                  </div>
                )}

                {/* ── DESKTOP UNIFIED VIEW ── */}
                <div
                  className={`${
                    desktopLayout === 'unified' || data.isTheory
                      ? 'hidden lg:block space-y-5 max-w-5xl mx-auto'
                      : 'hidden'
                  }`}
                >
                  {data.isTheory ? renderStatementTabView() : renderUnifiedSolutionsView(false)}
                </div>

                {/* ── MOBILE VIEW: Intuition + Code unified together ── */}
                <div className="lg:hidden space-y-4">
                  {mobileTab === 'solutions' && !data.isTheory && renderUnifiedSolutionsView(true)}
                  {(mobileTab === 'statement' || data.isTheory) && renderStatementTabView()}
                </div>
              </>
            )}
          </div>
        </div>

        {/* ── Footer: Navigation & Close ── */}
        <div className="flex-shrink-0 px-4 py-2.5 sm:px-6 border-t border-white/10 bg-[#0a0c14]">
          <div
            className={`flex items-center justify-between text-[10px] sm:text-xs text-slate-500 font-mono ${
              isFullscreen ? 'max-w-7xl mx-auto w-full' : 'w-full'
            }`}
          >
            {/* Mobile Thumb Navigation (Prev / Next problem buttons) */}
            <div className="flex items-center gap-1.5">
              {(onPrevious || onNext) && (
                <div className="flex sm:hidden items-center gap-1">
                  <button
                    type="button"
                    disabled={!onPrevious}
                    onClick={onPrevious}
                    className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white disabled:opacity-25 border border-white/10 text-xs font-semibold flex items-center gap-1 transition-all"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    disabled={!onNext}
                    onClick={onNext}
                    className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white disabled:opacity-25 border border-white/10 text-xs font-semibold flex items-center gap-1 transition-all"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
              <span className="truncate max-w-[140px] sm:max-w-xs">{data.topic}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsFullscreen(!isFullscreen)}
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-xs font-semibold border border-white/10 transition-colors"
                title={isFullscreen ? 'Exit Full Screen' : 'Full Screen'}
              >
                {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                <span>{isFullscreen ? 'Windowed' : 'Full Screen'}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-shrink-0 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
