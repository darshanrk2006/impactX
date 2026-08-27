'use client';

import React from 'react';
import { CapabilityGap } from '@/types';
import { AlertTriangle, AlertCircle, ShieldAlert, ArrowRight, UserPlus } from 'lucide-react';

interface CapabilityGapAlertProps {
  gaps: CapabilityGap[];
  onRecruit?: (gap: CapabilityGap) => void;
}

export function CapabilityGapAlert({ gaps, onRecruit }: CapabilityGapAlertProps) {
  if (!gaps || gaps.length === 0) {
    return (
      <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2">
        <span>✓ Team Genome perfectly matches all required problem dimensions!</span>
      </div>
    );
  }

  const getUrgencyBadge = (urgency: string) => {
    switch (urgency) {
      case 'CRITICAL':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
      case 'HIGH':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      default:
        return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
    }
  };

  return (
    <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-4 shadow-xl">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wider">
              Capability Gaps Detected ({gaps.length})
            </h3>
            <p className="text-[11px] text-slate-400">
              The project is missing key domain and field pillars required for real-world impact
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {gaps.map((gap, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-2 hover:border-slate-700 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-200">{gap.domain}</span>
                <span className={`text-[9px] px-1.5 py-0.2 rounded border font-mono font-medium ${getUrgencyBadge(gap.urgency)}`}>
                  {gap.urgency} GAP ({gap.gapPercentage}%)
                </span>
              </div>

              <span className="text-[11px] text-slate-400 font-mono">
                Req: <b className="text-indigo-400">{gap.requiredLevel}%</b> | Cur: <b className="text-rose-400">{gap.currentLevel}%</b>
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">{gap.actionRecommendation}</p>

            {gap.recommendedProfiles.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[10px] text-slate-500 font-medium">Recommended:</span>
                {gap.recommendedProfiles.map((prof, pIdx) => (
                  <span
                    key={pIdx}
                    className="text-[10px] px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-300 border border-blue-500/20"
                  >
                    + {prof}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
