'use client';

import React from 'react';
import { Project } from '@/types';
import { generateRecoveryPlan } from '@/lib/intervention';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  TrendingUp, 
  ShieldCheck,
  Building2,
  UserCheck,
  MapPin,
  X
} from 'lucide-react';
import Link from 'next/link';

interface RecoveryPlanModalProps {
  project: Project;
  isOpen: boolean;
  onClose: () => void;
  onApplyInterventions?: () => void;
}

export function RecoveryPlanModal({ project, isOpen, onClose, onApplyInterventions }: RecoveryPlanModalProps) {
  if (!isOpen) return null;

  const plan = generateRecoveryPlan(project);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-150">
      <div className="relative w-full max-w-2xl rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl p-6 space-y-6 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-100">
                AI Project Recovery Plan: {project.title}
              </h3>
              <p className="text-xs text-slate-400">
                Prescriptive actions to elevate Survival Score from {plan.currentScore} → {plan.projectedScore}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Score comparison banner */}
        <div className="p-4 rounded-xl bg-gradient-to-r from-amber-950/30 via-slate-950 to-emerald-950/30 border border-slate-700 flex items-center justify-between">
          <div className="text-center">
            <span className="text-[10px] text-slate-400 block uppercase font-mono">Current Score</span>
            <span className="text-2xl font-black text-amber-400 font-mono">{plan.currentScore}</span>
            <span className="text-[10px] text-amber-400 block font-semibold">AT RISK</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-xs bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+16 Points Recovery</span>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-500 mt-1" />
          </div>

          <div className="text-center">
            <span className="text-[10px] text-slate-400 block uppercase font-mono">Target Score</span>
            <span className="text-2xl font-black text-emerald-400 font-mono">{plan.projectedScore}</span>
            <span className="text-[10px] text-emerald-400 block font-semibold">STABLE & RESILIENT</span>
          </div>
        </div>

        {/* Recommended Actions */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
            Prescriptive Interventions:
          </h4>
          
          <div className="space-y-2.5">
            {plan.recommendedInterventions.map((int, i) => (
              <div key={i} className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-200">{int.title}</span>
                  <span className="text-[10px] text-emerald-400 font-mono font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    +{int.expectedScoreImprovement} Pts
                  </span>
                </div>
                <p className="text-xs text-slate-400">{int.description}</p>
                <p className="text-[11px] text-blue-400 pt-0.5 font-medium">
                  → Action: {int.recommendedAction}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Execution Roadmap */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
            6-Week Execution Roadmap:
          </h4>
          <div className="space-y-2">
            {plan.executionRoadmap.map((road, i) => (
              <div key={i} className="flex items-start gap-3 p-2.5 rounded-lg bg-slate-950/50 text-xs border border-slate-800/60">
                <span className="text-[10px] font-mono font-bold text-purple-400 shrink-0 w-28">
                  {road.phase}
                </span>
                <div className="flex-1">
                  <p className="text-slate-200">{road.action}</p>
                  <div className="flex items-center justify-between mt-1 text-[10px] text-slate-400">
                    <span>Owner: {road.owner}</span>
                    <span className="text-emerald-400">{road.expectedImpact}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
          >
            Close
          </button>

          <Link
            href="/intervention-center"
            onClick={() => {
              if (onApplyInterventions) onApplyInterventions();
              onClose();
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02]"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Apply Interventions in Center</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
