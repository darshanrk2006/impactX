'use client';

import React from 'react';
import { Activity, AlertTriangle, ShieldCheck, AlertOctagon } from 'lucide-react';

interface SurvivalScoreGaugeProps {
  score: number;
  status: 'CRITICAL' | 'AT_RISK' | 'STABLE' | 'RESILIENT';
  projectedScore?: number;
}

export function SurvivalScoreGauge({ score, status, projectedScore }: SurvivalScoreGaugeProps) {
  const getStatusMeta = () => {
    switch (status) {
      case 'CRITICAL':
        return {
          label: 'CRITICAL RISK',
          color: 'text-rose-400',
          bgColor: 'bg-rose-500/10 border-rose-500/30',
          strokeColor: '#f43f5e',
          icon: AlertOctagon
        };
      case 'AT_RISK':
        return {
          label: 'AT RISK (INTERVENTION NEEDED)',
          color: 'text-amber-400',
          bgColor: 'bg-amber-500/10 border-amber-500/30',
          strokeColor: '#fbbf24',
          icon: AlertTriangle
        };
      case 'STABLE':
        return {
          label: 'HEALTHY & STABLE',
          color: 'text-blue-400',
          bgColor: 'bg-blue-500/10 border-blue-500/30',
          strokeColor: '#60a5fa',
          icon: Activity
        };
      case 'RESILIENT':
        return {
          label: 'HIGH IMPACT RESILIENT',
          color: 'text-emerald-400',
          bgColor: 'bg-emerald-500/10 border-emerald-500/30',
          strokeColor: '#34d399',
          icon: ShieldCheck
        };
    }
  };

  const meta = getStatusMeta();
  const Icon = meta.icon;

  // SVG Circle calculation
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl relative overflow-hidden">
      <div className="relative w-44 h-44 flex items-center justify-center">
        {/* Background Track */}
        <svg className="w-full h-full -rotate-90">
          <circle
            cx="88"
            cy="88"
            r={radius}
            stroke="#1e293b"
            strokeWidth="12"
            fill="transparent"
          />
          {/* Active Score Arc */}
          <circle
            cx="88"
            cy="88"
            r={radius}
            stroke={meta.strokeColor}
            strokeWidth="12"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-1000 ease-out"
          />
        </svg>

        {/* Center Score readout */}
        <div className="absolute flex flex-col items-center justify-center text-center">
          <span className="text-3xl font-black text-slate-100 font-mono tracking-tight">
            {score}
          </span>
          <span className="text-[10px] text-slate-400 font-mono">/ 100</span>
          <span className="text-[9px] uppercase tracking-wider text-slate-500 font-bold mt-1">
            Survival Score
          </span>
        </div>
      </div>

      {/* Status Badge */}
      <div className={`mt-4 px-3 py-1 rounded-full border text-xs font-bold font-mono flex items-center gap-1.5 ${meta.bgColor} ${meta.color}`}>
        <Icon className="w-3.5 h-3.5" />
        <span>{meta.label}</span>
      </div>

      {projectedScore && projectedScore > score && (
        <div className="mt-3 text-center">
          <p className="text-[11px] text-slate-400">
            Projected with AI Interventions:{' '}
            <span className="text-emerald-400 font-bold font-mono">{projectedScore} / 100 (+{projectedScore - score} pts)</span>
          </p>
        </div>
      )}
    </div>
  );
}
