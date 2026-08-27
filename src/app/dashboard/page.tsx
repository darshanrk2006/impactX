'use client';

import React, { useState } from 'react';
import { useUserStore } from '@/store/user-store';
import { KpiMetrics } from '@/components/dashboard/KpiMetrics';
import { RegionalProblemMap } from '@/components/dashboard/RegionalProblemMap';
import { PriorityChallenges } from '@/components/dashboard/PriorityChallenges';
import { RiskRadarCard } from '@/components/dashboard/RiskRadarCard';
import { IndustryOpportunities } from '@/components/dashboard/IndustryOpportunities';
import { RecentAdoptions } from '@/components/dashboard/RecentAdoptions';
import { RuralCitizenDashboard } from '@/components/citizen/RuralCitizenDashboard';
import { Sparkles, ArrowRight, Layers, Flame, ShieldAlert, Activity, Users, Radio } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const { currentUser } = useUserStore();
  const [viewMode, setViewMode] = useState<'AUTO' | 'CITIZEN' | 'COMMAND'>('AUTO');

  const showCitizenPortal = viewMode === 'CITIZEN' || (viewMode === 'AUTO' && currentUser.role === 'CITIZEN');

  return (
    <div className="space-y-6">
      {/* Top View Mode Switcher for Evaluators & Users */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-2xl bg-slate-900 border border-slate-800">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-200">Dashboard View Mode:</span>
          <span className="text-xs text-slate-400">
            {showCitizenPortal ? 'Accessible Rural Village Portal (Voice & Tamil UI)' : 'National Civic Command Center (Full Telemetry)'}
          </span>
        </div>

        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-950 border border-slate-800">
          <button
            onClick={() => setViewMode('CITIZEN')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              showCitizenPortal 
                ? 'bg-emerald-600 text-white shadow-sm' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Rural Village Portal</span>
          </button>

          <button
            onClick={() => setViewMode('COMMAND')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              !showCitizenPortal 
                ? 'bg-blue-600 text-white shadow-sm' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>National Command Center</span>
          </button>
        </div>
      </div>

      {showCitizenPortal ? (
        <RuralCitizenDashboard />
      ) : (
        <div className="space-y-8">
          {/* Top Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20 uppercase">
                  SIH 2026 Problem ID: 26043
                </span>
                <span className="text-xs text-slate-500">•</span>
                <span className="text-xs text-slate-400">Civic Intelligence Hub</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-100 mt-1 tracking-tight">
                National Problem-to-Impact Command Center
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                Crowdsourcing societal challenges, matching multidisciplinary talent, predicting project survival, and certifying impact.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/problem-interview"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-all hover:scale-[1.02]"
              >
                <Sparkles className="w-4 h-4" />
                <span>AI Problem Interview</span>
              </Link>
            </div>
          </div>

          {/* KPI Metrics */}
          <KpiMetrics />

          {/* Regional Map */}
          <RegionalProblemMap />

          {/* Middle Grid: Priority Challenges & Survival Radar */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <PriorityChallenges />
            <RiskRadarCard />
          </div>

          {/* Lower Grid: Industry Sandboxes & Continuity Adoptions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <IndustryOpportunities />
            <RecentAdoptions />
          </div>
        </div>
      )}
    </div>
  );
}
