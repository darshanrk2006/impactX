'use client';

import React, { useState } from 'react';
import { useUserStore } from '@/store/user-store';
import LoginPage from '@/app/login/page';
import { RuralCitizenDashboard } from '@/components/citizen/RuralCitizenDashboard';
import { KpiMetrics } from '@/components/dashboard/KpiMetrics';
import { RegionalProblemMap } from '@/components/dashboard/RegionalProblemMap';
import { PriorityChallenges } from '@/components/dashboard/PriorityChallenges';
import { RiskRadarCard } from '@/components/dashboard/RiskRadarCard';
import { IndustryOpportunities } from '@/components/dashboard/IndustryOpportunities';
import { RecentAdoptions } from '@/components/dashboard/RecentAdoptions';
import Link from 'next/link';
import { 
  Sparkles, 
  ArrowRight, 
  Dna, 
  Network, 
  UsersRound, 
  Activity, 
  LifeBuoy, 
  ArchiveRestore, 
  Stamp, 
  Layers, 
  CheckCircle2, 
  ShieldCheck, 
  Building2,
  Flame,
  Award,
  Users,
  Droplets,
  LogOut,
  Radio,
  FileCheck2
} from 'lucide-react';

export default function HomePage() {
  const { isLoggedIn, currentUser, logout, loginAsCitizen, loginAsAdmin } = useUserStore();
  const [showOverview, setShowOverview] = useState(false);

  // If not logged in, render the Login Page directly!
  if (!isLoggedIn && !showOverview) {
    return (
      <div className="space-y-4">
        <LoginPage />
        <div className="text-center pb-8">
          <button
            onClick={() => setShowOverview(true)}
            className="text-xs text-slate-500 hover:text-slate-300 transition-colors underline underline-offset-4"
          >
            Or explore SIH 2026 Innovation Pillars without login →
          </button>
        </div>
      </div>
    );
  }

  // If logged in as CITIZEN, display the dedicated Village Citizen Portal!
  if (isLoggedIn && currentUser.role === 'CITIZEN' && !showOverview) {
    return (
      <div className="space-y-6">
        {/* Citizen Quick Header */}
        <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-bold text-slate-200">
              Logged in as <b className="text-emerald-300">{currentUser.name}</b> (Kanchipuram Panchayat)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/my-issues"
              className="px-3 py-1.5 rounded-xl bg-blue-600/20 text-blue-300 border border-blue-500/30 text-xs font-semibold hover:bg-blue-600/30 transition-colors flex items-center gap-1.5"
            >
              <FileCheck2 className="w-3.5 h-3.5" />
              <span>Track 5-Stage Status</span>
            </Link>

            <button
              onClick={() => logout()}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5 text-rose-400" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* The Exact Rural Citizen Dashboard */}
        <RuralCitizenDashboard />
      </div>
    );
  }

  // If logged in as ADMIN / STUDENT / DEAN or clicked showOverview:
  return (
    <div className="space-y-8">
      {/* Top Banner when logged in */}
      {isLoggedIn && (
        <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-pulse" />
            <span className="text-xs font-bold text-slate-200">
              Logged in as <b className="text-blue-300">{currentUser.name}</b> ({currentUser.role})
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => logout()}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5 text-rose-400" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}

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

      {/* Middle Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PriorityChallenges />
        <RiskRadarCard />
      </div>

      {/* Lower Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <IndustryOpportunities />
        <RecentAdoptions />
      </div>
    </div>
  );
}
