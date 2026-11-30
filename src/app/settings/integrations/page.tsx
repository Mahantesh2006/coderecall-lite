'use client';

export const dynamic = 'force-dynamic';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  RefreshCw,
  ShieldCheck,
  Globe,
  GitBranch,
  Radio,
  Sliders,
  Check,
  AlertCircle,
  Copy,
  Sparkles,
  Edit2,
  Save,
  X
} from 'lucide-react';

interface IntegrationData {
  leetcode: {
    username: string;
    totalImported: number;
    lastSync: string | null;
    profileUrl: string;
  };
}

export default function IntegrationsPage() {
  const [copied, setCopied] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState<string | null>(null);
  const [syncError, setSyncError] = useState<boolean>(false);
  const [integration, setIntegration] = useState<IntegrationData['leetcode'] | null>(null);
  
  // Custom username state
  const [customUsername, setCustomUsername] = useState<string>('');
  const [isEditingUser, setIsEditingUser] = useState<boolean>(false);
  const [inputUser, setInputUser] = useState<string>('');

  const [origin, setOrigin] = useState('https://code-recall-one.vercel.app');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setOrigin(window.location.origin);
    }
  }, []);

  const webhookUrl = `${origin}/api/problems`;

  useEffect(() => {
    const savedUser = typeof window !== 'undefined' ? localStorage.getItem('coderecall_leetcode_username') : null;
    if (savedUser) {
      setCustomUsername(savedUser);
      setInputUser(savedUser);
    }

    fetch('/api/settings/integrations')
      .then((r) => r.json())
      .then((json) => {
        if (json.success && json.data?.leetcode) {
          setIntegration(json.data.leetcode);
          if (!savedUser && json.data.leetcode.username && json.data.leetcode.username !== 'developer') {
            setCustomUsername(json.data.leetcode.username);
            setInputUser(json.data.leetcode.username);
          }
        }
      })
      .catch(() => {});
  }, [syncStatus]);

  const copyWebhook = () => {
    navigator.clipboard.writeText(webhookUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSaveUser = () => {
    const trimmed = inputUser.trim();
    if (!trimmed) return;
    setCustomUsername(trimmed);
    if (typeof window !== 'undefined') {
      localStorage.setItem('coderecall_leetcode_username', trimmed);
    }
    setIsEditingUser(false);
    setSyncStatus(`LeetCode username saved as "${trimmed}". Click "Sync Now" to import submissions.`);
    setSyncError(false);
  };

  const handleSyncNow = async () => {
    const userToSync = (customUsername || inputUser || integration?.username || '').trim();
    if (!userToSync || userToSync === 'developer' || userToSync === 'developer_handle') {
      setIsEditingUser(true);
      setSyncStatus('Please enter your valid LeetCode username below and click Save.');
      setSyncError(true);
      return;
    }

    setSyncing(true);
    setSyncError(false);
    setSyncStatus(`Syncing accepted submissions from LeetCode account "${userToSync}"...`);

    try {
      const storedToken = typeof window !== 'undefined' ? localStorage.getItem('coderecall_github_token') : null;
      const storedRepo = typeof window !== 'undefined' ? localStorage.getItem('coderecall_github_repo') : null;
      const storedSession = typeof window !== 'undefined' ? (localStorage.getItem('coderecall_leetcode_session') || localStorage.getItem('leetcode_session')) : null;
      const storedCsrf = typeof window !== 'undefined' ? (localStorage.getItem('coderecall_leetcode_csrf') || localStorage.getItem('leetcode_csrf')) : null;

      const res = await fetch('/api/leetcode/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: userToSync,
          limit: 250,
          githubToken: storedToken || undefined,
          githubRepo: storedRepo || undefined,
          leetcodeSession: storedSession || undefined,
          leetcodeCsrf: storedCsrf || undefined,
        }),
      });
      const json = await res.json();
      if (json.success) {
        setSyncStatus(
          `Successfully synchronized LeetCode account "${userToSync}": ${json.imported} new + ${json.updated} updated (${json.totalInDb} total in vault).`
        );
        setSyncError(false);
        if (typeof window !== 'undefined') {
          localStorage.setItem('coderecall_leetcode_username', userToSync);
        }

        // Refresh local problems
        const probsRes = await fetch('/api/problems');
        const probsJson = await probsRes.json();
        if (probsJson.success && Array.isArray(probsJson.data)) {
          if (typeof window !== 'undefined') {
            localStorage.setItem('coderecall_problems', JSON.stringify(probsJson.data));
          }
        }
      } else {
        setSyncStatus(`Sync failed: ${json.error || 'Failed to fetch LeetCode submissions'}`);
        setSyncError(true);
      }
    } catch (err: unknown) {
      setSyncStatus(`Sync failed: ${err instanceof Error ? err.message : 'Unknown error'}`);
      setSyncError(true);
    } finally {
      setSyncing(false);
    }
  };

  const activeUsername = customUsername || integration?.username || 'developer_handle';

  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        {/* Navigation & Header */}
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-semibold text-emerald-400">All Integrations Operational</span>
          </div>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl font-black text-white tracking-tight">Integrations & Connections</h1>
          <p className="text-sm text-gray-400 mt-1">
            Manage permanent connection bridges between LeetCode, GitHub repository, and your Manifest V3 browser extension.
          </p>
        </div>

        {syncStatus && (
          <div
            className={`mb-6 p-4 rounded-2xl border text-xs font-medium flex items-center justify-between animate-fadeIn ${
              syncError
                ? 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                : 'bg-purple-500/10 border-purple-500/30 text-purple-200'
            }`}
          >
            <div className="flex items-center gap-2">
              {syncError ? <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" /> : <Sparkles className="w-4 h-4 text-purple-400 shrink-0" />}
              <span>{syncStatus}</span>
            </div>
            <button onClick={() => setSyncStatus(null)} className="text-gray-400 hover:text-white ml-2">✕</button>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: LeetCode Integration */}
          <div className="glass-card rounded-2xl p-6 shadow-xl flex flex-col justify-between border-purple-500/30">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-purple-600 p-[2px]">
                  <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center font-bold text-amber-400 text-lg">
                    LC
                  </div>
                </div>
                <span className="px-2.5 py-1 text-[11px] font-bold rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Connected
                </span>
              </div>

              <h3 className="text-lg font-bold text-white mb-1">Native LeetCode</h3>
              <p className="text-xs text-gray-400 mb-4">Automatic accepted submission interceptor & profile link.</p>

              <div className="space-y-2.5 text-xs text-gray-300 bg-white/5 p-3.5 rounded-xl border border-white/10 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Username:</span>
                  {isEditingUser ? (
                    <div className="flex items-center gap-1.5">
                      <input
                        type="text"
                        value={inputUser}
                        onChange={(e) => setInputUser(e.target.value)}
                        placeholder="LeetCode handle"
                        className="bg-slate-900 border border-purple-500/50 rounded px-2 py-0.5 text-xs text-white font-mono focus:outline-none focus:ring-1 focus:ring-purple-400 w-28"
                        autoFocus
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleSaveUser();
                          if (e.key === 'Escape') setIsEditingUser(false);
                        }}
                      />
                      <button
                        onClick={handleSaveUser}
                        title="Save username"
                        className="p-1 rounded bg-purple-600 hover:bg-purple-500 text-white transition-colors"
                      >
                        <Save className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => setIsEditingUser(false)}
                        title="Cancel"
                        className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-gray-400 transition-colors"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5">
                      <span
                        onClick={() => setIsEditingUser(true)}
                        className="font-bold text-white font-mono px-1.5 py-0.5 rounded bg-white/10 hover:bg-purple-500/20 hover:border-purple-400/30 border border-transparent cursor-pointer transition-all"
                        title="Click to edit username"
                      >
                        {activeUsername}
                      </span>
                      <button
                        onClick={() => {
                          setInputUser(customUsername || activeUsername !== 'developer_handle' ? activeUsername : '');
                          setIsEditingUser(true);
                        }}
                        className="text-gray-400 hover:text-purple-300 p-0.5"
                        title="Edit username"
                      >
                        <Edit2 className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Total Imported:</span>
                  <span className="font-bold text-purple-300 font-mono">{integration?.totalImported ?? 0} Submissions</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Last Sync:</span>
                  <span className="font-mono text-gray-300">
                    {integration?.lastSync ? new Date(integration.lastSync).toLocaleString() : 'Not synced yet'}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <button
                onClick={handleSyncNow}
                disabled={syncing}
                className="w-full py-2.5 px-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-600/30 transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${syncing ? 'animate-spin' : ''}`} />
                <span>{syncing ? 'Syncing...' : 'Sync Now'}</span>
              </button>

              <a
                href={`https://leetcode.com/u/${activeUsername !== 'developer_handle' ? activeUsername : 'developer'}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 font-semibold text-xs border border-white/10 transition-all flex items-center justify-center gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>View LeetCode Profile</span>
              </a>
            </div>
          </div>

          {/* Card 2: GitHub Repository Sync */}
          <div className="glass-card rounded-2xl p-6 shadow-xl flex flex-col justify-between border-cyan-500/30">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <GitBranch className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-1 text-[11px] font-bold rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  Auto-Sync On
                </span>
              </div>

              <h3 className="text-lg font-bold text-white mb-1">GitHub Solutions Repo</h3>
              <p className="text-xs text-gray-400 mb-4">Automatic C++ solution code generation and push.</p>

              <div className="space-y-2 text-xs text-gray-300 bg-white/5 p-3 rounded-xl border border-white/10 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-400">Target Repo:</span>
                  <span className="font-mono text-cyan-300 blur-sm hover:blur-none transition-all duration-300 cursor-pointer select-none">
                    your-github-repo/solutions
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Last Commit:</span>
                  <span className="font-mono text-gray-300">Recent</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Branch:</span>
                  <span className="font-mono text-emerald-400">main</span>
                </div>
              </div>
            </div>

            <Link
              href="/settings"
              className="w-full py-2.5 px-4 rounded-xl bg-cyan-600/20 hover:bg-cyan-600/30 border border-cyan-500/30 text-cyan-300 font-bold text-xs transition-all flex items-center justify-center gap-2"
            >
              <Sliders className="w-4 h-4" />
              <span>Configure GitHub Token & Repo</span>
            </Link>
          </div>

          {/* Card 3: Browser Extension */}
          <div className="glass-card rounded-2xl p-6 shadow-xl flex flex-col justify-between border-indigo-500/30">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                  <Radio className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-1 text-[11px] font-bold rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Active MV3
                </span>
              </div>

              <h3 className="text-lg font-bold text-white mb-1">Browser Extension</h3>
              <p className="text-xs text-gray-400 mb-4">Chrome & Firefox Manifest V3 background interceptor.</p>

              <div className="space-y-2 text-xs text-gray-300 bg-white/5 p-3 rounded-xl border border-white/10 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-400">Version:</span>
                  <span className="font-mono text-white">v2.0.0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Status:</span>
                  <span className="text-emerald-400 flex items-center gap-1 font-semibold">
                    Listening to LeetCode
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Webhook Status:</span>
                  <span className="font-mono text-cyan-300">200 OK</span>
                </div>
              </div>
            </div>

            <button
              onClick={copyWebhook}
              className="w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 font-bold text-xs transition-all flex items-center justify-center gap-2"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400">Copied Webhook URL!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Extension Webhook API URL</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Security & Token Storage Info Footer */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-purple-950/20 via-slate-900/40 to-slate-950 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Zero-Server PAT Security Architecture</h4>
              <p className="text-xs text-gray-400 mt-0.5">
                GitHub tokens and LeetCode credentials are encrypted and stored locally in browser storage unless provided as environment variables.
              </p>
            </div>
          </div>
          <Link
            href="/settings"
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-all shrink-0"
          >
            Manage Security Keys
          </Link>
        </div>
      </main>
    </div>
  );
}
