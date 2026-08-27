'use client';

import React, { useState } from 'react';
import { AdminOverview } from '@/components/admin/AdminOverview';
import { RuralDistrictAdmin } from '@/components/admin/RuralDistrictAdmin';
import { ShieldCheck, Sparkles, Award, ExternalLink, Activity, Radio, Volume2, Layers } from 'lucide-react';
import Link from 'next/link';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'RURAL_TRIAGE' | 'NATIONAL_OVERVIEW'>('RURAL_TRIAGE');

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20 uppercase">
              Rural & National Governance Cell
            </span>
            <span className="text-xs text-slate-500">•</span>
            <span className="text-xs text-slate-400">District Panchayat & SIH 2026 Oversight</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-100 mt-1 tracking-tight">
            Administrator & Rural Governance Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Voice problem triage, LoRa gateway health, mass village SMS broadcasting, and national challenge moderation.
          </p>
        </div>

        {/* Tab Toggle for Admin */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800 shrink-0">
          <button
            onClick={() => setActiveTab('RURAL_TRIAGE')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'RURAL_TRIAGE' 
                ? 'bg-rose-600 text-white shadow-sm' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Radio className="w-3.5 h-3.5" />
            <span>Rural District Triage & SMS</span>
          </button>

          <button
            onClick={() => setActiveTab('NATIONAL_OVERVIEW')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'NATIONAL_OVERVIEW' 
                ? 'bg-blue-600 text-white shadow-sm' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>SIH National Moderation</span>
          </button>
        </div>
      </div>

      {activeTab === 'RURAL_TRIAGE' ? (
        <RuralDistrictAdmin />
      ) : (
        <AdminOverview />
      )}
    </div>
  );
}
