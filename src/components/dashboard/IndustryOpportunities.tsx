'use client';

import React from 'react';
import { INDUSTRY_PARTNERS } from '@/data/partners';
import { Building2, Sparkles, ArrowRight, Award } from 'lucide-react';
import Link from 'next/link';

export function IndustryOpportunities() {
  return (
    <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 sm:p-6 shadow-xl space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div>
          <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wider flex items-center gap-1.5">
            <Building2 className="w-4 h-4 text-indigo-400" />
            Industry Pilot Sandboxes & Grants
          </h3>
          <p className="text-[11px] text-slate-400">Direct technical and hardware validation facilities</p>
        </div>

        <Link
          href="/partners"
          className="text-xs font-medium text-blue-400 hover:text-blue-300 flex items-center gap-1"
        >
          <span>All Partners</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="space-y-3">
        {INDUSTRY_PARTNERS.slice(0, 2).map((partner) => (
          <div
            key={partner.id}
            className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 transition-colors space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-200">{partner.name}</span>
              <span className="text-[10px] px-2 py-0.2 rounded font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                ₹{(partner.grantBudgetINR / 100000).toFixed(1)}L Grant Pool
              </span>
            </div>

            <p className="text-[11px] text-slate-400">{partner.sector}</p>

            <div className="p-2 rounded-lg bg-blue-950/20 border border-blue-500/20 text-[10px] text-blue-300">
              <span className="font-semibold">AI Match Rationale: </span>
              {partner.aiMatchRationale}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
