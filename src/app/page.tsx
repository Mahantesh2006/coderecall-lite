'use client';

export const dynamic = 'force-dynamic';

import React, { useState, useEffect, useCallback } from 'react';
import CleanNavbar from '@/components/CleanNavbar';
import CleanStatsRow from '@/components/CleanStatsRow';
import CleanProblemTable from '@/components/CleanProblemTable';
import CleanProblemDetailModal from '@/components/CleanProblemDetailModal';
import { Problem } from '@/lib/types';
import { problemStore } from '@/lib/store';
import { enhanceProblemWithKnownSolution } from '@/lib/problemLibrary';
import { Loader2 } from 'lucide-react';

export default function DashboardPage() {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [username, setUsername] = useState('');
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState<{ message: string; ok: boolean | null } | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedUser = localStorage.getItem('leetcodesync_username') || '';
      if (savedUser) setUsername(savedUser);
    }
  }, []);

  const handleUsernameChange = (newVal: string) => {
    setUsername(newVal);
    if (typeof window !== 'undefined') {
      localStorage.setItem('leetcodesync_username', newVal.trim());
    }
  };

  // Load problems from API & Local storage
  const loadData = useCallback(async () => {
    let serverProblems: Problem[] = [];
    try {
      const res = await fetch('/api/problems');
      if (res.ok) {
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          serverProblems = json.data
            .map(enhanceProblemWithKnownSolution)
            .filter((p: Problem) => p.source === 'leetcode' || p.submissionId || p.leetcodeUsername);
          if (serverProblems.length > 0) {
            problemStore.recordSubmissions(serverProblems);
          }
        }
      }
    } catch (err) {
      console.warn('[DashboardPage] API load warning, falling back to local store:', err);
    }

    // Always merge server problems with client localStorage so data is NEVER lost!
    const local = problemStore.getProblems()
      .map(enhanceProblemWithKnownSolution)
      .filter((p) => p.source === 'leetcode' || p.submissionId || p.leetcodeUsername);

    const mergedMap = new Map<string, Problem>();
    for (const p of serverProblems) {
      const key = (p.slug || String(p.leetcodeId)).toLowerCase().trim();
      mergedMap.set(key, p);
    }
    for (const p of local) {
      const key = (p.slug || String(p.leetcodeId)).toLowerCase().trim();
      if (!mergedMap.has(key)) {
        mergedMap.set(key, p);
      } else {
        const existing = mergedMap.get(key)!;
        if ((!existing.code || existing.code.length < 10) && p.code && p.code.length >= 10) {
          mergedMap.set(key, p);
        }
      }
    }

    const finalProblems = Array.from(mergedMap.values()).sort((a, b) => {
      const aTime = new Date(a.solvedAt || a.createdAt || a.updatedAt || 0).getTime();
      const bTime = new Date(b.solvedAt || b.createdAt || b.updatedAt || 0).getTime();
      return bTime - aTime;
    });

    setProblems(finalProblems);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadData();
    // Subscribe to store updates
    const unsubscribe = problemStore.subscribe(loadData);
    return () => unsubscribe();
  }, [loadData]);

  // Handle LeetCode Sync
  const handleSync = async (sessionCookieOverride?: string, limitOverride?: number) => {
    if (!username.trim() || isSyncing) return;
    setIsSyncing(true);

    const savedSession = typeof window !== 'undefined' ? localStorage.getItem('leetcodesync_session') : null;
    const effectiveSession = sessionCookieOverride !== undefined ? sessionCookieOverride : (savedSession || undefined);

    const savedLimit = typeof window !== 'undefined' ? localStorage.getItem('leetcodesync_limit') : null;
    const effectiveLimit = limitOverride || (savedLimit ? Number(savedLimit) : 50);

    const isAuth = Boolean(effectiveSession && effectiveSession.trim().length > 10);
    setSyncStatus({
      message: isAuth
        ? `Fetching full historical submissions & authentic code for ${username}...`
        : `Fetching recent accepted submissions for ${username}...`,
      ok: null,
    });

    try {
      const res = await fetch('/api/leetcode/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: username.trim(),
          limit: effectiveLimit,
          leetcodeSession: effectiveSession?.trim() || undefined,
        }),
      });

      const data = await res.json();
      if (data.success) {
        if (Array.isArray(data.problems) && data.problems.length > 0) {
          problemStore.recordSubmissions(data.problems);
          const syncedOnly = data.problems
            .map(enhanceProblemWithKnownSolution)
            .filter((p: Problem) => p.source === 'leetcode' || p.submissionId || p.leetcodeUsername);
          setProblems(syncedOnly);
        } else {
          await loadData();
        }

        const count = (data.imported || 0) + (data.updated || 0) || (Array.isArray(data.problems) ? data.problems.length : 0);
        setSyncStatus({
          message: isAuth
            ? `Successfully synchronized ${count} problems with authentic submitted code for ${username}!`
            : `Synchronized ${count} recent problems. (Tip: add your LEETCODE_SESSION cookie in Sync Settings to fetch your authentic code & older history).`,
          ok: true,
        });
      } else {
        setSyncStatus({
          message: data.error || 'Failed to sync with LeetCode. Check username or cookies.',
          ok: false,
        });
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Network error during sync';
      setSyncStatus({ message: msg, ok: false });
    } finally {
      setIsSyncing(false);
      setTimeout(() => {
        setSyncStatus(null);
      }, 7000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-900">
      {/* Clean Navbar */}
      <CleanNavbar
        username={username}
        onUsernameChange={handleUsernameChange}
        onSync={handleSync}
        isSyncing={isSyncing}
        syncStatus={syncStatus}
        totalCount={problems.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isLoading ? (
          <div className="py-24 flex flex-col items-center justify-center gap-3 text-slate-400">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            <p className="text-sm font-medium text-slate-600">Loading your synced LeetCode problems...</p>
          </div>
        ) : (
          <>
            {/* Summary Statistics */}
            <CleanStatsRow problems={problems} />

            {/* Problems Table */}
            <CleanProblemTable
              problems={problems}
              onSelectProblem={(p) => setSelectedProblem(p)}
            />
          </>
        )}
      </main>

      {/* Problem Detail Modal */}
      {selectedProblem && (
        <CleanProblemDetailModal
          problem={selectedProblem}
          onClose={() => setSelectedProblem(null)}
        />
      )}

      {/* Clean Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-400">
          LeetCode Sync Hub &bull; Synchronized via LeetCode GraphQL & Extension &bull; Clean White Theme
        </div>
      </footer>
    </div>
  );
}
