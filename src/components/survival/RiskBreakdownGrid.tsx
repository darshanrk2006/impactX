'use client';

import React from 'react';
import { SurvivalScoreBreakdown } from '@/types';
import { 
  Users, 
  UserCheck, 
  Building2, 
  MapPin, 
  Clock, 
  Cpu, 
  HeartHandshake, 
  Coins 
} from 'lucide-react';

interface RiskBreakdownGridProps {
  breakdown: SurvivalScoreBreakdown;
}

export function RiskBreakdownGrid({ breakdown }: RiskBreakdownGridProps) {
  const factors = [
    { label: 'Team Capability', value: breakdown.teamCapability, weight: '15%', icon: Users },
    { label: 'Mentor Support', value: breakdown.mentorSupport, weight: '15%', icon: UserCheck },
    { label: 'Industry Support', value: breakdown.industrySupport, weight: '15%', icon: Building2, isLow: breakdown.industrySupport < 50 },
    { label: 'Pilot Readiness', value: breakdown.pilotReadiness, weight: '15%', icon: MapPin, isLow: breakdown.pilotReadiness < 50 },
    { label: 'Timeline & Velocity', value: breakdown.timeline, weight: '10%', icon: Clock },
    { label: 'Technical Feasibility', value: breakdown.technicalFeasibility, weight: '10%', icon: Cpu },
    { label: 'Community Validation', value: breakdown.communityValidation, weight: '10%', icon: HeartHandshake, isLow: breakdown.communityValidation < 60 },
    { label: 'Funding Readiness', value: breakdown.fundingReadiness, weight: '10%', icon: Coins, isLow: breakdown.fundingReadiness < 50 }
  ];

  return (
    <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 sm:p-6 shadow-xl space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div>
          <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wider">
            10-Factor Project Risk Breakdown
          </h3>
          <p className="text-[11px] text-slate-400">
            Algorithmic evaluation of engineering, institutional, and grassroots parameters
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {factors.map((factor, idx) => {
          const Icon = factor.icon;
          const isCritical = factor.value < 40;
          const isWarning = factor.value >= 40 && factor.value < 70;

          return (
            <div
              key={idx}
              className={`p-3 rounded-xl border space-y-1.5 transition-colors ${
                isCritical 
                  ? 'bg-rose-950/20 border-rose-500/30' 
                  : isWarning 
                    ? 'bg-amber-950/15 border-amber-500/25' 
                    : 'bg-slate-950/60 border-slate-800/80'
              }`}
            >
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 font-medium text-slate-200">
                  <Icon className={`w-3.5 h-3.5 ${
                    isCritical ? 'text-rose-400' : isWarning ? 'text-amber-400' : 'text-blue-400'
                  }`} />
                  {factor.label}
                </span>

                <div className="flex items-center gap-1.5 font-mono text-xs">
                  <span className="text-[10px] text-slate-500 font-sans">({factor.weight})</span>
                  <span className={`font-bold ${
                    isCritical ? 'text-rose-400' : isWarning ? 'text-amber-400' : 'text-emerald-400'
                  }`}>
                    {factor.value}%
                  </span>
                </div>
              </div>

              {/* Progress meter */}
              <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    isCritical 
                      ? 'bg-rose-500' 
                      : isWarning 
                        ? 'bg-amber-400' 
                        : 'bg-emerald-400'
                  }`}
                  style={{ width: `${factor.value}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* AI Root Cause Explanation Box */}
      <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/20 text-xs text-amber-200/90 leading-relaxed">
        <span className="font-bold text-amber-300 block mb-1">🤖 AI Diagnostic Synthesis:</span>
        {breakdown.aiExplanation}
      </div>
    </div>
  );
}
