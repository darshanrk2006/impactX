'use client';

import React, { useState } from 'react';
import { useProjectStore } from '@/store/project-store';
import { SurvivalScoreGauge } from '@/components/survival/SurvivalScoreGauge';
import { RiskBreakdownGrid } from '@/components/survival/RiskBreakdownGrid';
import { RecoveryPlanModal } from '@/components/survival/RecoveryPlanModal';
import { 
  Activity, 
  Sparkles, 
  LifeBuoy, 
  ArrowRight, 
  ShieldCheck, 
  AlertTriangle,
  Layers,
  ChevronRight
} from 'lucide-react';
import Link from 'next/link';

export default function SurvivalPredictorPage() {
  const { projects, activeProject, setActiveProject } = useProjectStore();
  const currentProj = activeProject || projects[0];

  const [isRecoveryModalOpen, setIsRecoveryModalOpen] = useState(false);

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 uppercase">
              Core Innovation 05
            </span>
            <span className="text-xs text-slate-500">•</span>
            <span className="text-xs text-slate-400">Algorithmic Failure Prevention</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-100 mt-1 tracking-tight">
            Project Survival Predictor
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Predicts early-stage failure risk across 10 engineering, institutional, and field parameters before abandonment occurs.
          </p>
        </div>

        <button
          onClick={() => setIsRecoveryModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 hover:from-amber-500 hover:to-rose-500 text-white text-xs font-bold shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.02] shrink-0"
        >
          <Sparkles className="w-4 h-4" />
          <span>Generate Recovery Plan (68 → 84)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Project Selector Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <span className="text-xs text-slate-400 font-medium mr-1 shrink-0">Select Project:</span>
        {projects.map((p) => {
          const isSelected = p.id === currentProj.id;
          return (
            <button
              key={p.id}
              onClick={() => setActiveProject(p)}
              className={`text-xs px-3.5 py-1.5 rounded-xl font-medium whitespace-nowrap transition-all flex items-center gap-1.5 ${
                isSelected
                  ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30 font-bold'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              <span>{p.title}</span>
              <span className={`text-[10px] font-mono px-1.5 rounded ${
                p.survivalScore.overallScore < 70 ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-300'
              }`}>
                {p.survivalScore.overallScore}/100
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Visual Intelligence Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Animated Radial Gauge (4 cols) */}
        <div className="lg:col-span-4">
          <SurvivalScoreGauge 
            score={currentProj.survivalScore.overallScore} 
            status={currentProj.survivalScore.status}
            projectedScore={currentProj.survivalScore.projectedScoreAfterInterventions}
          />
        </div>

        {/* Right: 10-Factor Weighted Diagnostic Meters (8 cols) */}
        <div className="lg:col-span-8">
          <RiskBreakdownGrid breakdown={currentProj.survivalScore} />
        </div>
      </div>

      {/* Flagship Scenario Explanation Card */}
      <div className="rounded-2xl bg-gradient-to-r from-amber-950/30 via-slate-900 to-indigo-950/30 border border-amber-500/30 p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-wider">
              Diagnostic Verdict
            </span>
            <span className="text-xs text-amber-400 font-bold">• At-Risk Threshold Triggered</span>
          </div>
          <h3 className="text-base font-bold text-slate-100">
            Why is the score 68 / 100?
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            The REC Hydro team possesses 95% technical coding and hardware proficiency. However, without an industrial IP68 sensor sponsor (Industry: 30%) and a formalized Panchayat testing MOU (Pilot: 40%), the project is in danger of abandonment upon graduation.
          </p>
        </div>

        <Link
          href="/intervention-center"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-lg shadow-emerald-500/20 shrink-0 transition-all hover:scale-[1.02]"
        >
          <LifeBuoy className="w-4 h-4" />
          <span>Go to Intervention Center</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Recovery Plan Modal */}
      <RecoveryPlanModal
        project={currentProj}
        isOpen={isRecoveryModalOpen}
        onClose={() => setIsRecoveryModalOpen(false)}
      />
    </div>
  );
}
