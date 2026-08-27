'use client';

import React from 'react';
import { 
  Flame, 
  FolderKanban, 
  AlertTriangle, 
  ShieldCheck, 
  Users, 
  TrendingUp, 
  Sparkles,
  Award
} from 'lucide-react';
import Link from 'next/link';

export function KpiMetrics() {
  const metrics = [
    {
      label: 'Crowdsourced Challenges',
      value: '47',
      subtext: '+12 this month',
      icon: Flame,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10 border-blue-500/20',
      href: '/challenges'
    },
    {
      label: 'Active Projects in Dev',
      value: '23',
      subtext: '4 Universities partnered',
      icon: FolderKanban,
      color: 'text-indigo-400',
      bgColor: 'bg-indigo-500/10 border-indigo-500/20',
      href: '/projects'
    },
    {
      label: 'Projects At Risk',
      value: '6',
      subtext: 'Interventions pending',
      icon: AlertTriangle,
      color: 'text-amber-400',
      bgColor: 'bg-amber-500/10 border-amber-500/20',
      href: '/intervention-center',
      highlight: true
    },
    {
      label: 'Projects Rescued',
      value: '11',
      subtext: 'Continuity & Mentorship',
      icon: ShieldCheck,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10 border-emerald-500/20',
      href: '/survival-predictor'
    },
    {
      label: 'Verified Citizens Impacted',
      value: '12,480+',
      subtext: 'Backed by Impact Passports',
      icon: Users,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10 border-purple-500/20',
      href: '/impact-passports'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
      {metrics.map((m, idx) => {
        const Icon = m.icon;

        return (
          <Link
            key={idx}
            href={m.href}
            className={`p-4 rounded-2xl bg-slate-900/90 border transition-all hover:scale-[1.02] shadow-lg group ${
              m.highlight ? 'border-amber-500/40 hover:border-amber-500' : 'border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-slate-400 group-hover:text-slate-300 transition-colors">
                {m.label}
              </span>
              <div className={`p-2 rounded-xl border ${m.bgColor}`}>
                <Icon className={`w-4 h-4 ${m.color}`} />
              </div>
            </div>

            <div className="mt-3">
              <span className="text-2xl font-black text-slate-100 font-mono tracking-tight group-hover:text-blue-400 transition-colors">
                {m.value}
              </span>
              <p className="text-[10px] text-slate-500 mt-0.5">{m.subtext}</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
