'use client';

export const dynamic = 'force-dynamic';

import React, { useState, useEffect, useMemo, Suspense, useRef } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { problemStore } from '@/lib/store';
import { Problem, Difficulty, CodeSolutions, ApproachCodeItem } from '@/lib/types';
import { formatNextReviewRelative } from '@/lib/sm2';
import {
  Eye,
  EyeOff,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Brain,
  CheckCircle,
  Clock,
  Code2,
  AlertTriangle,
  Zap,
  ListOrdered,
  Tag,
  ArrowLeft,
  ExternalLink,
  RefreshCw,
  Compass,
  BookOpen,
  Youtube,
  Layers,
  Globe,
  CheckCircle2,
  FolderOpen,
  Filter,
  LayoutGrid,
  Copy,
  Check,
  GraduationCap,
  Database,
  Maximize2,
  Minimize2,
  WrapText,
} from 'lucide-react';

import { enhanceProblemWithKnownSolution, isCodeStub, isSyntheticHallucinatedCode, isTextStub } from '@/lib/problemLibrary';
import { getApproachButtonLabel, getCleanApproachTitle } from '@/lib/striverArticleData';
import { formatLatexMath } from '@/lib/leetcode';
import { isMeaningfulStatement, toFlashcard } from '@/lib/flashcards';
import {
  ALL_SHEETS,
  STRIVER_A2Z,
  NEETCODE_150,
  NEETCODE_250,
  GEEKSFORGEEKS_DSA,
  RoadmapSheet,
  filterSolvedProblemsBySheet,
  calculateSheetProgress,
} from '@/lib/sheetsData';
import { Flashcard } from '@/components/Flashcard';
import { ReviewDeckHub } from '@/components/ReviewDeckHub';
import { SheetTopicDrawer } from '@/components/SheetTopicDrawer';
import confetti from 'canvas-confetti';

export type ReviewSection = 'leetcode' | 'striverA2Z' | 'neetcode150' | 'neetcode250' | 'geeksforgeeks';

function ReviewContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const targetId = searchParams.get('id');
  const sectionParam = (searchParams.get('section') || searchParams.get('sheet')) as ReviewSection | null;
  const topicParam = searchParams.get('topic') || searchParams.get('step') || '';
  const scopeParam = searchParams.get('scope') as 'solved' | 'due' | 'all' | null;
  const isAllParam = searchParams.get('all') === 'true';
  const modeParam = searchParams.get('mode');

  // Page View: 'hub' (Curriculum Decks overview) vs 'session' (Active Card Review)
  const [reviewView, setReviewView] = useState<'hub' | 'session'>(() => {
    if (sectionParam || topicParam || targetId || isAllParam || scopeParam) {
      return 'session';
    }
    return 'hub';
  });

  // Master Section: LeetCode Synced vs Striver A2Z vs NeetCode 150 vs NeetCode 250 vs GeeksforGeeks
  const [activeSection, setActiveSection] = useState<ReviewSection>(() => {
    if (sectionParam === 'striverA2Z' || sectionParam === 'neetcode150' || sectionParam === 'neetcode250' || sectionParam === 'geeksforgeeks') {
      return sectionParam;
    }
    return 'leetcode';
  });

  // Selected Step / Topic for Sheet sections
  const [selectedTopic, setSelectedTopic] = useState<string>(topicParam);

  // Scope for Sheet sections: 'solved' (default), 'due', or 'all'
  const [sheetScope, setSheetScope] = useState<'solved' | 'due' | 'all'>(() => {
    if (scopeParam === 'all' || isAllParam) return 'all';
    if (scopeParam === 'due') return 'due';
    return 'solved';
  });

  // Mode for LeetCode section: 'due' vs 'all'
  const [leetcodeMode, setLeetcodeMode] = useState<'due' | 'all'>(isAllParam ? 'all' : 'due');

  // View mode: 'walkthrough' vs 'flashcard'
  const [viewMode, setViewMode] = useState<'walkthrough' | 'flashcard'>(modeParam === 'flashcard' ? 'flashcard' : 'walkthrough');

  // Drawer state for choosing roadmap steps
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Pattern clue challenge state for NeetCode cards
  const [showPatternClue, setShowPatternClue] = useState(false);

  // All problems stored locally in memory / DB
  const [userProblems, setUserProblems] = useState<Problem[]>(() => problemStore.getProblems());
  const [loading, setLoading] = useState(false);

  // Active review problems queue
  const [problems, setProblems] = useState<Problem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);
  const [activeTab, setActiveTab] = useState<
    'approach' | 'intuition' | 'bruteForce' | 'betterApproach' | 'strategy' | 'dryRun' | 'complexity' | 'commonMistakes' | 'edgeCases' | 'pattern' | 'similar' | 'code' | 'mySubmission'
  >('approach');
  const [selectedApproachIndex, setSelectedApproachIndex] = useState(0);
  const [codeLanguage, setCodeLanguage] = useState<'cpp' | 'python' | 'typescript' | 'java'>('cpp');
  const [selectedCodeApproach, setSelectedCodeApproach] = useState<'brute' | 'better' | 'optimal' | 'mySubmission'>('optimal');
  const [copiedCode, setCopiedCode] = useState(false);
  const [isCodeExpanded, setIsCodeExpanded] = useState(false);
  const [isCodeWrapped, setIsCodeWrapped] = useState(false);
  const [metrics, setMetrics] = useState(() => problemStore.getTelemetryMetrics());
  const [totalDue, setTotalDue] = useState(0);
  const [sessionSeconds, setSessionSeconds] = useState(0);

  // AI Re-explain state
  const [reExplaining, setReExplaining] = useState(false);
  const [reExplainMsg, setReExplainMsg] = useState('');

  // 1. Synchronize URL searchParams changes
  useEffect(() => {
    const sParam = (searchParams.get('section') || searchParams.get('sheet')) as ReviewSection | null;
    if (sParam && (sParam === 'striverA2Z' || sParam === 'neetcode150' || sParam === 'neetcode250' || sParam === 'geeksforgeeks' || sParam === 'leetcode')) {
      setActiveSection(sParam);
      setReviewView('session');
    }
    const tParam = searchParams.get('topic') || searchParams.get('step');
    if (tParam !== null && tParam !== undefined && tParam !== '') {
      setSelectedTopic(tParam);
      setReviewView('session');
    }
    const scParam = searchParams.get('scope') as 'solved' | 'due' | 'all' | null;
    if (scParam === 'all' || scParam === 'due' || scParam === 'solved') {
      setSheetScope(scParam);
    }
    if (searchParams.get('all') === 'true') {
      setLeetcodeMode('all');
    }
  }, [searchParams]);

  // 2. Fetch fresh problems from /api/problems on mount & subscribe to changes
  useEffect(() => {
    const refresh = () => setUserProblems(problemStore.getProblems());
    refresh();

    fetch('/api/problems')
      .then((res) => res.json())
      .then((json) => {
        if (json.success && Array.isArray(json.data)) {
          if (json.data.length > 0) {
            problemStore.recordSubmissions(json.data);
          }
          setUserProblems(json.data);
          if (json.metrics) setMetrics(json.metrics);
        }
      })
      .catch(() => {});

    return problemStore.subscribe(refresh);
  }, []);

  // 3. Compute section progress stats for the top cockpit tabs
  const todayStart = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const leetcodeDueCount = useMemo(() => {
    return userProblems.filter((p) => new Date(p.nextReview) <= todayStart).length;
  }, [userProblems, todayStart]);

  const striverProgress = useMemo(() => {
    return calculateSheetProgress(STRIVER_A2Z, userProblems);
  }, [userProblems]);

  const nc150Progress = useMemo(() => {
    return calculateSheetProgress(NEETCODE_150, userProblems);
  }, [userProblems]);

  const nc250Progress = useMemo(() => {
    return calculateSheetProgress(NEETCODE_250, userProblems);
  }, [userProblems]);

  const gfgProgress = useMemo(() => {
    return calculateSheetProgress(GEEKSFORGEEKS_DSA, userProblems);
  }, [userProblems]);

  // Current roadmap sheet if in a sheet section
  const currentSheet: RoadmapSheet | null = useMemo(() => {
    if (activeSection === 'striverA2Z') return STRIVER_A2Z;
    if (activeSection === 'neetcode150') return NEETCODE_150;
    if (activeSection === 'neetcode250') return NEETCODE_250;
    if (activeSection === 'geeksforgeeks') return GEEKSFORGEEKS_DSA;
    return null;
  }, [activeSection]);

  const currentSheetProgress = useMemo(() => {
    if (activeSection === 'striverA2Z') return striverProgress;
    if (activeSection === 'neetcode150') return nc150Progress;
    if (activeSection === 'neetcode250') return nc250Progress;
    if (activeSection === 'geeksforgeeks') return gfgProgress;
    return striverProgress;
  }, [activeSection, striverProgress, nc150Progress, nc250Progress, gfgProgress]);

  // 4. Rebuild the review queue whenever activeSection, selectedTopic, sheetScope, leetcodeMode, or userProblems change
  useEffect(() => {
    let queue: Problem[] = [];

    if (activeSection === 'leetcode') {
      const allEnhanced = userProblems.map((p) => enhanceProblemWithKnownSolution(p));
      if (leetcodeMode === 'due') {
        queue = allEnhanced.filter((p) => new Date(p.nextReview) <= todayStart);
      } else {
        queue = allEnhanced;
      }
    } else if (currentSheet) {
      queue = filterSolvedProblemsBySheet(
        currentSheet,
        userProblems,
        selectedTopic || undefined,
        sheetScope
      ).map((p) => enhanceProblemWithKnownSolution(p));
    }

    // If targetId is provided in URL, prioritize that problem
    if (targetId && !queue.some((p) => p.id === targetId || p.slug === targetId || String(p.leetcodeId) === targetId)) {
      const single = problemStore.getProblem(targetId);
      if (single) {
        queue = [enhanceProblemWithKnownSolution(single), ...queue];
      }
    }

    setProblems(queue);
    setTotalDue(queue.length);

    if (targetId && queue.length > 0) {
      const foundIdx = queue.findIndex(
        (p) => p.id === targetId || p.slug === targetId || String(p.leetcodeId) === targetId
      );
      if (foundIdx !== -1) {
        setCurrentIndex(foundIdx);
      } else {
        setCurrentIndex(0);
      }
    } else {
      setCurrentIndex(0);
    }
    setIsRevealed(false);
    setShowPatternClue(false);
    setActiveTab('approach');
  }, [activeSection, selectedTopic, sheetScope, leetcodeMode, userProblems, currentSheet, targetId, todayStart]);

  // Session timer: counts up from 00:00
  useEffect(() => {
    const interval = setInterval(() => {
      setSessionSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const currentProblem: Problem | undefined = problems[currentIndex];

  // Confetti when all reviews in current queue are done
  useEffect(() => {
    if (!loading && !currentProblem && totalDue > 0) {
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {
        /* ignore */
      }
    }
  }, [loading, currentProblem, totalDue]);

  // Handle Switching Sections cleanly
  const handleSectionSwitch = (newSection: ReviewSection) => {
    setActiveSection(newSection);
    setSelectedTopic('');
    setCurrentIndex(0);
    setIsRevealed(false);
    setShowPatternClue(false);
    setActiveTab('approach');
    setReviewView('session');

    const params = new URLSearchParams(window.location.search);
    params.set('section', newSection);
    params.delete('sheet');
    params.delete('topic');
    params.delete('step');
    params.delete('id');
    window.history.replaceState(null, '', `?${params.toString()}`);
  };

  // Handle Switching Steps/Topics within a Sheet
  const handleTopicSelect = (newTopic: string, newScope?: 'solved' | 'due' | 'all') => {
    setSelectedTopic(newTopic);
    if (newScope) {
      setSheetScope(newScope);
    }
    setCurrentIndex(0);
    setIsRevealed(false);
    setShowPatternClue(false);
    setActiveTab('approach');
    setReviewView('session');

    const params = new URLSearchParams(window.location.search);
    if (newTopic) {
      params.set('topic', newTopic);
    } else {
      params.delete('topic');
      params.delete('step');
    }
    if (newScope) {
      params.set('scope', newScope);
    }
    params.delete('id');
    window.history.replaceState(null, '', `?${params.toString()}`);
  };

  // Launching a specific deck from Deck Hub
  const handleDeckSelect = (
    section: ReviewSection,
    scope: 'solved' | 'due' | 'all' = 'solved',
    topic: string = ''
  ) => {
    setActiveSection(section);
    setSelectedTopic(topic);
    if (section === 'leetcode') {
      setLeetcodeMode(scope === 'due' ? 'due' : 'all');
    } else {
      setSheetScope(scope);
    }
    setReviewView('session');
    setCurrentIndex(0);
    setIsRevealed(false);
    setShowPatternClue(false);
    setActiveTab('approach');

    const params = new URLSearchParams();
    params.set('section', section);
    if (topic) params.set('topic', topic);
    params.set('scope', scope);
    window.history.replaceState(null, '', `?${params.toString()}`);
  };

  // Open Step Drawer for a specific sheet
  const handleOpenStepDrawer = (sheetId: 'striverA2Z' | 'neetcode150' | 'neetcode250' | 'geeksforgeeks') => {
    setActiveSection(sheetId);
    setIsDrawerOpen(true);
  };

  // Handle SM-2 Spaced Repetition Rating
  const handleSM2Rating = async (quality: number) => {
    if (!currentProblem) return;

    const reviewedId = currentProblem.id;

    // Optimistically advance next problem into place with safe index clamping
    setProblems((prev) => {
      const nextQueue = prev.filter((p) => p.id !== reviewedId);
      setCurrentIndex((curr) => (curr >= nextQueue.length ? Math.max(0, nextQueue.length - 1) : curr));
      return nextQueue;
    });
    setIsRevealed(false);
    setShowPatternClue(false);
    setActiveTab('approach');

    // Always update locally first — works fully offline, persists to localStorage
    problemStore.updateSM2(reviewedId, quality);

    // Fire-and-forget sync to server (no await, never blocks UI or throws)
    fetch(`/api/problems/${reviewedId}/review`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quality }),
    }).catch(() => {
      // Silently ignore — local update already persisted above
    });
  };

  // Global Keyboard shortcuts: Space = flip, 1-4 = rate
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)) return;

      if (e.code === 'Space') {
        e.preventDefault();
        setIsRevealed((prev) => !prev);
      } else if (e.key === '1') {
        handleSM2Rating(1);
      } else if (e.key === '2') {
        handleSM2Rating(2);
      } else if (e.key === '3') {
        handleSM2Rating(4);
      } else if (e.key === '4') {
        handleSM2Rating(5);
      } else if (e.key === 'ArrowRight') {
        if (currentIndex < problems.length - 1) {
          setCurrentIndex((idx) => idx + 1);
          setIsRevealed(false);
        }
      } else if (e.key === 'ArrowLeft') {
        if (currentIndex > 0) {
          setCurrentIndex((idx) => idx - 1);
          setIsRevealed(false);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentProblem, currentIndex, problems.length]);

  // ── Touch swipe support for mobile problem navigation (swipe left = next, swipe right = prev) ──
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const touchStartTimeRef = useRef<number>(0);
  const gestureDirectionRef = useRef<'horizontal' | 'vertical' | null>(null);
  const isTrackingRef = useRef<boolean>(false);
  const [swipeOffset, setSwipeOffset] = useState<number>(0);
  const [isSwiping, setIsSwiping] = useState<boolean>(false);

  const handleTouchStart = (e: React.TouchEvent) => {
    const target = e.target as HTMLElement | null;
    // Do not capture swipe if touching code blocks, scrollable containers, inputs, or buttons
    if (
      target?.closest('pre') ||
      target?.closest('code') ||
      target?.closest('.custom-scrollbar') ||
      target?.closest('button') ||
      target?.closest('a') ||
      target?.closest('input') ||
      target?.closest('textarea') ||
      target?.closest('select') ||
      target?.closest('[role="button"]')
    ) {
      isTrackingRef.current = false;
      return;
    }
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
    touchStartTimeRef.current = Date.now();
    isTrackingRef.current = true;
    gestureDirectionRef.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isTrackingRef.current || touchStartXRef.current === null || touchStartYRef.current === null) return;
    const currentX = e.touches[0].clientX;
    const currentY = e.touches[0].clientY;
    const diffX = currentX - touchStartXRef.current;
    const diffY = currentY - touchStartYRef.current;

    // Detect gesture intention early
    if (gestureDirectionRef.current === null) {
      if (Math.abs(diffX) < 6 && Math.abs(diffY) < 6) return;

      if (Math.abs(diffY) > Math.abs(diffX)) {
        // Vertical scroll within the problem/code review! Release tracking
        gestureDirectionRef.current = 'vertical';
        isTrackingRef.current = false;
        setIsSwiping(false);
        setSwipeOffset(0);
        return;
      } else {
        // Horizontal swipe!
        gestureDirectionRef.current = 'horizontal';
        setIsSwiping(true);
      }
    }

    if (gestureDirectionRef.current === 'horizontal') {
      const isBoundary = (diffX > 0 && currentIndex === 0) || (diffX < 0 && currentIndex >= problems.length - 1);
      const damping = isBoundary ? 0.25 : 0.65;
      const clamped = Math.sign(diffX) * Math.min(90, Math.abs(diffX) * damping);
      setSwipeOffset(clamped);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!isTrackingRef.current || gestureDirectionRef.current !== 'horizontal' || touchStartXRef.current === null) {
      isTrackingRef.current = false;
      gestureDirectionRef.current = null;
      touchStartXRef.current = null;
      touchStartYRef.current = null;
      setSwipeOffset(0);
      setIsSwiping(false);
      return;
    }

    const endX = e.changedTouches[0].clientX;
    const diffX = endX - touchStartXRef.current;
    const elapsed = Math.max(1, Date.now() - touchStartTimeRef.current);
    const velocity = Math.abs(diffX) / elapsed; // px per ms

    const isSwipe = Math.abs(diffX) > 40 || (Math.abs(diffX) > 25 && velocity > 0.28);

    if (isSwipe) {
      if (diffX < 0) {
        // Swiped LEFT -> Next Problem
        setCurrentIndex((idx) => {
          if (idx < problems.length - 1) {
            setIsRevealed(false);
            return idx + 1;
          }
          return idx;
        });
      } else {
        // Swiped RIGHT -> Previous Problem
        setCurrentIndex((idx) => {
          if (idx > 0) {
            setIsRevealed(false);
            return idx - 1;
          }
          return idx;
        });
      }
    }

    isTrackingRef.current = false;
    gestureDirectionRef.current = null;
    touchStartXRef.current = null;
    touchStartYRef.current = null;
    setSwipeOffset(0);
    setIsSwiping(false);
  };

  const handleTouchCancel = () => {
    isTrackingRef.current = false;
    gestureDirectionRef.current = null;
    touchStartXRef.current = null;
    touchStartYRef.current = null;
    setSwipeOffset(0);
    setIsSwiping(false);
  };

  useEffect(() => {
    setSelectedCodeApproach('optimal');
    setCopiedCode(false);
    setSwipeOffset(0);
  }, [currentProblem?.id]);

  const rawLang = (currentProblem?.language || 'cpp').toLowerCase();
  const probLangKey = rawLang.includes('py')
    ? 'python'
    : rawLang.includes('ts') || rawLang.includes('js')
    ? 'typescript'
    : rawLang.includes('java')
    ? 'java'
    : 'cpp';
  const isUserSubmittedLang =
    probLangKey === codeLanguage &&
    Boolean(currentProblem?.code && !isCodeStub(currentProblem.code) && !isSyntheticHallucinatedCode(currentProblem.code));

  const hasBruteCode = Boolean(
    currentProblem?.bruteForceCode ||
    currentProblem?.approaches?.some(
      (a, idx) => (a.tag === 'BRUTE' || (idx === 0 && (currentProblem.approaches?.length || 0) > 1)) &&
      a.code && Object.values(a.code).some((c) => typeof c === 'string' && c.trim().length > 10 && !isCodeStub(c) && !isSyntheticHallucinatedCode(c))
    )
  );
  const hasBetterCode = Boolean(
    currentProblem?.betterApproachCode ||
    currentProblem?.approaches?.some(
      (a, idx) => (a.tag === 'BETTER' || (idx === 1 && (currentProblem.approaches?.length || 0) > 2)) &&
      a.code && Object.values(a.code).some((c) => typeof c === 'string' && c.trim().length > 10 && !isCodeStub(c) && !isSyntheticHallucinatedCode(c))
    )
  );
  const hasOptimalCode = Boolean(
    currentProblem?.optimalSolutionCode ||
    currentProblem?.solutionCode ||
    currentProblem?.approaches?.some(
      (a, idx) => (a.tag === 'OPTIMAL' || idx === (currentProblem.approaches?.length || 1) - 1) &&
      a.code && Object.values(a.code).some((c) => typeof c === 'string' && c.trim().length > 10 && !isCodeStub(c) && !isSyntheticHallucinatedCode(c))
    )
  );
  const hasUserSubmittedCode = Boolean(
    currentProblem?.code && !isCodeStub(currentProblem.code) && !isSyntheticHallucinatedCode(currentProblem.code)
  );

  // Dynamically resolve all approaches available for the current problem
  const resolvedApproaches: ApproachCodeItem[] = useMemo(() => {
    if (!currentProblem) return [];
    if (currentProblem.approaches && currentProblem.approaches.length > 0) {
      return currentProblem.approaches.filter((app) => {
        if (!app) return false;
        const code = app.code as Record<string, string> | undefined;
        const hasCode = Boolean(code && Object.values(code).some(
          (c) => typeof c === 'string' && c.trim().length > 20 && !isCodeStub(c)
        ));
        const hasIntuition = Boolean(app.intuition && app.intuition.trim().length > 15 && !isTextStub(app.intuition));
        return hasCode || hasIntuition;
      });
    }
    const synth: ApproachCodeItem[] = [];
    if (
      (currentProblem.bruteForce && !isTextStub(currentProblem.bruteForce) && currentProblem.bruteForce.length > 20) ||
      (currentProblem.bruteForceCode && Object.values(currentProblem.bruteForceCode).some((c) => typeof c === 'string' && !isCodeStub(c)))
    ) {
      synth.push({
        id: 'brute',
        name: '1. Brute Force Approach',
        type: 'brute',
        tag: 'BRUTE',
        intuition: currentProblem.bruteForce || 'Brute force approach checking all candidate possibilities.',
        timeComplexity: 'O(N²)',
        spaceComplexity: 'O(1)',
        code: currentProblem.bruteForceCode || {},
      });
    }
    if (
      (currentProblem.betterApproach && !isTextStub(currentProblem.betterApproach) && currentProblem.betterApproach.length > 20) ||
      (currentProblem.betterApproachCode && Object.values(currentProblem.betterApproachCode).some((c) => typeof c === 'string' && !isCodeStub(c)))
    ) {
      const idx = synth.length + 1;
      synth.push({
        id: 'better',
        name: `${idx}. Better Approach`,
        type: 'better',
        tag: 'BETTER',
        intuition: currentProblem.betterApproach || 'Optimized intermediate approach.',
        timeComplexity: 'O(N log N)',
        spaceComplexity: 'O(N)',
        code: currentProblem.betterApproachCode || {},
      });
    }
    if (
      (currentProblem.optimalSolution && !isTextStub(currentProblem.optimalSolution)) ||
      (currentProblem.intuition && !isTextStub(currentProblem.intuition)) ||
      (currentProblem.optimalSolutionCode && Object.values(currentProblem.optimalSolutionCode).some((c) => typeof c === 'string' && !isCodeStub(c))) ||
      (currentProblem.solutionCode && Object.values(currentProblem.solutionCode).some((c) => typeof c === 'string' && !isCodeStub(c)))
    ) {
      const idx = synth.length + 1;
      synth.push({
        id: 'optimal',
        name: synth.length > 0 ? `${idx}. Optimal Solution` : 'Optimal Solution',
        type: 'optimal',
        tag: 'OPTIMAL',
        intuition: currentProblem.optimalSolution || currentProblem.intuition || 'Optimal invariant-based algorithm.',
        algorithmSteps: currentProblem.strategy,
        timeComplexity: currentProblem.timeComplexity || 'O(N)',
        spaceComplexity: currentProblem.spaceComplexity || 'O(1)',
        code: currentProblem.optimalSolutionCode || currentProblem.solutionCode || {},
      });
    }
    return synth;
  }, [currentProblem]);

  const safeApproachIndex = Math.min(
    Math.max(0, selectedApproachIndex),
    Math.max(0, resolvedApproaches.length - 1)
  );
  const currentApproach: ApproachCodeItem | undefined = resolvedApproaches[safeApproachIndex];

  // Align selected approach on problem change (default to optimal approach)
  useEffect(() => {
    if (resolvedApproaches.length > 0) {
      setSelectedApproachIndex(resolvedApproaches.length - 1);
    } else {
      setSelectedApproachIndex(0);
    }
  }, [currentIndex, currentProblem?.id, resolvedApproaches.length]);

  const getActiveApproachCode = (
    approach: ApproachCodeItem | undefined,
    selectedLang: 'cpp' | 'python' | 'typescript' | 'java'
  ): string => {
    if (!approach) return '// Solution code unavailable';

    if (currentProblem?.isTheory) {
      return `// ${currentProblem.title}\n// This is a conceptual / theory lesson. Refer to the TakeUForward article and video lecture above for complete study notes.`;
    }

    const key = selectedLang === 'typescript' ? 'typescript' : selectedLang;
    const codeObj = approach.code as Record<string, string> | undefined;

    if (codeObj && typeof codeObj[key] === 'string' && codeObj[key].trim().length > 10 && !isCodeStub(codeObj[key]) && !isSyntheticHallucinatedCode(codeObj[key])) {
      return codeObj[key];
    }

    if (codeObj) {
      for (const altKey of ['cpp', 'python', 'typescript', 'java']) {
        const alt = codeObj[altKey];
        if (typeof alt === 'string' && alt.trim().length > 10 && !isCodeStub(alt) && !isSyntheticHallucinatedCode(alt)) {
          return alt;
        }
      }
    }

    return `// ${approach.name} implementation in ${selectedLang.toUpperCase()}.\n// Reference available in TakeUForward curriculum.`;
  };

  const getApproachCode = (
    approach: 'brute' | 'better' | 'optimal' | 'mySubmission',
    selectedLang: 'cpp' | 'python' | 'typescript' | 'java'
  ): string => {
    if (!currentProblem) return '// Solution code unavailable';

    if (currentProblem.isTheory) {
      return `// ${currentProblem.title}\n// This is a conceptual / theory lesson. Refer to the TakeUForward article and video lecture above for complete study notes.`;
    }

    const key = selectedLang === 'typescript' ? 'typescript' : selectedLang;

    // 1. Explicit user submission request
    if (approach === 'mySubmission') {
      if (currentProblem.code && !isCodeStub(currentProblem.code) && !isSyntheticHallucinatedCode(currentProblem.code)) {
        return currentProblem.code;
      }
      return `// No personal submission recorded for this problem yet.`;
    }

    // 2. Identify the target approach object
    if (approach === 'brute') {
      const brute = resolvedApproaches.find((a) => a.tag === 'BRUTE') || (resolvedApproaches.length > 1 ? resolvedApproaches[0] : undefined);
      if (brute) return getActiveApproachCode(brute, selectedLang);
      if (currentProblem.bruteForceCode) {
        const c = (currentProblem.bruteForceCode as Record<string, string>)[key];
        if (c && c.trim().length > 10) return c;
      }
    } else if (approach === 'better') {
      const better = resolvedApproaches.find((a) => a.tag === 'BETTER') || (resolvedApproaches.length > 2 ? resolvedApproaches[1] : undefined);
      if (better) return getActiveApproachCode(better, selectedLang);
      if (currentProblem.betterApproachCode) {
        const c = (currentProblem.betterApproachCode as Record<string, string>)[key];
        if (c && c.trim().length > 10) return c;
      }
    } else {
      // optimal
      const optimal = resolvedApproaches.find((a) => a.tag === 'OPTIMAL') || resolvedApproaches[resolvedApproaches.length - 1];
      if (optimal) return getActiveApproachCode(optimal, selectedLang);
      if (currentProblem.optimalSolutionCode) {
        const c = (currentProblem.optimalSolutionCode as Record<string, string>)[key];
        if (c && c.trim().length > 10) return c;
      }
      if (currentProblem.solutionCode) {
        const c = (currentProblem.solutionCode as Record<string, string>)[key];
        if (c && c.trim().length > 10) return c;
      }
    }

    // Fallback for optimal if user solved in this language
    if (
      approach === 'optimal' &&
      probLangKey === key &&
      currentProblem.code &&
      !isCodeStub(currentProblem.code) &&
      !isSyntheticHallucinatedCode(currentProblem.code)
    ) {
      return currentProblem.code;
    }

    const appName = approach === 'brute' ? 'Brute Force' : approach === 'better' ? 'Better Approach' : 'Optimal Solution';
    return `// ${appName} reference implementation in ${selectedLang.toUpperCase()} for "${currentProblem.title}".\n// Click "Re-explain with Gemini AI" to generate full idiomatic code.`;
  };

  const getDisplayCode = (selectedLang: string): string => {
    const langKey =
      selectedLang === 'cpp' || selectedLang === 'c++'
        ? 'cpp'
        : selectedLang === 'ts' || selectedLang === 'js'
        ? 'typescript'
        : selectedLang === 'py'
        ? 'python'
        : (selectedLang as 'cpp' | 'python' | 'typescript' | 'java');
    if (selectedCodeApproach === 'mySubmission') {
      return getApproachCode('mySubmission', langKey);
    }
    return getActiveApproachCode(currentApproach, langKey);
  };

  const handleCopyCode = async (text: string) => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        setCopiedCode(true);
        setTimeout(() => setCopiedCode(false), 2000);
      }
    } catch {
      // ignore
    }
  };

  const handleReExplain = async () => {
    if (!currentProblem || reExplaining) return;
    setReExplaining(true);
    setReExplainMsg('Regenerating explanation with Gemini AI…');

    try {
      const codeToExplain = getDisplayCode(codeLanguage) || currentProblem.code || '';
      const res = await fetch('/api/ai/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: currentProblem.id,
          title: currentProblem.title,
          problemId: currentProblem.leetcodeId,
          difficulty: currentProblem.difficulty,
          code: codeToExplain,
          language: currentProblem.language || codeLanguage,
          description: currentProblem.description || '',
          slug: currentProblem.slug,
          topics: currentProblem.topics,
          pattern: currentProblem.pattern,
          save: true,
        }),
      });

      const json = await res.json();
      if (json.success && json.data) {
        const d = json.data;
        const updatedProblem: Problem = {
          ...currentProblem,
          intuition: d.intuition || currentProblem.intuition,
          bruteForce: d.bruteForce || currentProblem.bruteForce,
          betterApproach: d.betterApproach || currentProblem.betterApproach,
          optimalSolution: d.optimalSolution || currentProblem.optimalSolution,
          dryRun: d.dryRun || currentProblem.dryRun,
          strategy: Array.isArray(d.strategy) && d.strategy.length > 0 ? d.strategy : currentProblem.strategy,
          timeComplexity: d.timeComplexity || currentProblem.timeComplexity,
          spaceComplexity: d.spaceComplexity || currentProblem.spaceComplexity,
          edgeCases: Array.isArray(d.edgeCases) && d.edgeCases.length > 0 ? d.edgeCases : currentProblem.edgeCases,
          commonMistakes:
            Array.isArray(d.commonMistakes) && d.commonMistakes.length > 0 ? d.commonMistakes : currentProblem.commonMistakes,
          keyLearningPoints:
            Array.isArray(d.keyLearningPoints) && d.keyLearningPoints.length > 0
              ? d.keyLearningPoints
              : currentProblem.keyLearningPoints,
          patternRecognition: d.patternRecognition || currentProblem.patternRecognition,
          interviewDiscussion: d.interviewDiscussion || currentProblem.interviewDiscussion,
          isCustomExplanation: true,
          aiExplained: true,
        };

        setProblems((prev) => prev.map((p, idx) => (idx === currentIndex ? updatedProblem : p)));
        problemStore.updateProblem(currentProblem.id, updatedProblem);
        setReExplainMsg('✓ Regenerated and saved permanently!');
        setTimeout(() => setReExplainMsg(''), 4000);
      } else {
        setReExplainMsg(json.error || 'AI explanation failed.');
        setTimeout(() => setReExplainMsg(''), 5000);
      }
    } catch {
      setReExplainMsg('Network error. Check your connection.');
      setTimeout(() => setReExplainMsg(''), 5000);
    } finally {
      setReExplaining(false);
    }
  };

  const getDifficultyBadge = (diff?: Difficulty | string) => {
    switch (String(diff).toUpperCase()) {
      case 'EASY':
        return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40';
      case 'MEDIUM':
        return 'bg-amber-500/20 text-amber-400 border-amber-500/40';
      case 'HARD':
        return 'bg-rose-500/20 text-rose-400 border-rose-500/40';
      default:
        return 'bg-slate-500/20 text-slate-400 border-slate-500/40';
    }
  };

  // Details for the active sheet topic
  const activeTopicDetails = useMemo(() => {
    if (!currentSheet || !selectedTopic) return null;
    return currentSheet.topics.find(
      (t) =>
        t.title.toLowerCase() === selectedTopic.toLowerCase() ||
        t.title.toLowerCase().replace(/[^a-z0-9]/g, '') === selectedTopic.toLowerCase().replace(/[^a-z0-9]/g, '')
    );
  }, [currentSheet, selectedTopic]);

  const activeTopicProgress = useMemo(() => {
    if (!activeTopicDetails) return null;
    const sheetProg =
      activeSection === 'striverA2Z'
        ? striverProgress
        : activeSection === 'neetcode150'
        ? nc150Progress
        : activeSection === 'neetcode250'
        ? nc250Progress
        : gfgProgress;
    return sheetProg.topicProgress.find((tp) => tp.title === activeTopicDetails.title) || null;
  }, [activeTopicDetails, activeSection, striverProgress, nc150Progress, nc250Progress, gfgProgress]);

  const resolvedStrategy = currentProblem?.strategy || [];
  const resolvedEdgeCases = currentProblem?.edgeCases || [];

  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-slate-100 selection:bg-indigo-500/30">
      <main className="flex-1 max-w-6xl w-full mx-auto px-2.5 sm:px-5 py-3 sm:py-6 pb-28 lg:pb-8 flex flex-col">
        {/* ── TOP LEVEL HEADER & HUB TOGGLE ── */}
        <div className="mb-4">
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2 flex-wrap">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-xl border border-white/10"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Dashboard</span>
              </Link>
              <Link
                href="/roadmaps"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-xl border border-white/10"
              >
                <Compass className="w-4 h-4 text-cyan-400" />
                <span>Roadmaps</span>
              </Link>
              <button
                onClick={() => setReviewView(reviewView === 'hub' ? 'session' : 'hub')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-300 hover:text-white bg-purple-500/10 hover:bg-purple-500/20 px-3 py-1.5 rounded-xl border border-purple-500/25 transition-all shadow-sm active:scale-95"
              >
                <LayoutGrid className="w-3.5 h-3.5 text-purple-400" />
                <span>{reviewView === 'hub' ? 'Resume Session' : '← Decks Hub'}</span>
              </button>
            </div>

            {/* Session Timer */}
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1.5 rounded-xl">
                <Clock className="w-3.5 h-3.5" />
                {String(Math.floor(sessionSeconds / 60)).padStart(2, '0')}:{String(sessionSeconds % 60).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* If in Session View: Show Cockpit Tabs */}
          {reviewView === 'session' && (
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-2 sm:gap-2.5">
              {/* 1. LeetCode Synced Section */}
              <button
                type="button"
                onClick={() => handleSectionSwitch('leetcode')}
                className={`p-3 rounded-2xl border text-left transition-all duration-200 cursor-pointer relative overflow-hidden group ${
                  activeSection === 'leetcode'
                    ? 'bg-gradient-to-br from-indigo-950/80 via-indigo-900/40 to-black border-indigo-500/60 shadow-[0_0_20px_rgba(99,102,241,0.25)] ring-1 ring-indigo-500/50'
                    : 'bg-[#080b14]/70 hover:bg-[#0e1424] border-white/[0.08] hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                        activeSection === 'leetcode'
                          ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/40'
                          : 'bg-white/5 text-slate-400 group-hover:text-white'
                      }`}
                    >
                      <Globe className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-black tracking-tight text-white">LeetCode Synced</span>
                  </div>
                  {activeSection === 'leetcode' && (
                    <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
                  )}
                </div>
                <div className="flex items-center gap-2 text-[11px] font-mono">
                  <span className="text-indigo-300 font-bold">{leetcodeDueCount} Due</span>
                  <span className="text-slate-600">·</span>
                  <span className="text-slate-400">{userProblems.length} Solved</span>
                </div>
              </button>

              {/* 2. Striver A2Z Sheet Section */}
              <button
                type="button"
                onClick={() => handleSectionSwitch('striverA2Z')}
                className={`p-3 rounded-2xl border text-left transition-all duration-200 cursor-pointer relative overflow-hidden group ${
                  activeSection === 'striverA2Z'
                    ? 'bg-gradient-to-br from-orange-950/80 via-amber-900/40 to-black border-orange-500/60 shadow-[0_0_20px_rgba(249,115,22,0.25)] ring-1 ring-orange-500/50'
                    : 'bg-[#080b14]/70 hover:bg-[#0e1424] border-white/[0.08] hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                        activeSection === 'striverA2Z'
                          ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/40'
                          : 'bg-white/5 text-slate-400 group-hover:text-white'
                      }`}
                    >
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-black tracking-tight text-white">Striver A2Z Sheet</span>
                  </div>
                  {activeSection === 'striverA2Z' && (
                    <span className="w-2 h-2 rounded-full bg-orange-400 animate-ping" />
                  )}
                </div>
                <div className="flex items-center gap-2 text-[11px] font-mono">
                  <span className="text-orange-300 font-bold">{striverProgress.solvedCount} of 455 Solved</span>
                  <span className="text-slate-500">({striverProgress.percentage}%)</span>
                </div>
              </button>

              {/* 3. NeetCode 150 Section */}
              <button
                type="button"
                onClick={() => handleSectionSwitch('neetcode150')}
                className={`p-3 rounded-2xl border text-left transition-all duration-200 cursor-pointer relative overflow-hidden group ${
                  activeSection === 'neetcode150'
                    ? 'bg-gradient-to-br from-cyan-950/80 via-sky-900/40 to-black border-cyan-500/60 shadow-[0_0_20px_rgba(6,182,212,0.25)] ring-1 ring-cyan-500/50'
                    : 'bg-[#080b14]/70 hover:bg-[#0e1424] border-white/[0.08] hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                        activeSection === 'neetcode150'
                          ? 'bg-cyan-500 text-white shadow-md shadow-cyan-500/40'
                          : 'bg-white/5 text-slate-400 group-hover:text-white'
                      }`}
                    >
                      <BookOpen className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-black tracking-tight text-white">NeetCode 150</span>
                  </div>
                  {activeSection === 'neetcode150' && (
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  )}
                </div>
                <div className="flex items-center gap-2 text-[11px] font-mono">
                  <span className="text-cyan-300 font-bold">{nc150Progress.solvedCount} of 150 Solved</span>
                  <span className="text-slate-500">({nc150Progress.percentage}%)</span>
                </div>
              </button>

              {/* 4. NeetCode 250 Section */}
              <button
                type="button"
                onClick={() => handleSectionSwitch('neetcode250')}
                className={`p-3 rounded-2xl border text-left transition-all duration-200 cursor-pointer relative overflow-hidden group ${
                  activeSection === 'neetcode250'
                    ? 'bg-gradient-to-br from-purple-950/80 via-fuchsia-900/40 to-black border-purple-500/60 shadow-[0_0_20px_rgba(168,85,247,0.25)] ring-1 ring-purple-500/50'
                    : 'bg-[#080b14]/70 hover:bg-[#0e1424] border-white/[0.08] hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                        activeSection === 'neetcode250'
                          ? 'bg-purple-500 text-white shadow-md shadow-purple-500/40'
                          : 'bg-white/5 text-slate-400 group-hover:text-white'
                      }`}
                    >
                      <Zap className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-black tracking-tight text-white">NeetCode 250</span>
                  </div>
                  {activeSection === 'neetcode250' && (
                    <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
                  )}
                </div>
                <div className="flex items-center gap-2 text-[11px] font-mono">
                  <span className="text-purple-300 font-bold">{nc250Progress.solvedCount} of 250 Solved</span>
                  <span className="text-slate-500">({nc250Progress.percentage}%)</span>
                </div>
              </button>

              {/* 5. GeeksforGeeks DSA Section */}
              <button
                type="button"
                onClick={() => handleSectionSwitch('geeksforgeeks')}
                className={`p-3 rounded-2xl border text-left transition-all duration-200 cursor-pointer relative overflow-hidden group col-span-2 lg:col-span-1 ${
                  activeSection === 'geeksforgeeks'
                    ? 'bg-gradient-to-br from-emerald-950/80 via-teal-900/40 to-black border-emerald-500/60 shadow-[0_0_20px_rgba(16,185,129,0.25)] ring-1 ring-emerald-500/50'
                    : 'bg-[#080b14]/70 hover:bg-[#0e1424] border-white/[0.08] hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                        activeSection === 'geeksforgeeks'
                          ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/40'
                          : 'bg-white/5 text-slate-400 group-hover:text-white'
                      }`}
                    >
                      <Compass className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-black tracking-tight text-white">GeeksforGeeks</span>
                  </div>
                  {activeSection === 'geeksforgeeks' && (
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  )}
                </div>
                <div className="flex items-center gap-2 text-[11px] font-mono">
                  <span className="text-emerald-300 font-bold">{gfgProgress.solvedCount} of {gfgProgress.totalProblems}</span>
                  <span className="text-slate-500">({gfgProgress.percentage}%)</span>
                </div>
              </button>
            </div>
          )}
        </div>

        {/* ── IF IN DECK HUB VIEW ── */}
        {reviewView === 'hub' ? (
          <ReviewDeckHub
            userProblems={userProblems}
            leetcodeDueCount={leetcodeDueCount}
            striverProgress={striverProgress}
            nc150Progress={nc150Progress}
            nc250Progress={nc250Progress}
            gfgProgress={gfgProgress}
            onSelectDeck={handleDeckSelect}
            onOpenStepDrawer={handleOpenStepDrawer}
          />
        ) : (
          /* ── IF IN ACTIVE SESSION VIEW ── */
          <>
            {/* ── SECTION CONTROLS & STEP SELECTOR BAR ── */}
            <div className="p-3 rounded-2xl bg-[#090d18]/90 border border-white/10 mb-4 flex flex-wrap items-center justify-between gap-3 shadow-lg">
              <div className="flex items-center gap-2 flex-wrap flex-1 min-w-[280px]">
                {/* If in LeetCode section */}
                {activeSection === 'leetcode' ? (
                  <div className="flex items-center p-1 rounded-xl bg-white/[0.06] border border-white/10 text-xs">
                    <button
                      type="button"
                      onClick={() => setLeetcodeMode('due')}
                      className={`px-3 py-1.5 rounded-lg font-bold text-xs transition-all ${
                        leetcodeMode === 'due'
                          ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      ⏰ Due for Review ({leetcodeDueCount})
                    </button>
                    <button
                      type="button"
                      onClick={() => setLeetcodeMode('all')}
                      className={`px-3 py-1.5 rounded-lg font-bold text-xs transition-all flex items-center gap-1.5 ${
                        leetcodeMode === 'all'
                          ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                      <span>Revise All ({userProblems.length})</span>
                    </button>
                  </div>
                ) : (
                  /* If in Roadmap Sheet section: Step/Topic dropdown & Scope Switcher */
                  <>
                    <div className="relative flex items-center min-w-[240px] max-w-sm flex-1">
                      <span className="absolute left-3 text-slate-400 pointer-events-none">
                        <Filter className="w-3.5 h-3.5" />
                      </span>
                      <select
                        value={selectedTopic}
                        onChange={(e) => handleTopicSelect(e.target.value)}
                        className="w-full pl-9 pr-8 py-1.5 bg-black/60 border border-white/10 rounded-xl text-xs font-medium text-slate-200 focus:outline-none focus:border-purple-500/50 appearance-none cursor-pointer"
                      >
                        <option value="">
                          All Steps & Topics ({currentSheetProgress.solvedCount} Solved)
                        </option>
                        {currentSheet?.topics.map((t, idx) => {
                          const prog = currentSheetProgress.topicProgress.find((tp) => tp.title === t.title);
                          return (
                            <option key={idx} value={t.title}>
                              {t.step ? `${t.step}: ` : ''}
                              {t.title} ({prog?.solved || 0}/{prog?.total || t.problems.length} solved)
                            </option>
                          );
                        })}
                      </select>
                      <span className="absolute right-3 text-slate-500 pointer-events-none text-xs">▼</span>
                    </div>

                    {/* Quick Drawer trigger */}
                    <button
                      type="button"
                      onClick={() => setIsDrawerOpen(true)}
                      className="px-2.5 py-1.5 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border border-purple-500/25 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                      title="Browse all steps with progress metrics"
                    >
                      <FolderOpen className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Browse</span> Steps
                    </button>

                    {/* Scope Selector: Solved vs Due vs All */}
                    <div className="flex items-center p-1 rounded-xl bg-white/[0.06] border border-white/10 text-xs">
                      <button
                        type="button"
                        onClick={() => setSheetScope('solved')}
                        className={`px-2.5 py-1 rounded-lg font-bold text-xs transition-all ${
                          sheetScope === 'solved'
                            ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                            : 'text-slate-400 hover:text-white'
                        }`}
                        title="Only review solved problems in this step"
                      >
                        🎯 Solved
                      </button>
                      <button
                        type="button"
                        onClick={() => setSheetScope('due')}
                        className={`px-2.5 py-1 rounded-lg font-bold text-xs transition-all ${
                          sheetScope === 'due'
                            ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                            : 'text-slate-400 hover:text-white'
                        }`}
                        title="Only review problems scheduled for review"
                      >
                        ⏰ Due ({activeTopicProgress?.dueCount ?? currentSheetProgress.dueCount})
                      </button>
                      <button
                        type="button"
                        onClick={() => setSheetScope('all')}
                        className={`px-2.5 py-1 rounded-lg font-bold text-xs transition-all ${
                          sheetScope === 'all'
                            ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                            : 'text-slate-400 hover:text-white'
                        }`}
                        title="Study all problems in this step, including unsolved"
                      >
                        📚 All in Step
                      </button>
                    </div>
                  </>
                )}
              </div>

              {/* Right Side: View Mode Toggle & Queue Counter */}
              <div className="flex items-center gap-2">
                <div className="flex items-center p-1 rounded-xl bg-white/[0.06] border border-white/10 text-xs">
                  <button
                    type="button"
                    onClick={() => setViewMode('walkthrough')}
                    className={`px-2.5 py-1 rounded-lg font-bold text-xs transition-all ${
                      viewMode === 'walkthrough'
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Walkthrough
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('flashcard')}
                    className={`px-2.5 py-1 rounded-lg font-bold text-xs transition-all ${
                      viewMode === 'flashcard'
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    3D Flashcard
                  </button>
                </div>

                {problems.length > 0 && (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        if (currentIndex > 0) {
                          setCurrentIndex((i) => i - 1);
                          setIsRevealed(false);
                          setShowPatternClue(false);
                        }
                      }}
                      disabled={currentIndex === 0}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 disabled:opacity-30 disabled:hover:bg-white/5 transition-colors cursor-pointer"
                      title="Previous Problem (←)"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono text-xs text-slate-300 bg-white/5 border border-white/10 px-2.5 py-1 rounded-xl font-bold">
                      {currentIndex + 1} of {problems.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        if (currentIndex < problems.length - 1) {
                          setCurrentIndex((i) => i + 1);
                          setIsRevealed(false);
                          setShowPatternClue(false);
                        }
                      }}
                      disabled={currentIndex >= problems.length - 1}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 disabled:opacity-30 disabled:hover:bg-white/5 transition-colors cursor-pointer"
                      title="Next Problem (→)"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* ── CARD DISPLAY OR EMPTY STATE ── */}
            {problems.length === 0 || !currentProblem ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 sm:p-12 text-center rounded-2xl border border-white/10 bg-[#080c16]/80 backdrop-blur-xl">
                <div className="relative mb-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-indigo-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                </div>

                <h2 className="text-2xl font-black text-white mb-2">
                  {activeSection === 'leetcode'
                    ? leetcodeMode === 'due'
                      ? 'All Caught Up Today! 🎉'
                      : 'No Problems in Vault'
                    : selectedTopic
                    ? `No ${sheetScope === 'due' ? 'Due' : sheetScope === 'solved' ? 'Solved' : ''} Problems in ${selectedTopic}`
                    : `No ${sheetScope === 'due' ? 'Due' : sheetScope === 'solved' ? 'Solved' : ''} Problems in ${currentSheet?.title || 'Sheet'}`}
                </h2>

                <p className="text-slate-400 max-w-md mb-6 text-sm">
                  {activeSection === 'leetcode'
                    ? 'Your spaced repetition queue is clean. Check your Roadmap sheets or revise all problems to maintain high recall.'
                    : sheetScope === 'solved'
                    ? `You haven't solved any problems in ${selectedTopic || 'this sheet'} yet. Switch to "All in Step" to study the concepts and solutions!`
                    : 'All scheduled revisions for this queue have been completed. Great work!'}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  {activeSection !== 'leetcode' && sheetScope !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setSheetScope('all')}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-cyan-500/25 transition-all flex items-center gap-2 active:scale-95 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Study All Problems in this {selectedTopic ? 'Step' : 'Sheet'}</span>
                    </button>
                  )}

                  {activeSection !== 'leetcode' && (
                    <Link
                      href={`/roadmaps?sheet=${activeSection}`}
                      className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm transition-all flex items-center gap-2"
                    >
                      <Compass className="w-4 h-4 text-cyan-400" />
                      <span>View in Roadmap</span>
                    </Link>
                  )}

                  <button
                    type="button"
                    onClick={() => setReviewView('hub')}
                    className="px-5 py-2.5 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/40 text-purple-300 font-semibold text-sm transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <LayoutGrid className="w-4 h-4 text-purple-400" />
                    <span>Back to Decks Hub</span>
                  </button>
                </div>
              </div>
            ) : viewMode === 'flashcard' ? (
              /* ── 3D FLASHCARD VIEW MODE ── */
              <div
                className="flex-1 flex flex-col justify-center my-auto touch-pan-y"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onTouchCancel={handleTouchCancel}
                style={{
                  transform: swipeOffset !== 0 ? `translateX(${swipeOffset}px)` : undefined,
                  transition: isSwiping ? 'none' : 'transform 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
                  willChange: isSwiping ? 'transform' : 'auto',
                  touchAction: 'pan-y',
                }}
              >
                {/* Mobile Swipe Navigation Hint & Toggles */}
                <div className="sm:hidden flex items-center justify-between px-3 py-1.5 mb-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs select-none">
                  <button
                    type="button"
                    disabled={currentIndex === 0}
                    onClick={() => {
                      if (currentIndex > 0) {
                        setCurrentIndex((i) => i - 1);
                        setIsRevealed(false);
                      }
                    }}
                    className="flex items-center gap-1 text-indigo-400 disabled:opacity-30 disabled:text-slate-600 font-bold"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Swipe Prev</span>
                  </button>
                  <span className="text-[11px] font-mono text-slate-400">
                    {currentIndex + 1} / {problems.length}
                  </span>
                  <button
                    type="button"
                    disabled={currentIndex >= problems.length - 1}
                    onClick={() => {
                      if (currentIndex < problems.length - 1) {
                        setCurrentIndex((i) => i + 1);
                        setIsRevealed(false);
                      }
                    }}
                    className="flex items-center gap-1 text-indigo-400 disabled:opacity-30 disabled:text-slate-600 font-bold"
                  >
                    <span>Swipe Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <Flashcard
                  problem={currentProblem}
                  flashcard={toFlashcard(currentProblem)}
                  onRating={handleSM2Rating}
                  showRatingControls={true}
                />
              </div>
            ) : (
              /* ── ACTIVE RECALL WALKTHROUGH CARD ── */
              <div
                className="glass-card rounded-2xl p-3.5 sm:p-6 shadow-2xl flex-1 flex flex-col border border-white/10 bg-[#080c16]/90 touch-pan-y"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onTouchCancel={handleTouchCancel}
                style={{
                  transform: swipeOffset !== 0 ? `translateX(${swipeOffset}px)` : undefined,
                  transition: isSwiping ? 'none' : 'transform 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
                  willChange: isSwiping ? 'transform' : 'auto',
                  touchAction: 'pan-y',
                }}
              >
                {/* Mobile Swipe Navigation Hint & Toggles */}
                <div className="sm:hidden flex items-center justify-between px-3 py-1.5 mb-3 rounded-xl bg-white/[0.04] border border-white/10 text-xs select-none">
                  <button
                    type="button"
                    disabled={currentIndex === 0}
                    onClick={() => {
                      if (currentIndex > 0) {
                        setCurrentIndex((i) => i - 1);
                        setIsRevealed(false);
                      }
                    }}
                    className="flex items-center gap-1 text-indigo-400 disabled:opacity-30 disabled:text-slate-600 font-bold"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Swipe Prev</span>
                  </button>
                  <span className="text-[11px] font-mono text-slate-400">
                    {currentIndex + 1} / {problems.length}
                  </span>
                  <button
                    type="button"
                    disabled={currentIndex >= problems.length - 1}
                    onClick={() => {
                      if (currentIndex < problems.length - 1) {
                        setCurrentIndex((i) => i + 1);
                        setIsRevealed(false);
                      }
                    }}
                    className="flex items-center gap-1 text-indigo-400 disabled:opacity-30 disabled:text-slate-600 font-bold"
                  >
                    <span>Swipe Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                {/* 🌟 Dedicated Roadmap Sheet Header Banner */}
                {(currentProblem.sheetTitle || currentProblem.sheetStep || currentProblem.subcategory || activeSection !== 'leetcode') && (
                  <div className="mb-4 p-3 rounded-xl bg-gradient-to-r from-slate-900 via-[#0d1428] to-slate-900 border border-indigo-500/30 flex flex-wrap items-center justify-between gap-2.5 text-xs">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2.5 py-1 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-bold flex items-center gap-1.5">
                        <Compass className="w-3.5 h-3.5 text-indigo-400" />
                        {currentProblem.sheetTitle || currentSheet?.title || 'Roadmap'}
                      </span>

                      {(currentProblem.sheetStep || activeTopicDetails?.step) && (
                        <span className="px-2.5 py-1 rounded-lg bg-orange-500/20 text-orange-300 border border-orange-500/30 font-bold">
                          {currentProblem.sheetStep || activeTopicDetails?.step}
                        </span>
                      )}

                      {selectedTopic && (
                        <span className="text-slate-300 font-semibold truncate max-w-[260px]">
                          {selectedTopic}
                        </span>
                      )}

                      {currentProblem.subcategory && (
                        <span className="px-2.5 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 border border-cyan-500/25 font-medium flex items-center gap-1">
                          <FolderOpen className="w-3 h-3 text-cyan-400" />
                          {currentProblem.subcategory}
                        </span>
                      )}
                    </div>

                    {/* Direct Action Links for Roadmap Resources */}
                    <div className="flex items-center gap-2 flex-wrap">
                      {currentProblem.articleUrl && (
                        <a
                          href={currentProblem.articleUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 font-bold transition-all shadow-sm active:scale-95"
                        >
                          <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                          <span>TakeUForward Article</span>
                          <ExternalLink className="w-3 h-3 opacity-60" />
                        </a>
                      )}

                      {currentProblem.youtubeUrl && (
                        <a
                          href={currentProblem.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 font-bold transition-all shadow-sm active:scale-95"
                        >
                          <Youtube className="w-3.5 h-3.5 text-rose-400" />
                          <span>Video Lecture</span>
                          <ExternalLink className="w-3 h-3 opacity-60" />
                        </a>
                      )}

                      {!currentProblem.isTheory && (
                        <a
                          href={`https://leetcode.com/problems/${currentProblem.slug || currentProblem.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}/`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 font-bold transition-all active:scale-95"
                        >
                          <span>LeetCode #{currentProblem.leetcodeId}</span>
                          <ExternalLink className="w-3 h-3 opacity-60" />
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {/* Problem Title & Meta Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4 mb-4">
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                    {!currentProblem.isTheory && (
                      <span className="font-mono text-xs font-bold text-gray-400 bg-white/5 px-2.5 py-1 rounded-lg border border-white/10 shrink-0">
                        #{currentProblem.leetcodeId}
                      </span>
                    )}
                    <h1 className="text-lg sm:text-2xl font-black text-white tracking-tight leading-snug">
                      {currentProblem.title}
                    </h1>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`px-2.5 py-1 text-xs font-bold rounded-lg border ${getDifficultyBadge(currentProblem.difficulty)}`}>
                      {currentProblem.difficulty}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-lg">
                      <Tag className="w-3 h-3" />
                      {currentProblem.pattern || 'General'}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-purple-300 bg-purple-500/10 border border-purple-500/20 px-2.5 py-1 rounded-lg">
                      <Clock className="w-3 h-3" />
                      {formatNextReviewRelative(currentProblem.nextReview ?? new Date().toISOString())}
                    </span>
                  </div>
                </div>

                {/* Theory & Concept Lesson Card OR Problem Description Statement */}
                {currentProblem.isTheory ? (
                  <div className="mb-4 rounded-xl border border-indigo-500/30 bg-gradient-to-br from-indigo-950/40 to-black p-5 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/30 text-indigo-400 flex-shrink-0">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-wider">Theory & Concept Lesson</span>
                        <h3 className="text-sm sm:text-base font-bold text-white">{currentProblem.title}</h3>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line font-sans">
                      {currentProblem.statement || currentProblem.description || currentProblem.summary}
                    </p>
                    <div className="flex items-center gap-2 flex-wrap pt-1">
                      {currentProblem.articleUrl && (
                        <a
                          href={currentProblem.articleUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 transition-all shadow-sm"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Read TakeUForward Article</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {currentProblem.youtubeUrl && (
                        <a
                          href={currentProblem.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 text-white font-bold text-xs hover:bg-rose-500 transition-all shadow-sm"
                        >
                          <Youtube className="w-3.5 h-3.5" />
                          <span>Watch Video Lecture</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="mb-4 bg-white/[0.02] border border-white/5 rounded-xl p-4">
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Problem Statement</h3>

                    {isMeaningfulStatement(currentProblem.statement) || isMeaningfulStatement(currentProblem.description) ? (
                      <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                        <div className="text-sm text-gray-200 leading-relaxed font-sans space-y-1.5 whitespace-pre-line">
                          {(currentProblem.statement || currentProblem.description || '').split('\n').filter((l) => l.trim()).map((para, i) => (
                            <p key={i}>{para}</p>
                          ))}
                        </div>

                        {currentProblem.examples && currentProblem.examples.length > 0 && (
                          <div className="pt-2 border-t border-white/5 space-y-2">
                            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Examples</div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {currentProblem.examples.map((ex, i) => (
                                <div key={i} className="p-2.5 rounded-lg bg-black/40 border border-white/5 font-mono text-xs text-slate-300">
                                  <div className="font-bold text-cyan-400 text-[10px] uppercase tracking-wider mb-1">Example {i + 1}</div>
                                  <div><strong className="text-slate-400">Input:</strong> <span className="text-amber-200 break-all">{ex.input}</span></div>
                                  <div><strong className="text-slate-400">Output:</strong> <span className="text-emerald-300 font-bold">{ex.output}</span></div>
                                  {ex.explanation && (
                                    <div className="text-[11px] text-slate-400 font-sans mt-1 pt-1 border-t border-white/5">
                                      <span className="text-slate-500 font-mono">Explanation:</span> {ex.explanation}
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {currentProblem.constraints && currentProblem.constraints.length > 0 && currentProblem.constraints[0] !== 'Refer to the LeetCode problem description for exact constraints.' && (
                          <div className="pt-2 border-t border-white/5 space-y-1">
                            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Constraints</div>
                            <ul className="space-y-0.5 text-xs text-slate-300 font-mono list-disc list-inside">
                              {currentProblem.constraints.map((c, idx) => (
                                <li key={idx}>{c}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-1">
                        <div>
                          <p className="text-xs font-semibold text-amber-300 mb-0.5">Summary for Step Revision</p>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            {currentProblem.summary || `LeetCode #${currentProblem.leetcodeId} covering ${currentProblem.pattern || 'core algorithm pattern'}.`}
                          </p>
                        </div>
                        <a
                          href={`https://leetcode.com/problems/${currentProblem.slug || currentProblem.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}/`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 hover:text-white text-xs font-bold transition-all shrink-0 active:scale-95"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Open on LeetCode
                        </a>
                      </div>
                    )}
                  </div>
                )}

                {/* 💡 NeetCode Pattern Recognition Challenge Trigger */}
                {(activeSection === 'neetcode150' || activeSection === 'neetcode250') && (
                  <div className="mb-4 p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/25 flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                        <Compass className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold text-cyan-200">Algorithmic Pattern Challenge</div>
                        <div className="text-slate-400 text-[11px]">
                          {showPatternClue ? (
                            <span className="text-cyan-300 font-mono font-semibold">
                              Recognized Pattern: {currentProblem.pattern || 'Core Pattern'}
                            </span>
                          ) : (
                            'Can you identify the algorithmic pattern before revealing the solution?'
                          )}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowPatternClue((prev) => !prev)}
                      className="px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/30 font-bold transition-all text-xs cursor-pointer"
                    >
                      {showPatternClue ? 'Hide Pattern' : '💡 Reveal Pattern Clue'}
                    </button>
                  </div>
                )}

                {/* Active Recall Reveal Solution Toggle */}
                <div className="mb-4">
                  {!isRevealed ? (
                    <div className="p-6 rounded-2xl border border-dashed border-white/10 bg-white/[0.01] text-center flex flex-col items-center justify-center">
                      <div className="p-3 rounded-full bg-indigo-500/10 text-indigo-400 mb-3 animate-bounce">
                        <Sparkles className="w-6 h-6" />
                      </div>
                      <h3 className="text-base font-bold text-white mb-1">Active Recall Check</h3>
                      <p className="text-xs text-gray-400 max-w-sm mb-4">
                        Try to recall the intuition, edge cases, and approach before flipping to the solution.
                      </p>
                      <div className="flex flex-col sm:flex-row items-center gap-2 w-full max-w-xs">
                        <button
                          type="button"
                          onClick={() => setIsRevealed(true)}
                          className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold shadow-lg shadow-indigo-500/25 transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                          <span>Reveal Solution Breakdown</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-white/10 bg-[#070b14] p-4 space-y-4 flex-1 animate-fadeIn">
                      {/* Re-explain bar & Action Links */}
                      <div className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/25">
                        <button
                          type="button"
                          onClick={handleReExplain}
                          disabled={reExplaining}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-300 hover:text-white border border-indigo-500/30 text-xs font-bold transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
                        >
                          <RefreshCw className={`w-3.5 h-3.5 ${reExplaining ? 'animate-spin' : ''}`} />
                          <span>{reExplaining ? 'Regenerating explanation…' : '✨ Re-explain with Gemini AI'}</span>
                        </button>
                        {reExplainMsg && (
                          <span className="text-xs font-mono font-medium text-emerald-300">
                            {reExplainMsg}
                          </span>
                        )}
                      </div>

                      {/* Solution Tabs Navigation */}
                      <div className="flex items-center gap-1 border-b border-white/10 pb-2 overflow-x-auto custom-scrollbar">
                        {/* Tab: My Synced Code (For LeetCode synced problems) */}
                        {/* Tab: My Synced Code (For LeetCode synced problems) */}
                        {currentProblem.code && !isCodeStub(currentProblem.code) && !isSyntheticHallucinatedCode(currentProblem.code) && (
                          <button
                            type="button"
                            onClick={() => setActiveTab('mySubmission')}
                            className={`px-3 py-1.5 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                              activeTab === 'mySubmission'
                                ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30'
                                : 'text-gray-400 hover:text-white bg-white/5'
                            }`}
                          >
                            <Code2 className="w-3.5 h-3.5 text-amber-300" />
                            <span>My Synced Code</span>
                          </button>
                        )}

                        {/* All dynamic approaches for this problem */}
                        {resolvedApproaches.map((app, idx) => {
                          const isSelected = (activeTab === 'approach' || activeTab === 'intuition' || activeTab === 'code') && safeApproachIndex === idx;
                          const isBrute = app.tag === 'BRUTE' || app.name.toLowerCase().includes('brute');
                          const isBetter = app.tag === 'BETTER' || app.name.toLowerCase().includes('better');
                          const activeClass = isBrute
                            ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                            : isBetter
                            ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30'
                            : 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30';
                          const icon = isBrute ? <Layers className="w-3.5 h-3.5" /> : isBetter ? <Zap className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />;

                          return (
                            <button
                              key={app.id || idx}
                              type="button"
                              onClick={() => {
                                setSelectedApproachIndex(idx);
                                setActiveTab('approach');
                              }}
                              className={`px-3 py-1.5 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                                isSelected ? activeClass : 'text-gray-400 hover:text-white bg-white/5'
                              }`}
                            >
                              {icon}
                              <span>{getApproachButtonLabel(app, idx)}</span>
                            </button>
                          );
                        })}

                        <button
                          type="button"
                          onClick={() => setActiveTab('edgeCases')}
                          className={`px-3 py-1.5 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                            activeTab === 'edgeCases'
                              ? 'bg-indigo-600 text-white shadow-md'
                              : 'text-gray-400 hover:text-white bg-white/5'
                          }`}
                        >
                          <AlertTriangle className="w-3.5 h-3.5" />
                          <span>Edge Cases</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setIsRevealed(false)}
                          className="ml-auto p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 cursor-pointer"
                          title="Hide Solution"
                        >
                          <EyeOff className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Tab Content: My Synced Code */}
                      {activeTab === 'mySubmission' && currentProblem.code && (
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2 p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl">
                            <div className="flex items-center gap-3 text-xs flex-wrap">
                              <span className="font-mono font-bold text-amber-300 uppercase">
                                Language: {currentProblem.language || 'C++'}
                              </span>
                              {currentProblem.runtime && (
                                <span className="text-slate-300 font-mono">
                                  Runtime: <strong className="text-white">{currentProblem.runtime}</strong>
                                  {currentProblem.runtimePercentile ? ` (Beats ${currentProblem.runtimePercentile}%)` : ''}
                                </span>
                              )}
                              {currentProblem.memory && (
                                <span className="text-slate-300 font-mono">
                                  Memory: <strong className="text-white">{currentProblem.memory}</strong>
                                  {currentProblem.memoryPercentile ? ` (Beats ${currentProblem.memoryPercentile}%)` : ''}
                                </span>
                              )}
                            </div>
                            {currentProblem.solvedAt && (
                              <span className="text-[11px] text-slate-400">
                                Solved on {new Date(currentProblem.solvedAt).toLocaleDateString()}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center justify-end gap-1.5 mb-2">
                            <button
                              type="button"
                              onClick={() => setIsCodeWrapped((w) => !w)}
                              className={`p-1.5 px-2 rounded-lg border text-xs flex items-center gap-1 cursor-pointer transition-all ${
                                isCodeWrapped
                                  ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                                  : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300 hover:text-white'
                              }`}
                              title={isCodeWrapped ? 'Switch to horizontal scroll' : 'Wrap long lines to fit mobile screen'}
                            >
                              <WrapText className="w-3.5 h-3.5" />
                              <span className="text-[11px]">{isCodeWrapped ? 'Wrapped' : 'Wrap'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setIsCodeExpanded((exp) => !exp)}
                              className={`p-1.5 px-2 rounded-lg border text-xs flex items-center gap-1 cursor-pointer transition-all ${
                                isCodeExpanded
                                  ? 'bg-indigo-500/25 border-indigo-500/40 text-indigo-300'
                                  : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300 hover:text-white'
                              }`}
                              title={isCodeExpanded ? 'Collapse code window' : 'Expand code window'}
                            >
                              {isCodeExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                              <span className="text-[11px]">{isCodeExpanded ? 'Collapse' : 'Expand'}</span>
                            </button>
                          </div>
                          <pre
                            style={{ tabSize: 2, MozTabSize: 2 }}
                            className={`bg-[#000000] p-3 sm:p-4 rounded-xl font-mono text-[11px] sm:text-xs md:text-[13px] text-amber-200 border border-amber-500/20 leading-relaxed transition-all ${
                              isCodeWrapped ? 'whitespace-pre-wrap break-words overflow-x-hidden' : 'whitespace-pre overflow-x-auto'
                            } ${
                              isCodeExpanded ? 'max-h-none min-h-[380px]' : 'min-h-[260px] max-h-[580px] sm:max-h-[700px]'
                            }`}
                          >
                            <code>{currentProblem.code}</code>
                          </pre>
                        </div>
                      )}

                      {/* Tab: Approach View (Full approach package with intuition, step-by-step code explanation, multi-language code & complexity) */}
                      {(activeTab === 'approach' || activeTab === 'intuition' || activeTab === 'code' || activeTab === 'bruteForce' || activeTab === 'betterApproach') && currentApproach && (
                        <div className="space-y-4 animate-fadeIn">
                          {/* Approach Header Banner */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 sm:p-4 rounded-xl bg-gradient-to-r from-white/[0.04] to-white/[0.01] border border-white/10">
                            <div className="flex items-center gap-2.5 flex-wrap">
                              <span
                                className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-md border tracking-wider ${
                                  currentApproach.tag === 'BRUTE'
                                    ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                                    : currentApproach.tag === 'BETTER'
                                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                                    : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                                }`}
                              >
                                {currentApproach.tag}
                              </span>
                              <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
                                {getCleanApproachTitle(currentApproach, safeApproachIndex)}
                              </h3>
                            </div>
                            <div className="flex items-center gap-2 font-mono text-xs flex-wrap">
                              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-semibold flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5 text-emerald-400" />
                                <span>Time: {formatLatexMath(currentApproach.timeComplexity || 'O(N)')}</span>
                              </span>
                              <span className="px-2.5 py-1 rounded-lg bg-purple-500/15 text-purple-300 border border-purple-500/30 font-semibold flex items-center gap-1">
                                <Database className="w-3.5 h-3.5 text-purple-400" />
                                <span>Space: {formatLatexMath(currentApproach.spaceComplexity || 'O(1)')}</span>
                              </span>
                            </div>
                          </div>

                          {/* Intuition & Core Concept */}
                          {currentApproach.intuition && (
                            <div className="p-4 bg-purple-500/10 border border-purple-500/25 rounded-xl space-y-2">
                              <h4 className="text-xs font-bold text-purple-300 uppercase tracking-wider flex items-center gap-1.5">
                                <Sparkles className="w-4 h-4 text-purple-400" />
                                <span>Approach Intuition & Core Insight</span>
                              </h4>
                              <p className="text-sm text-purple-100/90 leading-relaxed font-sans whitespace-pre-line">
                                {currentApproach.intuition}
                              </p>
                            </div>
                          )}

                          {/* Step-by-Step Code Explanation & Algorithm Steps */}
                          {((currentApproach.algorithmSteps && currentApproach.algorithmSteps.length > 0) ||
                            (safeApproachIndex === resolvedApproaches.length - 1 && resolvedStrategy.length > 0)) && (
                            <div className="p-4 bg-indigo-500/10 border border-indigo-500/25 rounded-xl space-y-2.5">
                              <h4 className="text-xs font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-1.5">
                                <ListOrdered className="w-4 h-4 text-indigo-400" />
                                <span>Step-by-Step Code Explanation & Algorithm Walkthrough</span>
                              </h4>
                              <ol className="space-y-2">
                                {((currentApproach.algorithmSteps && currentApproach.algorithmSteps.length > 0)
                                  ? currentApproach.algorithmSteps
                                  : resolvedStrategy
                                ).map((step, sIdx) => (
                                  <li
                                    key={sIdx}
                                    className="text-sm text-slate-200 bg-black/40 p-2.5 rounded-lg border border-white/5 flex items-start gap-2.5 leading-relaxed font-sans"
                                  >
                                    <span className="font-mono text-xs font-bold text-indigo-400 flex-shrink-0 mt-0.5">{sIdx + 1}.</span>
                                    <span className="flex-1 min-w-0 break-words">{step.replace(/^(\d+\.\s*)+/, '')}</span>
                                  </li>
                                ))}
                              </ol>
                            </div>
                          )}

                          {/* Implementation Code with Multi-Language tabs & copy */}
                          <div className="space-y-2.5 p-2.5 sm:p-4 bg-black/50 border border-white/10 rounded-xl">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-1.5 min-w-0">
                                <Code2 className="w-4 h-4 text-teal-400 flex-shrink-0" />
                                <span className="text-xs font-bold text-white uppercase tracking-wider truncate">
                                  {currentApproach.tag} Implementation Code
                                </span>
                              </div>
                              <div className="flex items-center gap-1.5 flex-wrap">
                                {/* Language Selector */}
                                <div className="flex items-center gap-0.5 font-mono text-[11px] bg-slate-900/80 p-0.5 rounded-lg border border-white/10">
                                  {(['cpp', 'python', 'typescript', 'java'] as const).map((lang) => (
                                    <button
                                      key={lang}
                                      type="button"
                                      onClick={() => setCodeLanguage(lang)}
                                      className={`px-2 py-1 rounded text-[10px] uppercase font-bold cursor-pointer transition-all ${
                                        codeLanguage === lang
                                          ? currentApproach.tag === 'BRUTE'
                                            ? 'bg-rose-600 text-white shadow'
                                            : currentApproach.tag === 'BETTER'
                                            ? 'bg-amber-600 text-white shadow'
                                            : 'bg-emerald-600 text-white shadow'
                                          : 'text-slate-400 hover:text-white'
                                      }`}
                                    >
                                      {lang === 'cpp' ? 'C++' : lang === 'typescript' ? 'TS/JS' : lang}
                                    </button>
                                  ))}
                                </div>

                                {/* Wrap Lines Toggle Button */}
                                <button
                                  type="button"
                                  onClick={() => setIsCodeWrapped((w) => !w)}
                                  className={`p-1.5 px-2 rounded-lg border text-xs flex items-center gap-1 cursor-pointer transition-all ${
                                    isCodeWrapped
                                      ? 'bg-teal-500/20 border-teal-500/40 text-teal-300'
                                      : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300 hover:text-white'
                                  }`}
                                  title={isCodeWrapped ? 'Switch to horizontal scroll' : 'Wrap long code lines to fit mobile screen'}
                                >
                                  <WrapText className="w-3.5 h-3.5" />
                                  <span className="text-[11px]">{isCodeWrapped ? 'Wrapped' : 'Wrap'}</span>
                                </button>

                                {/* Expand Window Toggle Button */}
                                <button
                                  type="button"
                                  onClick={() => setIsCodeExpanded((exp) => !exp)}
                                  className={`p-1.5 px-2 rounded-lg border text-xs flex items-center gap-1 cursor-pointer transition-all ${
                                    isCodeExpanded
                                      ? 'bg-indigo-500/25 border-indigo-500/40 text-indigo-300'
                                      : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300 hover:text-white'
                                  }`}
                                  title={isCodeExpanded ? 'Collapse code window to standard size' : 'Expand code window to read full code without inner scroll'}
                                >
                                  {isCodeExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                                  <span className="text-[11px]">{isCodeExpanded ? 'Collapse' : 'Expand'}</span>
                                </button>

                                {/* Copy Button */}
                                <button
                                  type="button"
                                  onClick={() => handleCopyCode(getActiveApproachCode(currentApproach, codeLanguage))}
                                  className="p-1.5 px-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-xs flex items-center gap-1.5 border border-white/10 cursor-pointer transition-all"
                                  title="Copy code"
                                >
                                  {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                                  <span className="text-[11px]">{copiedCode ? 'Copied!' : 'Copy Code'}</span>
                                </button>
                              </div>
                            </div>

                            {/* Code Display */}
                            <pre
                              style={{ tabSize: 2, MozTabSize: 2 }}
                              className={`bg-[#050811] p-3 sm:p-4 rounded-xl font-mono text-[11px] sm:text-xs md:text-[13px] border leading-relaxed transition-all ${
                                isCodeWrapped ? 'whitespace-pre-wrap break-words overflow-x-hidden' : 'whitespace-pre overflow-x-auto'
                              } ${
                                isCodeExpanded ? 'max-h-none min-h-[420px]' : 'min-h-[280px] max-h-[600px] sm:max-h-[720px]'
                              } ${
                                currentApproach.tag === 'BRUTE'
                                  ? 'text-rose-200 border-rose-500/30'
                                  : currentApproach.tag === 'BETTER'
                                  ? 'text-amber-200 border-amber-500/30'
                                  : 'text-emerald-200 border-emerald-500/30'
                              }`}
                            >
                              <code>{getActiveApproachCode(currentApproach, codeLanguage)}</code>
                            </pre>
                          </div>

                          {/* Detailed Complexity Breakdown Cards */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl space-y-1">
                              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">Time Complexity</span>
                              <p className="text-sm font-semibold text-white font-mono">{formatLatexMath(currentApproach.timeComplexity || 'O(N)')}</p>
                            </div>
                            <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-xl space-y-1">
                              <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider block">Space Complexity</span>
                              <p className="text-sm font-semibold text-white font-mono">{formatLatexMath(currentApproach.spaceComplexity || 'O(1)')}</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Tab: Edge Cases */}
                      {activeTab === 'edgeCases' && (
                        <div className="p-3 space-y-2">
                          <h4 className="text-xs font-bold text-rose-300 uppercase tracking-wider mb-2 flex items-center gap-1">
                            <AlertTriangle className="w-4 h-4 text-rose-400" />
                            <span>Edge Cases & Common Pitfalls</span>
                          </h4>
                          <ul className="list-disc list-inside space-y-1.5 text-sm text-gray-300">
                            {resolvedEdgeCases.length > 0 ? (
                              resolvedEdgeCases.map((ec, idx) => (
                                <li key={idx} className="bg-rose-500/10 p-2 rounded-lg border border-rose-500/20">
                                  {ec}
                                </li>
                              ))
                            ) : (
                              <li className="bg-rose-500/10 p-2 rounded-lg border border-rose-500/20">
                                Consider empty inputs, negative numbers, integer overflow, and duplicates.
                              </li>
                            )}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* SM-2 Recall Rating Controls */}
                <div className="border-t border-white/10 pt-4 mt-auto">
                  <div className="flex items-center justify-between mb-2.5 text-xs">
                    <span className="font-semibold text-slate-300">
                      Rate your recall quality (SM-2 Spaced Repetition):
                    </span>
                    <span className="font-mono text-[11px] text-slate-500 hidden sm:inline">
                      Press <kbd className="bg-slate-800 text-slate-300 px-1 rounded border border-white/10">Space</kbd> to flip, <kbd className="bg-slate-800 text-slate-300 px-1 rounded border border-white/10">1-4</kbd> to rate
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleSM2Rating(1)}
                      className="py-3 px-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 hover:text-white font-bold text-xs border border-rose-500/30 transition-all flex flex-col items-center gap-0.5 active:scale-95 cursor-pointer"
                    >
                      <span className="text-sm">Again</span>
                      <span className="text-[10px] text-rose-300/70 font-mono">&lt; 1 Day</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSM2Rating(3)}
                      className="py-3 px-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 hover:text-white font-bold text-xs border border-amber-500/30 transition-all flex flex-col items-center gap-0.5 active:scale-95 cursor-pointer"
                    >
                      <span className="text-sm">Hard</span>
                      <span className="text-[10px] text-amber-300/70 font-mono">3 Days</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSM2Rating(4)}
                      className="py-3 px-3 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 hover:text-white font-bold text-xs border border-indigo-500/30 transition-all flex flex-col items-center gap-0.5 active:scale-95 cursor-pointer"
                    >
                      <span className="text-sm">Good</span>
                      <span className="text-[10px] text-indigo-300/70 font-mono">6 Days</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSM2Rating(5)}
                      className="py-3 px-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 hover:text-white font-bold text-xs border border-emerald-500/30 transition-all flex flex-col items-center gap-0.5 active:scale-95 cursor-pointer"
                    >
                      <span className="text-sm">Easy</span>
                      <span className="text-[10px] text-emerald-300/70 font-mono">12+ Days</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* ── ROADMAP STEP/TOPIC SELECTOR DRAWER ── */}
        {currentSheet && (
          <SheetTopicDrawer
            isOpen={isDrawerOpen}
            onClose={() => setIsDrawerOpen(false)}
            sheet={currentSheet}
            progress={currentSheetProgress}
            selectedTopic={selectedTopic}
            onSelectTopic={(topicTitle, scope) => {
              handleTopicSelect(topicTitle);
              if (scope) setSheetScope(scope);
            }}
          />
        )}
      </main>
    </div>
  );
}

export default function ReviewPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#000000] flex items-center justify-center text-gray-400 font-sans">
          Loading review session...
        </div>
      }
    >
      <ReviewContent />
    </Suspense>
  );
}