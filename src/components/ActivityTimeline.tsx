'use client';

import React from 'react';
import { ActivityEvent } from '@/lib/types';
import { Activity, CheckCircle, Sparkles, GitCommit, Radio, Clock } from 'lucide-react';

interface ActivityTimelineProps {
  events: ActivityEvent[];
}

export const ActivityTimeline: React.FC<ActivityTimelineProps> = ({ events }) => {
  const getEventIcon = (type: ActivityEvent['type']) => {
    switch (type) {
      case 'SUBMISSION':
        return <CheckCircle className="w-4 h-4 text-emerald-400" />;
      case 'AI_SUMMARY':
        return <Sparkles className="w-4 h-4 text-purple-400" />;
      case 'GITHUB_SYNC':
        return <GitCommit className="w-4 h-4 text-cyan-400" />;
      case 'EXTENSION_EVENT':
        return <Radio className="w-4 h-4 text-amber-400" />;
      default:
        return <Activity className="w-4 h-4 text-indigo-400" />;
    }
  };

  const getEventBadge = (type: ActivityEvent['type']) => {
    switch (type) {
      case 'SUBMISSION':
        return 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20';
      case 'AI_SUMMARY':
        return 'bg-purple-500/10 text-purple-300 border-purple-500/20';
      case 'GITHUB_SYNC':
        return 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20';
      case 'EXTENSION_EVENT':
        return 'bg-amber-500/10 text-amber-300 border-amber-500/20';
      default:
        return 'bg-gray-500/10 text-gray-300 border-gray-500/20';
    }
  };

  return (
    <div className="glass-card rounded-2xl p-6 shadow-xl mb-8">
      <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-purple-400" />
          <h3 className="text-base font-bold text-white">Live Activity Stream</h3>
        </div>
        <span className="text-xs text-emerald-400 font-medium bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-lg flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>Real-time Extension Stream</span>
        </span>
      </div>

      <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-[2px] before:bg-white/10">
        {events.map((evt, idx) => (
          <div key={evt.id || idx} className="relative flex items-start justify-between gap-4 group">
            {/* Timeline Icon Marker */}
            <div className="absolute -left-6 top-0.5 w-5 h-5 rounded-full bg-slate-950 border border-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              {getEventIcon(evt.type)}
            </div>

            <div className="flex-1 bg-white/5 border border-white/5 group-hover:border-white/15 p-3 rounded-xl transition-all">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <span className="text-xs font-bold text-white">{evt.title}</span>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${getEventBadge(evt.type)}`}>
                  {evt.type.replace('_', ' ')}
                </span>
              </div>
              <p className="text-xs text-gray-300">{evt.detail}</p>
            </div>

            <span className="text-[11px] font-mono text-gray-400 shrink-0 flex items-center gap-1 pt-1">
              <Clock className="w-3 h-3" />
              {new Date(evt.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
