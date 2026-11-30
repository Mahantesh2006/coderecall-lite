'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Library,
  BookOpen,
  Compass,
  Activity,
  Settings2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { problemStore } from '@/lib/store';

interface NavItem {
  label: string;
  icon: React.ElementType;
  href: string;
  isReview?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard',  icon: LayoutDashboard, href: '/' },
  { label: 'Roadmaps',   icon: Compass,          href: '/roadmaps' },
  { label: 'Library',    icon: Library,          href: '/library' },
  { label: 'Review',     icon: BookOpen,         href: '/review', isReview: true },
  { label: 'Activity',   icon: Activity,         href: '/activity' },
];

const BOTTOM_ITEMS: NavItem[] = [
  { label: 'Settings', icon: Settings2, href: '/settings' },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [dueCount, setDueCount] = useState<number>(0);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
    const updateDue = () => {
      const metrics = problemStore.getTelemetryMetrics();
      setDueCount(metrics.dueToday || 0);
    };
    updateDue();

    fetch('/api/problems?filter=due')
      .then(res => res.json())
      .then(json => {
        if (json.success && Array.isArray(json.data)) {
          setDueCount(json.data.length);
        }
      })
      .catch(() => {});

    return problemStore.subscribe(updateDue);
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const userName = process.env.NEXT_PUBLIC_USER_DISPLAY_NAME || 'Developer';
  const userInitial = userName.charAt(0).toUpperCase();

  const NavLink = ({ item }: { item: NavItem }) => {
    const active = isActive(item.href);

    return (
      <Link
        key={item.href}
        href={item.href}
        title={item.label}
        className={`
          relative flex items-center gap-3 rounded-xl text-sm font-medium
          transition-all duration-200 group
          ${collapsed ? 'justify-center p-2.5 mx-auto w-10 h-10' : 'px-3.5 py-2.5'}
          ${active
            ? 'bg-[#0d0d0d] text-white border border-[#222222]'
            : 'text-neutral-400 hover:text-white hover:bg-[#0a0a0a] border border-transparent'
          }
        `}
      >
        <item.icon
          className={`shrink-0 transition-colors ${collapsed ? 'w-5 h-5' : 'w-4 h-4'}
            ${active ? 'text-indigo-400' : 'text-neutral-500 group-hover:text-neutral-200'}`}
        />

        {!collapsed && (
          <span className="truncate tracking-tight font-medium">{item.label}</span>
        )}

        {/* Live Due Count Badge on Review */}
        {!collapsed && item.isReview && mounted && dueCount > 0 && (
          <span className="ml-auto text-[10px] font-bold font-mono bg-rose-950/80 text-rose-400 border border-rose-900/60 px-2 py-0.5 rounded-full">
            {dueCount}
          </span>
        )}

        {/* Active indicator dot */}
        {active && !collapsed && (
          <span
            className={`w-1.5 h-1.5 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.9)] ${
              item.isReview && mounted && dueCount > 0 ? 'mr-1' : 'ml-auto'
            }`}
          />
        )}

        {/* Collapsed tooltip */}
        {collapsed && (
          <div className="absolute left-full ml-3 px-3 py-1.5 bg-[#0d0d0d] border border-[#222222] text-white text-xs font-semibold rounded-xl whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity shadow-2xl z-50 flex items-center gap-2">
            <span>{item.label}</span>
            {item.isReview && mounted && dueCount > 0 && (
              <span className="text-[10px] bg-rose-950/80 text-rose-400 border border-rose-900/60 px-1.5 py-0.5 rounded-full font-mono font-bold">
                {dueCount}
              </span>
            )}
            <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-[#0d0d0d]" />
          </div>
        )}
      </Link>
    );
  };

  return (
    <>
    <aside
      className={`
        hidden lg:flex flex-col h-screen sticky top-0 shrink-0 z-30
        bg-black border-r border-[#1a1a1a]
        transition-all duration-300 ease-in-out select-none
        ${collapsed ? 'w-[68px]' : 'w-64'}
      `}
    >
      {/* Subtle ambient glow */}
      <div className="absolute top-0 left-0 w-48 h-48 rounded-full bg-purple-600/[0.07] blur-3xl pointer-events-none" />

      {/* ── Logo / Brand ──────────────────────────── */}
      <div className={`flex items-center gap-3 px-4 py-5 ${collapsed ? 'justify-center px-2' : ''}`}>
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          {/* Glowing icon */}
          <div className="relative w-10 h-10 shrink-0">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500 via-indigo-500 to-cyan-400 opacity-60 blur-[10px] group-hover:opacity-90 transition-opacity" />
            <div className="relative w-full h-full rounded-2xl bg-gradient-to-br from-purple-500 via-indigo-500 to-cyan-400 p-[1.5px] shadow-[0_0_20px_rgba(168,85,247,0.3)]">
              <div className="w-full h-full bg-black rounded-[14px] flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-purple-300 group-hover:text-cyan-300 transition-colors"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
                  <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
                  <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
                  <path d="M17.599 6.5a3 3 0 0 0 .399-1.375" />
                  <path d="M6.002 5.125A3 3 0 0 0 6.4 6.5" />
                  <path d="M3.477 10.896a4 4 0 0 1 .585-.396" />
                  <path d="M19.938 10.5a4 4 0 0 1 .585.396" />
                  <path d="M6 18a4 4 0 0 1-1.967-.516" />
                  <path d="M19.967 17.484A4 4 0 0 1 18 18" />
                </svg>
              </div>
            </div>
          </div>

          {!collapsed && (
            <div className="overflow-hidden">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-[15px] tracking-tight text-white whitespace-nowrap">
                  CodeRecall
                </span>
                <span className="text-[9px] font-extrabold bg-[#1a1a1a] text-neutral-400 border border-[#2a2a2a] px-1.5 py-0.5 rounded font-mono whitespace-nowrap">
                  v2
                </span>
              </div>
              <p className="text-[11px] text-neutral-500 whitespace-nowrap font-medium">Active Recall Engine</p>
            </div>
          )}
        </Link>
      </div>

      {/* ── Divider ─────────────────────── */}
      <div className="mx-4 h-px bg-[#1a1a1a] mb-2" />

      {/* ── Primary Navigation ───────────── */}
      <nav className="flex-1 flex flex-col gap-0.5 px-3 py-2 overflow-y-auto">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.href} item={item} />
        ))}
      </nav>

      {/* ── Separator ──────────────────── */}
      <div className="mx-4 h-px bg-[#1a1a1a] my-2" />

      {/* ── Bottom Navigation ───────────── */}
      <div className="px-3 pb-2 flex flex-col gap-0.5">
        {BOTTOM_ITEMS.map((item) => (
          <NavLink key={item.href} item={item} />
        ))}
      </div>

      {/* ── User Profile ────────────────── */}
      <div className="mx-3 h-px bg-[#1a1a1a] mb-2" />
      <div
        className={`flex items-center gap-3 px-3 py-2.5 mb-3 mx-3 rounded-xl bg-[#0a0a0a] border border-[#1e1e1e] ${
          collapsed ? 'justify-center px-1.5' : ''
        }`}
      >
        <div className="relative shrink-0">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-400 flex items-center justify-center text-xs font-black text-white select-none shadow-md">
            {userInitial}
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-black" />
        </div>

        {!collapsed && (
          <div className="overflow-hidden flex-1 min-w-0">
            <p className="text-xs font-bold text-neutral-200 truncate">{userName}</p>
            <p className="text-[10px] text-emerald-400 font-medium truncate flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse inline-block" />
              Spaced Repetition Active
            </p>
          </div>
        )}
      </div>

      {/* ── Collapse Toggle Button ─────── */}
      <button
        onClick={() => setCollapsed((c) => !c)}
        title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        className="absolute -right-3.5 top-20 w-7 h-7 rounded-full bg-black border border-[#2a2a2a] flex items-center justify-center text-neutral-400 hover:text-white hover:border-indigo-500/60 transition-all duration-200 z-40 shadow-xl hover:scale-110 active:scale-95"
      >
        {collapsed ? (
          <ChevronRight className="w-3.5 h-3.5" />
        ) : (
          <ChevronLeft className="w-3.5 h-3.5" />
        )}
      </button>
    </aside>

    {/* ── Mobile Bottom Navigation Bar (lg:hidden) ─── */}
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-black border-t border-[#1a1a1a] flex items-center justify-around px-2 py-2 safe-area-inset-bottom">
      {[...NAV_ITEMS, ...BOTTOM_ITEMS].map((item) => {
        const active = isActive(item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`relative flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all active:scale-95 ${
              active ? 'text-white' : 'text-neutral-500 hover:text-neutral-300'
            }`}
          >
            <div className={`relative p-1.5 rounded-lg transition-all ${active ? 'bg-[#0d0d0d] border border-[#222222]' : ''}`}>
              <Icon className={`w-5 h-5 ${active ? 'text-indigo-400' : 'text-neutral-500'}`} />
              {/* Due badge on Review icon */}
              {item.isReview && mounted && dueCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-black flex items-center justify-center">
                  {dueCount > 9 ? '9+' : dueCount}
                </span>
              )}
            </div>
            <span className={`text-[9px] font-semibold ${active ? 'text-white' : 'text-neutral-600'}`}>
              {item.label}
            </span>
            {active && (
              <span className="absolute top-0.5 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-indigo-400 shadow-[0_0_6px_rgba(129,140,248,0.9)]" />
            )}
          </Link>
        );
      })}
    </nav>
    </>
  );
}

