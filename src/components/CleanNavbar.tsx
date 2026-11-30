'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { RefreshCw, Code2, ExternalLink, CheckCircle, AlertCircle, SlidersHorizontal, Key } from 'lucide-react';
import SyncSettingsModal from './SyncSettingsModal';

interface CleanNavbarProps {
  username: string;
  onUsernameChange: (name: string) => void;
  onSync: (session?: string, limit?: number) => Promise<void>;
  isSyncing: boolean;
  syncStatus: { message: string; ok: boolean | null } | null;
  totalCount: number;
}

export default function CleanNavbar({
  username,
  onUsernameChange,
  onSync,
  isSyncing,
  syncStatus,
  totalCount,
}: CleanNavbarProps) {
  const [inputVal, setInputVal] = useState(username);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [hasSessionCookie, setHasSessionCookie] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const cookie = localStorage.getItem('leetcodesync_session');
      setHasSessionCookie(Boolean(cookie && cookie.trim().length > 10));
    }
  }, [isSettingsOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal.trim()) {
      onUsernameChange(inputVal.trim());
      onSync();
    }
  };

  return (
    <>
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Logo & Title */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-sm">
                <Code2 className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-slate-900 text-base tracking-tight">LeetCode Sync</span>
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
                    {totalCount} {totalCount === 1 ? 'Problem' : 'Problems'}
                  </span>
                </div>
                <p className="text-xs text-slate-500 hidden sm:block">Personal Synced Problem Archive</p>
              </div>
            </div>

            {/* Sync Controls */}
            <div className="flex items-center gap-2 sm:gap-3">
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="LeetCode username"
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    className="w-32 sm:w-44 px-3 py-1.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSyncing || !inputVal.trim()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm transition-colors"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                  <span className="hidden sm:inline">{isSyncing ? 'Syncing...' : 'Sync Now'}</span>
                  <span className="sm:hidden">{isSyncing ? '...' : 'Sync'}</span>
                </button>
              </form>

              {/* Sync Settings (Cookie & Full Sync) Button */}
              <button
                type="button"
                onClick={() => setIsSettingsOpen(true)}
                title="Sync Settings & Cookie Auth"
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors relative ${
                  hasSessionCookie
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span className="hidden md:inline">{hasSessionCookie ? 'Auth Active' : 'Sync Settings'}</span>
                {hasSessionCookie && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                )}
              </button>

              {username && (
                <a
                  href={`https://leetcode.com/${username}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="View LeetCode Profile"
                  className="hidden lg:inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  <span>/{username}</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              )}
            </div>
          </div>

          {/* Sync Status Banner */}
          {syncStatus && syncStatus.message && (
            <div className={`py-1.5 px-3 mb-2 rounded-md text-xs flex items-center justify-between gap-2 ${
              syncStatus.ok === false
                ? 'bg-rose-50 text-rose-700 border border-rose-200'
                : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
            }`}>
              <div className="flex items-center gap-2">
                {syncStatus.ok === false ? (
                  <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                ) : (
                  <CheckCircle className="w-3.5 h-3.5 flex-shrink-0" />
                )}
                <span>{syncStatus.message}</span>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Settings Modal */}
      <SyncSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onTriggerSync={onSync}
        isSyncing={isSyncing}
      />
    </>
  );
}
