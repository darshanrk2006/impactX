'use client';

import React from 'react';
import { ProjectContinuity } from '@/types';
import { CheckCircle2, Clock, FileCode, Archive, Sparkles } from 'lucide-react';

interface InheritanceBreakdownProps {
  continuity: ProjectContinuity;
}

export function InheritanceBreakdown({ continuity }: InheritanceBreakdownProps) {
  return (
    <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 sm:p-6 shadow-xl space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-wider text-amber-400 font-mono">
            Heritage Audit
          </span>
          <h3 className="text-sm font-bold text-slate-100 mt-0.5">
            What You Are Inheriting
          </h3>
        </div>

        <div className="text-right">
          <span className="text-[10px] text-slate-400 font-mono block">Team Compatibility</span>
          <span className="text-sm font-bold text-emerald-400 font-mono">
            {continuity.adoptionCompatibility}% Match
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Completed Assets */}
        <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-3">
          <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            Completed Heritage Work ({continuity.completionPercentage}% Done):
          </span>
          <ul className="space-y-2 text-xs text-slate-300">
            {continuity.inheritedCompleted.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 bg-slate-900/60 p-2 rounded-lg border border-slate-800/60">
                <span className="text-emerald-400 font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Remaining Milestones */}
        <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-3">
          <span className="text-xs font-bold text-blue-400 flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-blue-400" />
            Remaining Work to Pilot Impact:
          </span>
          <ul className="space-y-2 text-xs text-slate-300">
            {continuity.inheritedRemaining.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 bg-slate-900/60 p-2 rounded-lg border border-slate-800/60">
                <span className="text-blue-400 font-bold">→</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Why stopped banner */}
      <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/20 text-xs text-slate-300 flex items-start gap-2.5">
        <Archive className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-amber-300">Why Project Stopped: </span>
          <span>{continuity.stoppedReason}</span>
          <p className="text-[11px] text-slate-400 mt-1">Origin: {continuity.previousTeamSummary}</p>
        </div>
      </div>
    </div>
  );
}
