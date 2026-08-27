'use client';

import React from 'react';
import { VerificationTierBreakdown } from '@/types';
import { CheckCircle2, Clock, AlertCircle, ShieldCheck, FileCheck2 } from 'lucide-react';

interface EvidenceVerificationQueueProps {
  breakdown: VerificationTierBreakdown;
  onSubmitEvidence?: () => void;
}

export function EvidenceVerificationQueue({ breakdown, onSubmitEvidence }: EvidenceVerificationQueueProps) {
  const tiers = [
    {
      tier: 'Tier 1: Baseline Survey Evidence',
      status: breakdown.baselineEvidence,
      desc: 'Pre-intervention household census and water collection log audit.',
      points: '+25% Confidence'
    },
    {
      tier: 'Tier 2: Pilot Sensor & IoT Telemetry Data',
      status: breakdown.pilotData,
      desc: 'Continuous LoRa hydrostatic tank pressure readings and water flow logs.',
      points: '+30% Confidence'
    },
    {
      tier: 'Tier 3: Community & Panchayat Ground Truth',
      status: breakdown.communityValidation,
      desc: 'Signed resolution from Gram Panchayat and video testimonials from villagers.',
      points: '+20% Confidence'
    },
    {
      tier: 'Tier 4: Independent Academic / Industry Audit',
      status: breakdown.independentEvidence,
      desc: 'Third-party water quality lab test and AquaTech technical audit report.',
      points: '+15% Confidence'
    }
  ];

  const getStatusPill = (status: string) => {
    switch (status) {
      case 'VERIFIED':
        return (
          <span className="text-[10px] px-2 py-0.5 rounded-full font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> VERIFIED
          </span>
        );
      case 'PARTIAL':
        return (
          <span className="text-[10px] px-2 py-0.5 rounded-full font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30 flex items-center gap-1">
            <Clock className="w-3 h-3" /> PARTIAL
          </span>
        );
      default:
        return (
          <span className="text-[10px] px-2 py-0.5 rounded-full font-mono font-bold bg-slate-800 text-slate-400 border border-slate-700 flex items-center gap-1">
            <Clock className="w-3 h-3" /> PENDING EVIDENCE
          </span>
        );
    }
  };

  return (
    <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 sm:p-6 shadow-xl space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div>
          <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wider flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            4-Tier Evidence Verification Protocol
          </h3>
          <p className="text-[11px] text-slate-400">
            Cryptographic proof pipeline replacing unverified self-reported claims
          </p>
        </div>

        {onSubmitEvidence && (
          <button
            onClick={onSubmitEvidence}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-500/20 transition-all shrink-0"
          >
            <FileCheck2 className="w-3.5 h-3.5" />
            <span>Submit Evidence Documents</span>
          </button>
        )}
      </div>

      <div className="space-y-3">
        {tiers.map((t, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-200">{t.tier}</span>
                <span className="text-[10px] font-mono text-purple-400 bg-purple-500/10 px-1.5 py-0.2 rounded border border-purple-500/20">
                  {t.points}
                </span>
              </div>
              <p className="text-[11px] text-slate-400">{t.desc}</p>
            </div>

            <div className="shrink-0">
              {getStatusPill(t.status)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
