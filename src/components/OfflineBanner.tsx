'use client';

import { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';

/**
 * OfflineBanner — shows a subtle non-intrusive banner when navigator.onLine is false.
 * Disappears automatically when the user goes back online.
 */
export function OfflineBanner() {
  const [isOffline, setIsOffline] = useState(false);
  const [justReconnected, setJustReconnected] = useState(false);

  useEffect(() => {
    // Set initial state
    setIsOffline(!navigator.onLine);

    const handleOffline = () => {
      setIsOffline(true);
      setJustReconnected(false);
    };

    const handleOnline = () => {
      setIsOffline(false);
      setJustReconnected(true);
      // Hide the "reconnected" message after 3 seconds
      setTimeout(() => setJustReconnected(false), 3000);
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);
    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, []);

  if (!isOffline && !justReconnected) return null;

  return (
    <div
      className={`
        fixed top-0 left-0 right-0 z-[9999]
        flex items-center justify-center gap-2
        px-4 py-2 text-xs font-medium
        transition-all duration-300 ease-in-out
        ${isOffline
          ? 'bg-amber-500/20 border-b border-amber-500/30 text-amber-300'
          : 'bg-emerald-500/20 border-b border-emerald-500/30 text-emerald-300'
        }
      `}
    >
      {isOffline ? (
        <>
          <WifiOff className="w-3 h-3 shrink-0" />
          <span>
            Offline Mode — review progress saves locally and syncs when reconnected
          </span>
        </>
      ) : (
        <>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          <span>Back online — syncing review progress...</span>
        </>
      )}
    </div>
  );
}
