'use client';

import React from 'react';
import { useProjectStore } from '@/store/project-store';
import { AlertTriangle, ShieldCheck, Activity, ArrowRight, LifeBuoy } from 'lucide-react';
import Link from 'next/link';

export function RiskRadarCard() {
  const { projects } = useProjectStore();
  const atRiskProjects = projects.filter(p => p.survivalScore.status === 'AT_RISK' || p.status === 'AT_RISK');

  return (
    <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 sm:p-6 shadow-xl space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div>
          <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wider flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            Project Survival Risk Radar
          </h3>
          <p className="text-[11px] text-slate-400">Live health monitoring & intervention dispatch</p>
        </div>

        <Link
          href="/intervention-center"
          className="text-xs font-medium text-amber-400 hover:text-amber-300 flex items-center gap-1"
        >
          <span>Intervention Center</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="space-y-3">
        {atRiskProjects.map((proj) => (
          <div
            key={proj.id}
            className="p-3.5 rounded-xl bg-amber-950/15 border border-amber-500/30 space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-200">{proj.title}</span>
              <span className="text-[10px] px-2 py-0.5 rounded font-mono font-bold bg-amber-500/20 text-amber-400 border border-amber-500/40">
                Score: {proj.survivalScore.overallScore} / 100
              </span>
            </div>

            <p className="text-[11px] text-slate-400 line-clamp-2">
              {proj.survivalScore.aiExplanation}
            </p>

            <div className="flex items-center justify-between pt-1 border-t border-slate-800/80">
              <span className="text-[10px] text-slate-500">Team: {proj.teamName}</span>
              <Link
                href="/intervention-center"
                className="text-[11px] font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1"
              >
                <LifeBuoy className="w-3 h-3" />
                <span>Apply Recovery Plan (+16 pts)</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
