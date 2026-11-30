'use client';

import React from 'react';
import { Award, Shield, Zap, Star, Trophy, Flame } from 'lucide-react';

export const StudyProgress: React.FC = () => {
  return (
    <div className="glass-card rounded-2xl p-6 shadow-xl mb-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-purple-600 p-[2px]">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Trophy className="w-5 h-5 text-amber-400" />
            </div>
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Study Progression & Milestones</h3>
            <p className="text-xs text-gray-400">Gamified DSA mastery progress tracking</p>
          </div>
        </div>

        {/* Level & XP Badge */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-xs text-gray-400 font-medium">Level 12 Master</span>
            <div className="text-sm font-black text-amber-300 font-mono">2,480 / 3,000 XP</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center font-extrabold text-amber-400 text-lg shadow-lg">
            12
          </div>
        </div>
      </div>

      {/* XP Progress Bar */}
      <div className="mb-6">
        <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-white/10">
          <div className="h-full bg-gradient-to-r from-amber-500 via-purple-500 to-cyan-400 rounded-full w-[82%]" />
        </div>
        <div className="flex justify-between text-[11px] text-gray-400 mt-1 font-mono">
          <span>82% to Level 13</span>
          <span>520 XP needed for next milestone</span>
        </div>
      </div>

      {/* Achievement Badges */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white/5 border border-white/10 rounded-xl p-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
            <Flame className="w-4 h-4 text-amber-400" />
          </div>
          <div>
            <div className="text-xs font-bold text-white">14 Day Streak</div>
            <div className="text-[10px] text-gray-400">Consistent Reviewer</div>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-xl p-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
            <Award className="w-4 h-4 text-purple-400" />
          </div>
          <div>
            <div className="text-xs font-bold text-white">DP Architect</div>
            <div className="text-[10px] text-gray-400">Mastered 1D/2D DP</div>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-xl p-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
            <Shield className="w-4 h-4 text-cyan-400" />
          </div>
          <div>
            <div className="text-xs font-bold text-white">Zero Blunders</div>
            <div className="text-[10px] text-gray-400">10 Perfect Solves</div>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-xl p-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
            <Star className="w-4 h-4 text-emerald-400" />
          </div>
          <div>
            <div className="text-xs font-bold text-white">GitHub Sync Master</div>
            <div className="text-[10px] text-gray-400">Automated Repo</div>
          </div>
        </div>
      </div>
    </div>
  );
};
