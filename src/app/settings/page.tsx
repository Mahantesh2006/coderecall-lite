'use client';

export const dynamic = 'force-dynamic';

import React, { useState, useEffect } from 'react';
import {
  Github,
  Key,
  CheckCircle2,
  AlertTriangle,
  Eye,
  EyeOff,
  ExternalLink,
  Save,
  Trash2,
  RefreshCw,
  Zap,
  Upload,
  History,
  ChevronDown,
  ChevronUp,
  Cookie,
  Database,
  Download,
  HardDrive,
  Bot,
  Sparkles,
  Cpu,
} from 'lucide-react';

const TOKEN_KEY = 'coderecall_github_token';
const REPO_KEY  = 'coderecall_github_repo';
const LEETCODE_USER_KEY = 'coderecall_leetcode_username';
const LEETCODE_SESSION_KEY = 'coderecall_leetcode_session';
const LEETCODE_CSRF_KEY = 'coderecall_leetcode_csrf';
const GROQ_KEY = 'coderecall_groq_api_key';
const GEMINI_KEY = 'coderecall_gemini_api_key';

export default function SettingsPage() {
  const [token, setToken]           = useState('');
  const [repo, setRepo]             = useState('');
  const [leetcodeUser, setLeetcodeUser] = useState('');
  const [showToken, setShowToken]   = useState(false);
  const [saved, setSaved]           = useState(false);
  const [testing, setTesting]       = useState(false);
  const [syncing, setSyncing]       = useState(false);
  const [testResult, setTestResult] = useState<{ ok: boolean; message: string } | null>(null);
  const [syncResult, setSyncResult] = useState<{ ok: boolean; message: string } | null>(null);

  // Historical Sync state
  const [showHistorical, setShowHistorical] = useState(false);
  const [leetcodeSession, setLeetcodeSession] = useState('');
  const [leetcodeCsrf, setLeetcodeCsrf] = useState('');
  const [historicalSyncing, setHistoricalSyncing] = useState(false);
  const [historicalProgress, setHistoricalProgress] = useState<{
    batch: number;
    totalBatches: number;
    imported: number;
    updated: number;
    done: boolean;
    error?: string;
  } | null>(null);

  // Database Backup / Portability state
  const [restoringBackup, setRestoringBackup] = useState(false);
  const [backupMessage, setBackupMessage] = useState<{ ok: boolean; message: string } | null>(null);

  // AI Provider Keys (Groq & Gemini) state
  const [groqKey, setGroqKey] = useState('');
  const [geminiKey, setGeminiKey] = useState('');
  const [showGroqKey, setShowGroqKey] = useState(false);
  const [showGeminiKey, setShowGeminiKey] = useState(false);
  const [testingGroq, setTestingGroq] = useState(false);
  const [testingGemini, setTestingGemini] = useState(false);
  const [groqTestResult, setGroqTestResult] = useState<{ ok: boolean; message: string } | null>(null);
  const [geminiTestResult, setGeminiTestResult] = useState<{ ok: boolean; message: string } | null>(null);
  const [aiSaved, setAiSaved] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setToken(localStorage.getItem(TOKEN_KEY) || '');
      setRepo(localStorage.getItem(REPO_KEY)   || '');
      setLeetcodeUser(localStorage.getItem(LEETCODE_USER_KEY) || '');
      setLeetcodeSession(localStorage.getItem(LEETCODE_SESSION_KEY) || '');
      setLeetcodeCsrf(localStorage.getItem(LEETCODE_CSRF_KEY) || '');
      setGroqKey(localStorage.getItem(GROQ_KEY) || '');
      setGeminiKey(localStorage.getItem(GEMINI_KEY) || '');
    }
  }, []);

  const handleSave = () => {
    if (typeof window !== 'undefined') {
      token.trim() ? localStorage.setItem(TOKEN_KEY, token.trim()) : localStorage.removeItem(TOKEN_KEY);
      if (repo.trim()) {
        localStorage.setItem(REPO_KEY, repo.trim());
      }
      if (leetcodeUser.trim()) {
        localStorage.setItem(LEETCODE_USER_KEY, leetcodeUser.trim());
      }
      if (leetcodeSession.trim()) {
        localStorage.setItem(LEETCODE_SESSION_KEY, leetcodeSession.trim());
      } else {
        localStorage.removeItem(LEETCODE_SESSION_KEY);
      }
      if (leetcodeCsrf.trim()) {
        localStorage.setItem(LEETCODE_CSRF_KEY, leetcodeCsrf.trim());
      } else {
        localStorage.removeItem(LEETCODE_CSRF_KEY);
      }
    }
    setSaved(true);
    setTestResult(null);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleClear = () => {
    setToken('');
    if (typeof window !== 'undefined') localStorage.removeItem(TOKEN_KEY);
    setTestResult(null);
  };

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);
    const t = token.trim();
    const r = repo.trim() || 'coderecall-solutions';
    if (!t) { setTestResult({ ok: false, message: 'Please enter a token first.' }); setTesting(false); return; }
    try {
      const [owner, repoName] = r.split('/');
      const res = await fetch(`https://api.github.com/repos/${owner}/${repoName}`, {
        headers: { Authorization: `Bearer ${t}`, Accept: 'application/vnd.github.v3+json', 'User-Agent': 'CodeRecall-App' },
      });
      if (res.ok) {
        const data = await res.json();
        setTestResult({ ok: true, message: `✅ Connected! "${data.full_name}" is accessible. Token is valid.` });
      } else {
        const err = await res.json().catch(() => ({ message: res.statusText }));
        setTestResult({ ok: false, message: `❌ ${res.status} ${err.message}. Check token has "repo" scope.` });
      }
    } catch { setTestResult({ ok: false, message: '❌ Network error — could not reach GitHub API.' }); }
    setTesting(false);
  };

  /** Clean old .md files then push all problems as .cpp only */
  const handleCleanAndSync = async () => {
    setSyncing(true);
    setSyncResult(null);
    const t = token.trim();
    const r = repo.trim() || 'coderecall-solutions';
    if (!t) {
      setSyncResult({ ok: false, message: '⚠️ Save a valid token first.' });
      setSyncing(false);
      return;
    }

    try {
      // Step 1 — Delete old .md files
      setSyncResult({ ok: true, message: '🧹 Step 1/2: Deleting old .md files from GitHub…' });
      const cleanRes = await fetch('/api/migrate/clean-github-md', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ githubToken: t, githubRepo: r }),
      });
      const cleanJson = await cleanRes.json();
      const cleanMsg = cleanJson.message || `Deleted ${cleanJson.deleted ?? 0} .md files.`;

      // Step 2 — Push all solutions as .cpp
      setSyncResult({ ok: true, message: `🧹 ${cleanMsg}\n\n⬆️  Step 2/2: Pushing .cpp solutions to GitHub…` });
      const syncRes = await fetch('/api/github/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ syncAll: true, githubToken: t, githubRepo: r }),
      });
      const syncJson = await syncRes.json();

      if (syncJson.success && syncJson.pushedCount > 0) {
        setSyncResult({
          ok: true,
          message: `✅ Done!\n• ${cleanMsg}\n• Pushed ${syncJson.pushedCount}/${syncJson.total} .cpp files to solutions/ in ${r}.`,
        });
      } else {
        const firstError = syncJson.errors?.[0] || syncJson.error || 'Unknown error';
        setSyncResult({
          ok: false,
          message: `⚠️ Cleanup OK but sync failed.\nError: ${firstError}`,
        });
      }
    } catch {
      setSyncResult({ ok: false, message: '❌ Network error during clean & sync.' });
    }
    setSyncing(false);
  };

  /**
   * Historical Sync — fetches ALL past accepted submissions in batches of 20.
   * Uses the LeetCode session cookie to authenticate the private submissionList API.
   * This is what unlocks full history beyond the ~20-50 public API limit.
   */
  const handleHistoricalSync = async () => {
    const session = leetcodeSession.trim();
    const user = leetcodeUser.trim();
    const t = token.trim();
    const r = repo.trim() || 'coderecall-solutions';

    if (!session) {
      setHistoricalProgress({ batch: 0, totalBatches: 0, imported: 0, updated: 0, done: true, error: '⚠️ Please enter your LeetCode Session Cookie first.' });
      return;
    }
    if (!user) {
      setHistoricalProgress({ batch: 0, totalBatches: 0, imported: 0, updated: 0, done: true, error: '⚠️ Please enter your LeetCode Username first (in the field above, then Save).' });
      return;
    }

    setHistoricalSyncing(true);
    setHistoricalProgress({ batch: 0, totalBatches: 5, imported: 0, updated: 0, done: false });

    // Fetch in optimized batches of 25 — 8 batches (200 items) page through your entire LeetCode submission history
    const BATCH_SIZE = 25;
    const MAX_TOTAL = 200;
    const totalBatches = Math.ceil(MAX_TOTAL / BATCH_SIZE);
    let totalImported = 0;
    let totalUpdated = 0;

    for (let batch = 1; batch <= totalBatches; batch++) {
      const offset = (batch - 1) * BATCH_SIZE;
      setHistoricalProgress({ batch, totalBatches, imported: totalImported, updated: totalUpdated, done: false });
      try {
        const res = await fetch('/api/leetcode/sync', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: user,
            limit: BATCH_SIZE,
            offset,
            githubToken: t || undefined,
            githubRepo: r,
            leetcodeSession: session,
            leetcodeCsrf: leetcodeCsrf.trim() || undefined,
          }),
        });

        const rawText = await res.text();
        let data: { success?: boolean; imported?: number; updated?: number; error?: string } = {};
        try {
          data = JSON.parse(rawText);
        } catch {
          setHistoricalProgress({
            batch, totalBatches, imported: totalImported, updated: totalUpdated, done: true,
            error: `❌ Server returned non-JSON response (HTTP ${res.status}): ${rawText.slice(0, 150)}`,
          });
          setHistoricalSyncing(false);
          return;
        }

        if (!res.ok || !data.success) {
          setHistoricalProgress({
            batch, totalBatches, imported: totalImported, updated: totalUpdated, done: true,
            error: `❌ Batch ${batch} failed: ${data.error || res.statusText}`,
          });
          setHistoricalSyncing(false);
          return;
        }

        totalImported += data.imported || 0;
        totalUpdated += data.updated || 0;

        // If no new problems were imported or updated in this batch, we've reached the end
        if ((data.imported || 0) + (data.updated || 0) === 0) {
          break;
        }
      } catch (err) {

        setHistoricalProgress({
          batch, totalBatches, imported: totalImported, updated: totalUpdated, done: true,
          error: `❌ Network error on batch ${batch}: ${err instanceof Error ? err.message : String(err)}`,
        });
        setHistoricalSyncing(false);
        return;
      }
    }

    setHistoricalProgress({
      batch: totalBatches, totalBatches, imported: totalImported, updated: totalUpdated, done: true,
    });
    setHistoricalSyncing(false);
  };

  const maskedToken = token.length > 8
    ? token.slice(0, 4) + '•'.repeat(Math.min(token.length - 8, 20)) + token.slice(-4)
    : token;

  // ── Re-enrich All AI Explanations ─────────────────────────────────────────
  const [reEnriching, setReEnriching] = useState(false);
  const [reEnrichResult, setReEnrichResult] = useState<{
    ok: boolean;
    message: string;
    enriched?: number;
    total?: number;
    hasMore?: boolean;
    nextOffset?: number;
  } | null>(null);

  const handleReEnrichAll = async (offset = 0) => {
    setReEnriching(true);
    if (offset === 0) setReEnrichResult(null);

    try {
      const res = await fetch('/api/ai/re-enrich-all', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ batchSize: 5, offset }),
      });
      const data = await res.json();

      if (data.success) {
        setReEnrichResult({
          ok: true,
          message: data.message,
          enriched: (reEnrichResult?.enriched || 0) + (data.processed || 0),
          total: data.totalNeedingEnrichment,
          hasMore: data.hasMore,
          nextOffset: data.offset,
        });

        // Auto-continue to next batch if there are more
        if (data.hasMore) {
          setTimeout(() => handleReEnrichAll(data.offset), 1200);
          return; // keep reEnriching=true while continuing
        }
      } else {
        setReEnrichResult({ ok: false, message: data.error || 'Re-enrichment failed.' });
      }
    } catch {
      setReEnrichResult({ ok: false, message: '❌ Network error during re-enrichment.' });
    }
    setReEnriching(false);
  };

  return (
    <div className="min-h-screen bg-[#000000] text-slate-100 px-4 lg:px-8 py-6 space-y-8 max-w-2xl">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-white">Settings</h1>
        <p className="text-xs text-slate-500 mt-0.5">Configure integrations and preferences</p>
      </div>

      {/* GitHub Integration Card */}
      <div className="rounded-2xl bg-[#0a0a0a] border border-[#1a1a1a] overflow-hidden">
        {/* Card Header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-800/60">
          <div className="w-9 h-9 rounded-xl bg-purple-500/15 flex items-center justify-center border border-purple-500/25">
            <Github className="w-4 h-4 text-purple-400" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white">GitHub Integration</h2>
            <p className="text-[11px] text-slate-500">Push solutions (.cpp only) to your repository</p>
          </div>
          <a
            href="https://github.com/settings/tokens/new?scopes=repo&description=CodeRecall"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex items-center gap-1.5 text-[11px] font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            <Key className="w-3 h-3" />
            Generate Token
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <div className="px-5 py-5 space-y-4">
          {/* How-to Steps */}
          <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-4 text-xs space-y-2">
            <p className="font-semibold text-slate-300">Setup guide:</p>
            <ol className="list-decimal list-inside space-y-1 text-slate-400 leading-relaxed">
              <li>Click <strong className="text-indigo-400">"Generate Token"</strong> → GitHub opens with <code className="bg-slate-700 px-1 rounded text-cyan-300">repo</code> scope pre-selected</li>
              <li>Scroll down → click <strong className="text-white">"Generate token"</strong> (classic PAT)</li>
              <li>Copy the token starting with <code className="bg-slate-700 px-1 rounded text-cyan-300">ghp_</code> and paste below</li>
              <li>Click <strong className="text-emerald-400">"Test Connection"</strong> then <strong className="text-indigo-400">"Save Token"</strong></li>
              <li>Click <strong className="text-amber-400">"Clean & Re-sync"</strong> to delete old .md files and push .cpp solutions</li>
            </ol>
          </div>

          {/* Token Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">GitHub Personal Access Token</label>
            <div className="relative">
              <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type={showToken ? 'text' : 'password'}
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                className="w-full bg-slate-900/60 border border-slate-700/80 rounded-xl pl-9 pr-10 py-2.5 text-sm text-slate-200 placeholder-slate-600 font-mono focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/40 transition-all"
              />
              <button onClick={() => setShowToken(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors" type="button">
                {showToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {token && !showToken && <p className="text-[10px] text-slate-600 font-mono">{maskedToken}</p>}
          </div>

          {/* Repo Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Target Repository</label>
            <div className="relative">
              <Github className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                value={repo}
                onChange={(e) => setRepo(e.target.value)}
                placeholder="username/repo-name"
                className="w-full bg-slate-900/60 border border-slate-700/80 rounded-xl pl-9 pr-4 py-2.5 text-sm text-slate-200 placeholder-slate-600 font-mono focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/40 transition-all"
              />
            </div>
          </div>

          {/* LeetCode Username Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">LeetCode Username</label>
            <div className="relative">
              <Zap className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                value={leetcodeUser}
                onChange={(e) => setLeetcodeUser(e.target.value)}
                placeholder="e.g. your_leetcode_handle"
                className="w-full bg-slate-900/60 border border-slate-700/80 rounded-xl pl-9 pr-4 py-2.5 text-sm text-slate-200 placeholder-slate-600 font-mono focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/40 transition-all"
              />
            </div>
            <p className="text-[10px] text-slate-500">Used by the LeetCode Sync engine to automatically fetch your accepted DSA submissions.</p>
          </div>

          {/* Test Result */}
          {testResult && (
            <div className={`flex items-start gap-2.5 px-4 py-3 rounded-xl border text-xs transition-all ${testResult.ok ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-red-500/10 border-red-500/30 text-red-300'}`}>
              {testResult.ok ? <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" /> : <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />}
              <span className="leading-relaxed">{testResult.message}</span>
            </div>
          )}

          {/* Sync Result */}
          {syncResult && (
            <div className={`flex items-start gap-2.5 px-4 py-3 rounded-xl border text-xs transition-all whitespace-pre-line ${syncResult.ok ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-200' : 'bg-amber-500/10 border-amber-500/30 text-amber-300'}`}>
              {syncResult.ok ? <Upload className="w-4 h-4 shrink-0 mt-0.5 text-indigo-400" /> : <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />}
              <span className="leading-relaxed">{syncResult.message}</span>
            </div>
          )}

          {/* Saved banner */}
          {saved && (
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm">
              <CheckCircle2 className="w-4 h-4" />
              Token saved to browser storage.
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2.5 pt-1">
            <button onClick={handleTest} disabled={testing || !token.trim()}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-sm font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed">
              {testing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4 text-indigo-400" />}
              {testing ? 'Testing…' : 'Test Connection'}
            </button>

            <button onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-lg shadow-indigo-600/25 transition-all">
              <Save className="w-4 h-4" />
              Save Token
            </button>

            <button onClick={handleCleanAndSync} disabled={syncing || !token.trim()}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 disabled:bg-slate-800 disabled:text-gray-500 text-white text-sm font-semibold shadow-lg shadow-amber-600/20 transition-all disabled:cursor-not-allowed">
              {syncing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
              {syncing ? 'Working…' : 'Clean & Re-sync'}
            </button>

            {token && (
              <button onClick={handleClear}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800/60 hover:bg-red-500/20 border border-slate-700/60 hover:border-red-500/40 text-slate-400 hover:text-red-400 text-sm font-semibold transition-all">
                <Trash2 className="w-4 h-4" />
                Clear
              </button>
            )}
          </div>

          <p className="text-[10px] text-slate-600 leading-relaxed">
            Your token is stored only in your browser&apos;s localStorage and is sent directly to GitHub when syncing.
            It is never stored on our servers permanently.
          </p>
        </div>
      </div>

      {/* ── AI Intelligence & Chatbot Models (Groq & Google Gemini) ── */}
      <div className="rounded-2xl bg-[#0a0a0a] border border-[#1a1a1a] overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-purple-500/15 flex items-center justify-center border border-purple-500/25">
              <Bot className="w-4 h-4 text-purple-400" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <span>AI Mentor &amp; Chatbot Models</span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-gradient-to-r from-purple-500/20 to-indigo-500/20 text-purple-300 border border-purple-500/30">
                  Groq &amp; Gemini
                </span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Configure Groq (Llama 3.3 70B) and Google Gemini for real-time DSA code assistance and doubt solving.
              </p>
            </div>
          </div>
        </div>

        <div className="px-5 py-5 space-y-4">
          {/* Groq Card */}
          <div className="bg-slate-900/40 border border-purple-500/20 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold text-slate-200">Groq API Key (Recommended · Ultra-Fast)</span>
              </div>
              <a
                href="https://console.groq.com/keys"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-amber-400 hover:text-amber-300 flex items-center gap-1 font-semibold"
              >
                <span>Get Free Key</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Powers <strong className="text-slate-200">Llama 3.3 70B Versatile</strong> at over 300 tokens/sec (~0.3s response). Excellent for line-by-line code explanation without rate limits or 404 errors.
            </p>
            <div className="relative">
              <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type={showGroqKey ? 'text' : 'password'}
                value={groqKey}
                onChange={(e) => setGroqKey(e.target.value)}
                placeholder="gsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl pl-9 pr-10 py-2 text-xs text-slate-200 placeholder-slate-600 font-mono focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/40 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowGroqKey((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
              >
                {showGroqKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {groqTestResult && (
              <div className={`p-2.5 rounded-lg text-xs border ${groqTestResult.ok ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-red-500/10 border-red-500/30 text-red-300'}`}>
                {groqTestResult.message}
              </div>
            )}
          </div>

          {/* Gemini Card */}
          <div className="bg-slate-900/40 border border-indigo-500/20 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-bold text-slate-200">Google Gemini API Key</span>
              </div>
              <a
                href="https://aistudio.google.com/app/apikey"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-semibold"
              >
                <span>Get Free Key</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Powers <strong className="text-slate-200">Gemini 2.0 Flash</strong> and <strong className="text-slate-200">Gemini 1.5 Flash</strong> for deep multimodal algorithmic breakdowns.
            </p>
            <div className="relative">
              <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type={showGeminiKey ? 'text' : 'password'}
                value={geminiKey}
                onChange={(e) => setGeminiKey(e.target.value)}
                placeholder="AIzaSyxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl pl-9 pr-10 py-2 text-xs text-slate-200 placeholder-slate-600 font-mono focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/40 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowGeminiKey((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
              >
                {showGeminiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {geminiTestResult && (
              <div className={`p-2.5 rounded-lg text-xs border ${geminiTestResult.ok ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-red-500/10 border-red-500/30 text-red-300'}`}>
                {geminiTestResult.message}
              </div>
            )}
          </div>

          {/* AI Saved banner */}
          {aiSaved && (
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm">
              <CheckCircle2 className="w-4 h-4" />
              AI Keys saved to browser storage.
            </div>
          )}

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={async () => {
                if (!groqKey.trim()) return;
                setTestingGroq(true);
                setGroqTestResult(null);
                try {
                  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                    method: 'POST',
                    headers: {
                      'Authorization': `Bearer ${groqKey.trim()}`,
                      'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                      model: 'llama-3.3-70b-versatile',
                      messages: [{ role: 'user', content: 'Say "Groq Llama 3.3 connected!" in 5 words.' }],
                      max_tokens: 16,
                    }),
                  });
                  if (res.ok) {
                    setGroqTestResult({ ok: true, message: '✅ Groq API Key connected! (llama-3.3-70b-versatile active)' });
                  } else {
                    const errData = await res.json().catch(() => ({}));
                    setGroqTestResult({ ok: false, message: `❌ Groq error (${res.status}): ${errData.error?.message || res.statusText}` });
                  }
                } catch (err: any) {
                  setGroqTestResult({ ok: false, message: `❌ Connection failed: ${err.message}` });
                } finally {
                  setTestingGroq(false);
                }
              }}
              disabled={testingGroq || !groqKey.trim()}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 text-xs font-semibold transition-all disabled:opacity-40 cursor-pointer"
            >
              {testingGroq ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Cpu className="w-3.5 h-3.5" />}
              <span>{testingGroq ? 'Testing Groq…' : 'Test Groq Key'}</span>
            </button>

            <button
              type="button"
              onClick={async () => {
                if (!geminiKey.trim()) return;
                setTestingGemini(true);
                setGeminiTestResult(null);
                try {
                  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey.trim()}`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      contents: [{ role: 'user', parts: [{ text: 'Hello' }] }]
                    }),
                  });
                  if (res.ok) {
                    setGeminiTestResult({ ok: true, message: '✅ Gemini API Key connected! (gemini-1.5-flash active)' });
                  } else {
                    const errData = await res.json().catch(() => ({}));
                    setGeminiTestResult({ ok: false, message: `❌ Gemini error (${res.status}): ${errData.error?.message || res.statusText}` });
                  }
                } catch (err: any) {
                  setGeminiTestResult({ ok: false, message: `❌ Connection failed: ${err.message}` });
                } finally {
                  setTestingGemini(false);
                }
              }}
              disabled={testingGemini || !geminiKey.trim()}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/30 text-indigo-300 text-xs font-semibold transition-all disabled:opacity-40 cursor-pointer"
            >
              {testingGemini ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
              <span>{testingGemini ? 'Testing Gemini…' : 'Test Gemini Key'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (typeof window !== 'undefined') {
                  groqKey.trim() ? localStorage.setItem(GROQ_KEY, groqKey.trim()) : localStorage.removeItem(GROQ_KEY);
                  geminiKey.trim() ? localStorage.setItem(GEMINI_KEY, geminiKey.trim()) : localStorage.removeItem(GEMINI_KEY);
                }
                setAiSaved(true);
                setTimeout(() => setAiSaved(false), 3000);
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-purple-600/30 transition-all cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save AI Keys</span>
            </button>
          </div>
        </div>
      </div>

      {/* Historical Sync Card */}
      <div className="rounded-2xl bg-[#0a0a0a] border border-[#1a1a1a] overflow-hidden">
        {/* Collapsible Header */}
        <button
          onClick={() => setShowHistorical(v => !v)}
          className="w-full flex items-center gap-3 px-5 py-4 border-b border-slate-800/60 hover:bg-slate-800/30 transition-colors"
        >
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 flex items-center justify-center border border-emerald-500/25">
            <History className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-left flex-1">
            <h2 className="text-sm font-bold text-white">Historical Sync</h2>
            <p className="text-[11px] text-slate-500">Sync all 90+ past LeetCode submissions with AI explanations</p>
          </div>
          {showHistorical ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
        </button>

        {showHistorical && (
          <div className="px-5 py-5 space-y-4">
            {/* Why this is needed */}
            <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-4 text-xs space-y-2">
              <p className="font-semibold text-emerald-300">Why only 39 problems are synced:</p>
              <p className="text-slate-400 leading-relaxed">
                The default sync uses LeetCode&apos;s <strong className="text-slate-300">public API</strong> which returns only ~20–50 recent submissions.
                To sync <strong className="text-white">all 90+ problems</strong>, this tool uses the private API authenticated with your session cookie.
              </p>
              <p className="font-semibold text-emerald-300 mt-2">How to get your LeetCode Session Cookie:</p>
              <ol className="list-decimal list-inside space-y-1 text-slate-400 leading-relaxed">
                <li>Open <strong className="text-indigo-400">leetcode.com</strong> and make sure you are logged in.</li>
                <li>Press <code className="bg-slate-700 px-1 rounded text-cyan-300">F12</code> to open DevTools → go to <strong className="text-white">Storage</strong> tab (Firefox) or <strong className="text-white">Application</strong> tab (Chrome).</li>
                <li>Click <strong className="text-white">Cookies</strong> → <code className="bg-slate-700 px-1 rounded text-cyan-300">https://leetcode.com</code></li>
                <li>Find the cookie named <code className="bg-slate-700 px-1 rounded text-amber-300">LEETCODE_SESSION</code> and copy its <strong className="text-white">Value</strong> (it&apos;s a long string).</li>
                <li>Paste it below and click <strong className="text-emerald-400">Sync All History</strong>.</li>
              </ol>
            </div>

            {/* Session Cookie Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                LeetCode Session Cookie (LEETCODE_SESSION)
              </label>
              <div className="relative">
                <Cookie className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="password"
                  value={leetcodeSession}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val.includes('csrftoken=') || val.includes(';')) {
                      // Automatically parse both if user pasted full cookie header!
                      const parts = val.split(';');
                      let sess = '';
                      let csrf = '';
                      for (const part of parts) {
                        const [k, ...rest] = part.trim().split('=');
                        const v = rest.join('=').trim();
                        if (k.toLowerCase() === 'leetcode_session') sess = v;
                        else if (k.toLowerCase() === 'csrftoken') csrf = v;
                      }
                      if (sess) setLeetcodeSession(sess);
                      else setLeetcodeSession(val);
                      if (csrf) setLeetcodeCsrf(csrf);
                    } else {
                      setLeetcodeSession(val);
                    }
                  }}
                  placeholder="Paste LEETCODE_SESSION (or entire cookie header) here…"
                  className="w-full bg-slate-900/60 border border-slate-700/80 rounded-xl pl-9 pr-4 py-2.5 text-sm text-slate-200 placeholder-slate-600 font-mono focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/40 transition-all"
                />
              </div>
            </div>

            {/* CSRF Token Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                LeetCode CSRF Token (csrftoken) <span className="text-slate-500 font-normal lowercase">(optional but recommended)</span>
              </label>
              <div className="relative">
                <Cookie className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  value={leetcodeCsrf}
                  onChange={(e) => setLeetcodeCsrf(e.target.value.replace(/^csrftoken=/i, '').trim())}
                  placeholder="Paste csrftoken value (found right next to LEETCODE_SESSION in cookies)…"
                  className="w-full bg-slate-900/60 border border-slate-700/80 rounded-xl pl-9 pr-4 py-2.5 text-sm text-slate-200 placeholder-slate-600 font-mono focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/40 transition-all"
                />
              </div>
              <p className="text-[10px] text-slate-500">
                Stored only in your browser&apos;s localStorage. Never sent to any server other than your own app.
              </p>
            </div>

            {/* Progress display */}
            {historicalProgress && (
              <div className={`px-4 py-3 rounded-xl border text-xs space-y-2 ${historicalProgress.error ? 'bg-red-500/10 border-red-500/30 text-red-300' : historicalProgress.done ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-indigo-500/10 border-indigo-500/30 text-indigo-200'}`}>
                {historicalProgress.error ? (
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{historicalProgress.error}</span>
                  </div>
                ) : historicalProgress.done ? (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span className="font-semibold">Historical sync complete!</span>
                    </div>
                    <p>✅ Imported: <strong>{historicalProgress.imported}</strong> new problems</p>
                    <p>🔄 Updated: <strong>{historicalProgress.updated}</strong> existing problems</p>
                    <p className="text-slate-400">AI explanations will generate automatically when you open each problem.</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <RefreshCw className="w-3 h-3 animate-spin" />
                      <span>Processing batch {historicalProgress.batch} of {historicalProgress.totalBatches}…</span>
                    </div>
                    {/* Progress bar */}
                    <div className="w-full bg-slate-800 rounded-full h-1.5">
                      <div
                        className="bg-indigo-500 h-1.5 rounded-full transition-all duration-500"
                        style={{ width: `${Math.round((historicalProgress.batch / historicalProgress.totalBatches) * 100)}%` }}
                      />
                    </div>
                    <p>Imported so far: <strong>{historicalProgress.imported}</strong> · Updated: <strong>{historicalProgress.updated}</strong></p>
                  </div>
                )}
              </div>
            )}

            {/* Sync All History button */}
            <button
              onClick={handleHistoricalSync}
              disabled={historicalSyncing || !leetcodeSession.trim()}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-500 text-white text-sm font-semibold shadow-lg shadow-emerald-600/20 transition-all disabled:cursor-not-allowed"
            >
              {historicalSyncing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <History className="w-4 h-4" />}
              {historicalSyncing ? 'Syncing History…' : 'Sync All History'}
            </button>

            <p className="text-[10px] text-slate-600 leading-relaxed">
              This will sync up to 500 historical accepted submissions. The process runs in batches and may take 3–5 minutes.
              Already-synced problems are skipped automatically.
            </p>
          </div>
        )}
      </div>
      {/* ── Re-enrich All AI Explanations Card ── */}
      <div className="rounded-2xl bg-[#0a0a0a] border border-[#1a1a1a] overflow-hidden">
        <div className="p-5 border-b border-slate-800/60 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-500/25 flex items-center justify-center">
            <Zap className="w-4 h-4 text-purple-400" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white">Re-enrich AI Explanations</h2>
            <p className="text-xs text-slate-500">Fix all problems that have generic placeholder explanations with code-specific ones</p>
          </div>
        </div>

        <div className="p-5 space-y-4">
          <p className="text-xs text-slate-400 leading-relaxed">
            If problems in your vault show generic steps like <span className="text-rose-400 font-mono">&ldquo;Initialize tracking variables and state structures...&rdquo;</span>,
            click below to regenerate their explanations from the actual submitted source code.
            Processes 5 problems per batch — runs automatically until all are fixed.
          </p>

          <button
            onClick={() => handleReEnrichAll(0)}
            disabled={reEnriching}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <RefreshCw className={`w-4 h-4 ${reEnriching ? 'animate-spin' : ''}`} />
            {reEnriching
              ? `Generating code-specific explanations… (batch ${reEnrichResult?.enriched ?? 0}/${reEnrichResult?.total ?? '?'})`
              : '✨ Re-enrich All Problems'}
          </button>

          {reEnrichResult && (
            <div className={`rounded-xl p-3 text-xs leading-relaxed ${
              reEnrichResult.ok
                ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-300'
                : 'bg-rose-500/10 border border-rose-500/20 text-rose-300'
            }`}>
              {reEnrichResult.message}
              {reEnrichResult.ok && reEnrichResult.total !== undefined && (
                <div className="mt-1 text-slate-400">
                  Updated: {reEnrichResult.enriched ?? 0}/{reEnrichResult.total} problems
                  {reEnrichResult.hasMore && ' — continuing next batch…'}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── Database & Data Portability (Zero Data Loss) Card ── */}
      <div className="rounded-2xl bg-[#0a0a0a] border border-[#1a1a1a] overflow-hidden">
        <div className="p-5 border-b border-slate-800/60 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/25 flex items-center justify-center">
            <Database className="w-4 h-4 text-cyan-400" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white">Database & Data Portability</h2>
            <p className="text-xs text-slate-500">Backup your entire database as JSON or import it seamlessly between Neon, Supabase, or offline storage</p>
          </div>
        </div>

        <div className="p-5 space-y-4">
          <p className="text-xs text-slate-400 leading-relaxed">
            Your accepted submissions, source code, spaced repetition history, and AI breakdowns can be exported at any time.
            If you ever switch between Neon, Supabase, or run offline, use these tools for instant zero-data-loss migration.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              onClick={() => window.open('/api/backup?download=true', '_blank')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold transition-all shadow-md active:scale-95"
            >
              <Download className="w-4 h-4 text-cyan-400" />
              <span>Download Database Backup (JSON)</span>
            </button>

            <label className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/80 text-slate-300 text-xs font-semibold cursor-pointer transition-all shadow-md active:scale-95">
              <Upload className="w-4 h-4 text-indigo-400" />
              <span>{restoringBackup ? 'Restoring…' : 'Restore from JSON File'}</span>
              <input
                type="file"
                accept=".json"
                className="hidden"
                disabled={restoringBackup}
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  setRestoringBackup(true);
                  setBackupMessage(null);
                  try {
                    const text = await file.text();
                    const parsed = JSON.parse(text);
                    const res = await fetch('/api/backup', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify(parsed),
                    });
                    const json = await res.json();
                    if (json.success) {
                      setBackupMessage({
                        ok: true,
                        message: `✅ Successfully restored ${json.restoredCount} problems into active database!`,
                      });
                    } else {
                      setBackupMessage({ ok: false, message: `❌ Restore failed: ${json.error}` });
                    }
                  } catch (err: unknown) {
                    setBackupMessage({
                      ok: false,
                      message: `❌ Invalid backup file: ${err instanceof Error ? err.message : String(err)}`,
                    });
                  } finally {
                    setRestoringBackup(false);
                    e.target.value = '';
                  }
                }}
              />
            </label>
          </div>

          {backupMessage && (
            <div
              className={`rounded-xl p-3 text-xs leading-relaxed ${
                backupMessage.ok
                  ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-300'
                  : 'bg-rose-500/10 border border-rose-500/20 text-rose-300'
              }`}
            >
              {backupMessage.message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
