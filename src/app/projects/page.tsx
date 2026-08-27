'use client';

import React from 'react';
import { useProjectStore } from '@/store/project-store';
import { 
  FolderKanban, 
  MapPin, 
  Users, 
  Activity, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle,
  Archive,
  Award
} from 'lucide-react';
import Link from 'next/link';

export default function ProjectsPage() {
  const { projects } = useProjectStore();

  const getStatusPill = (status: string) => {
    switch (status) {
      case 'AT_RISK':
        return (
          <span className="text-[10px] px-2 py-0.5 rounded font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30 flex items-center gap-1">
            <AlertTriangle className="w-3 h-3" /> AT RISK (SCORE 68)
          </span>
        );
      case 'VERIFIED_IMPACT':
        return (
          <span className="text-[10px] px-2 py-0.5 rounded font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
            <Award className="w-3 h-3" /> VERIFIED IMPACT
          </span>
        );
      case 'ABANDONED':
      case 'PAUSED':
        return (
          <span className="text-[10px] px-2 py-0.5 rounded font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 flex items-center gap-1">
            <Archive className="w-3 h-3" /> CONTINUITY VAULT
          </span>
        );
      default:
        return (
          <span className="text-[10px] px-2 py-0.5 rounded font-mono font-bold bg-blue-500/10 text-blue-400 border border-blue-500/30 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> ACTIVE DEVELOPMENT
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20 uppercase">
              Portfolio Management
            </span>
            <span className="text-xs text-slate-500">•</span>
            <span className="text-xs text-slate-400">Engineering Workspaces</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-100 mt-1 tracking-tight">
            Active Engineering Projects
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Real-time project execution telemetry, risk mitigation, and milestone tracking.
          </p>
        </div>

        <Link
          href="/survival-predictor"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-bold transition-colors shrink-0"
        >
          <Activity className="w-4 h-4" />
          <span>Survival Predictor (68/100)</span>
        </Link>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((proj) => (
          <div
            key={proj.id}
            className="rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-xl flex flex-col justify-between space-y-4 hover:border-slate-700 transition-all hover:scale-[1.01] group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] px-2 py-0.5 rounded-full font-mono bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  {proj.domain}
                </span>
                {getStatusPill(proj.status)}
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-100 group-hover:text-blue-400 transition-colors">
                  {proj.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                  {proj.description}
                </p>
              </div>

              {/* Location & Team */}
              <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800 text-[11px] text-slate-400 flex items-center gap-1.5 truncate">
                  <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                  <span className="truncate">{proj.location}</span>
                </div>
                <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800 text-[11px] text-slate-400 flex items-center gap-1.5 truncate">
                  <Users className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span className="truncate">{proj.teamName}</span>
                </div>
              </div>

              {/* Progress & Survival score meters */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1">
                  <div className="flex justify-between text-[10px]">
                    <span className="text-slate-400">Completion</span>
                    <span className="font-mono font-bold text-blue-400">{proj.completionPercentage}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: `${proj.completionPercentage}%` }} />
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1">
                  <div className="flex justify-between text-[10px]">
                    <span className="text-slate-400">Survival Health</span>
                    <span className={`font-mono font-bold ${
                      proj.survivalScore.overallScore < 70 ? 'text-amber-400' : 'text-emerald-400'
                    }`}>
                      {proj.survivalScore.overallScore} / 100
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${
                        proj.survivalScore.overallScore < 70 ? 'bg-amber-400' : 'bg-emerald-400'
                      }`} 
                      style={{ width: `${proj.survivalScore.overallScore}%` }} 
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
              <span className="text-[11px] text-slate-500">
                {proj.milestones.length} Milestones Tracked
              </span>

              <Link
                href={`/projects/${proj.id}`}
                className="inline-flex items-center gap-1 text-xs font-bold text-blue-400 hover:text-blue-300 group-hover:translate-x-0.5 transition-transform"
              >
                <span>Open Project Workspace</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
