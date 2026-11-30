'use client';

import React, { useState, useEffect } from 'react';
import { X, Key, ShieldCheck, Copy, Check, ExternalLink, HelpCircle, RefreshCw } from 'lucide-react';

interface SyncSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTriggerSync: (session?: string, limit?: number) => Promise<void>;
  isSyncing: boolean;
}

export default function SyncSettingsModal({
  isOpen,
  onClose,
  onTriggerSync,
  isSyncing,
}: SyncSettingsModalProps) {
  const [sessionCookie, setSessionCookie] = useState('');
  const [limit, setLimit] = useState(50);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [origin, setOrigin] = useState('https://coderecall-lite-837p.vercel.app');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setOrigin(window.location.origin);
      const saved = localStorage.getItem('leetcodesync_session') || '';
      setSessionCookie(saved);
      const savedLimit = localStorage.getItem('leetcodesync_limit');
      if (savedLimit) setLimit(Number(savedLimit) || 50);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const webhookUrl = `${origin}/api/problems`;

  const handleSave = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('leetcodesync_session', sessionCookie.trim());
      localStorage.setItem('leetcodesync_limit', String(limit));
    }
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleSyncWithSession = async () => {
    handleSave();
    await onTriggerSync(sessionCookie.trim(), limit);
    onClose();
  };

  const handleCopyWebhook = () => {
    navigator.clipboard.writeText(webhookUrl);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div
        className="bg-white w-full max-w-xl rounded-2xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
              <Key className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">Sync & Authentication Settings</h3>
              <p className="text-xs text-slate-500">Configure full historical sync & submitted code access</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-5 text-sm text-slate-600">
          {/* Explanation Box */}
          <div className="p-3.5 bg-blue-50/60 rounded-xl border border-blue-100 text-xs text-blue-900 leading-relaxed">
            <div className="font-semibold flex items-center gap-1.5 mb-1 text-blue-800">
              <ShieldCheck className="w-4 h-4" />
              <span>Why is a Session Cookie needed?</span>
            </div>
            <p>
              LeetCode protects your submitted code as private. Without a session cookie, LeetCode only exposes your <strong>last 20 accepted titles</strong> and <strong>hides your code</strong>.
              Adding your cookie unlocks your <strong>entire submission history</strong> and pulls your <strong>exact code</strong>.
            </p>
          </div>

          {/* Session Cookie Input */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                LeetCode Session Cookie (LEETCODE_SESSION)
              </label>
              {sessionCookie && (
                <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                  <Check className="w-3 h-3" /> Cookie Configured
                </span>
              )}
            </div>
            <textarea
              rows={3}
              placeholder="Paste your LEETCODE_SESSION cookie here..."
              value={sessionCookie}
              onChange={(e) => setSessionCookie(e.target.value)}
              className="w-full px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all resize-none"
            />
            {/* Guide */}
            <div className="text-[11px] text-slate-500 space-y-0.5 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
              <div className="font-medium text-slate-700">How to get your cookie in 15 seconds:</div>
              <ol className="list-decimal list-inside space-y-0.5 text-slate-500">
                <li>Log in to <a href="https://leetcode.com" target="_blank" rel="noreferrer" className="text-blue-600 underline">leetcode.com</a> in your browser.</li>
                <li>Press <kbd className="px-1 py-0.5 bg-white border border-slate-200 rounded text-[10px]">F12</kbd> (or right click &rarr; Inspect).</li>
                <li>Go to <strong>Application</strong> (Chrome) or <strong>Storage</strong> (Firefox) &rarr; <strong>Cookies</strong> &rarr; <code className="text-[10px] text-slate-700">https://leetcode.com</code>.</li>
                <li>Double click and copy the value of <strong>LEETCODE_SESSION</strong>.</li>
              </ol>
            </div>
          </div>

          {/* Limit Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
              Maximum Submissions to Fetch
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[20, 50, 100, 200].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setLimit(val)}
                  className={`py-1.5 px-3 rounded-lg text-xs font-medium border text-center transition-all ${
                    limit === val
                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {val} problems
                </button>
              ))}
            </div>
          </div>

          {/* Extension Webhook URL */}
          <div className="pt-2 border-t border-slate-200 space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Browser Extension Webhook URL
              </label>
              <span className="text-[11px] text-slate-400">For auto-syncing</span>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={webhookUrl}
                className="flex-1 px-3 py-1.5 text-xs font-mono bg-slate-50 border border-slate-200 rounded-lg text-slate-600 select-all"
              />
              <button
                type="button"
                onClick={handleCopyWebhook}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-lg shadow-sm transition-colors"
              >
                {copiedUrl ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedUrl ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <p className="text-[11px] text-slate-400">
              Paste this into your CodeRecall browser extension options to automatically sync new solutions.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleSave}
            className="px-3.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors"
          >
            {savedSuccess ? 'Saved to Browser!' : 'Save Settings'}
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={isSyncing}
              onClick={handleSyncWithSession}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:opacity-50 rounded-lg shadow-sm transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'Syncing...' : 'Save & Sync All'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
