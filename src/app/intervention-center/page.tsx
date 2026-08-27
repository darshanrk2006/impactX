'use client';

import React from 'react';
import { useProjectStore } from '@/store/project-store';
import { InterventionMatrix } from '@/components/intervention/InterventionMatrix';
import { 
  LifeBuoy, 
  Sparkles, 
  ArrowRight, 
  TrendingUp, 
  ShieldCheck, 
  AlertTriangle,
  Archive,
  Activity
} from 'lucide-react';
import Link from 'next/link';

export default function InterventionCenterPage() {
  const { projects, activeProject, setActiveProject } = useProjectStore();
  const currentProj = activeProject || projects[0];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20 uppercase">
              Core Innovation 06
            </span>
            <span className="text-xs text-slate-500">•</span>
            <span className="text-xs text-slate-400">Prescriptive Action Dispatch</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-100 mt-1 tracking-tight">
            AI Intervention & Rescue Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Active prescriptive mitigations: applying domain hydrologists, industrial sandboxes, and Panchayat pilot approvals.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/survival-predictor"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors"
          >
            <Activity className="w-4 h-4 text-amber-400" />
            <span>Check Survival Score</span>
          </Link>

          <Link
            href="/continuity-vault"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 text-xs font-bold transition-colors"
          >
            <Archive className="w-4 h-4" />
            <span>Continuity Vault</span>
          </Link>
        </div>
      </div>

      {/* Target Project Selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <span className="text-xs text-slate-400 font-medium mr-1 shrink-0">Intervening on:</span>
        {projects.map((p) => {
          const isSelected = p.id === currentProj.id;
          return (
            <button
              key={p.id}
              onClick={() => setActiveProject(p)}
              className={`text-xs px-3.5 py-1.5 rounded-xl font-medium whitespace-nowrap transition-all flex items-center gap-1.5 ${
                isSelected
                  ? 'bg-rose-600 text-white shadow-sm shadow-rose-500/30 font-bold'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              <span>{p.title}</span>
              <span className="text-[10px] font-mono px-1.5 rounded bg-slate-950/60 text-slate-300">
                Score: {p.survivalScore.overallScore}
              </span>
            </button>
          );
        })}
      </div>

      {/* Before / After Score Elevation Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-950/40 via-slate-950 to-emerald-950/40 border border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20 shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-bold text-slate-200">
              Live Score Impact Simulator
            </span>
            <p className="text-xs text-slate-400">
              Click &quot;Apply Recommendation&quot; below to execute mitigations and boost the Survival Score in real time.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 bg-slate-900/90 px-4 py-2 rounded-xl border border-slate-800 shrink-0">
          <div className="text-center">
            <span className="text-[9px] text-slate-500 block font-mono uppercase">Current</span>
            <span className="text-base font-black text-amber-400 font-mono">
              {currentProj.survivalScore.overallScore}
            </span>
          </div>

          <ArrowRight className="w-4 h-4 text-slate-500" />

          <div className="text-center">
            <span className="text-[9px] text-slate-500 block font-mono uppercase">Target</span>
            <span className="text-base font-black text-emerald-400 font-mono">
              {currentProj.survivalScore.projectedScoreAfterInterventions}
            </span>
          </div>
        </div>
      </div>

      {/* Main Prescriptive Intervention Matrix */}
      <InterventionMatrix project={currentProj} />
    </div>
  );
}
