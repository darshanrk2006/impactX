'use client';

import React, { useState } from 'react';
import { Project, Intervention } from '@/types';
import { useProjectStore } from '@/store/project-store';
import { useUserStore } from '@/store/user-store';
import { 
  LifeBuoy, 
  Check, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight, 
  AlertTriangle,
  Building2,
  UserCheck,
  MapPin,
  TrendingUp
} from 'lucide-react';

interface InterventionMatrixProps {
  project: Project;
}

export function InterventionMatrix({ project }: InterventionMatrixProps) {
  const { applyIntervention } = useProjectStore();
  const { addNotification } = useUserStore();
  const [justAppliedId, setJustAppliedId] = useState<string | null>(null);

  const handleApply = (intervention: Intervention) => {
    const result = applyIntervention(project.id, intervention.id);
    setJustAppliedId(intervention.id);

    addNotification({
      title: `Intervention Applied (+${intervention.expectedScoreImprovement} pts)`,
      message: `Successfully applied: ${intervention.title}. Project Survival Score upgraded from ${result.oldScore} → ${result.newScore}!`,
      type: 'SUCCESS',
      link: '/survival-predictor'
    });

    setTimeout(() => {
      setJustAppliedId(null);
    }, 2000);
  };

  const handleApplyAll = () => {
    const result = applyIntervention(project.id, 'all');
    addNotification({
      title: 'All Interventions Applied (+16 pts)',
      message: `Project ${project.title} survival score elevated to ${result.newScore}/100!`,
      type: 'SUCCESS',
      link: '/survival-predictor'
    });
  };

  const allApplied = project.interventions.every(i => i.isApplied);

  return (
    <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 sm:p-6 shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
            <LifeBuoy className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              Prescriptive Intervention Matrix
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-mono">
                Real-time Rescue
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Risk → Root Cause → Action → Projected Score Delta
            </p>
          </div>
        </div>

        <button
          onClick={handleApplyAll}
          disabled={allApplied}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-50 text-white text-xs font-bold shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02] shrink-0"
        >
          <ShieldCheck className="w-4 h-4" />
          <span>{allApplied ? 'All Interventions Active' : 'Apply All Interventions (+16 pts)'}</span>
        </button>
      </div>

      {/* Intervention Cards Grid */}
      <div className="space-y-4">
        {project.interventions.map((int) => {
          const isApplied = int.isApplied;
          const isJustApplied = justAppliedId === int.id;

          return (
            <div
              key={int.id}
              className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                isApplied
                  ? 'bg-emerald-950/15 border-emerald-500/30'
                  : 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-2 flex-1">
                  {/* Risk & Score tag */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] px-2 py-0.5 rounded-md font-mono font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20 flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" />
                      RISK: {int.riskName}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-md font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      +{int.expectedScoreImprovement} Points Delta
                    </span>
                  </div>

                  {/* Title & description */}
                  <div>
                    <h4 className="text-xs font-bold text-slate-100">{int.title}</h4>
                    <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{int.description}</p>
                  </div>

                  {/* Root cause and action metadata */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1">
                    <div className="p-2 rounded-lg bg-slate-900/90 border border-slate-800">
                      <span className="text-slate-500 font-medium block text-[10px]">Identified Cause:</span>
                      <span className="text-slate-300">{int.rootCause}</span>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-900/90 border border-slate-800">
                      <span className="text-blue-400 font-medium block text-[10px]">Recommended Mitigation:</span>
                      <span className="text-slate-200 font-semibold">{int.recommendedAction}</span>
                    </div>
                  </div>
                </div>

                {/* Apply button */}
                <div className="shrink-0 flex items-center">
                  <button
                    onClick={() => handleApply(int)}
                    disabled={isApplied}
                    className={`w-full md:w-auto px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                      isApplied
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 cursor-default'
                        : 'bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-500/20 hover:scale-[1.02]'
                    }`}
                  >
                    {isApplied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span>Applied & Active</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>Apply Recommendation</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
