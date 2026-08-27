'use client';

import React from 'react';
import { useUserStore } from '@/store/user-store';
import Link from 'next/link';
import { Sparkles, ArrowRight, UserCheck } from 'lucide-react';

export function RoleBanner() {
  const { currentUser } = useUserStore();

  const getRoleContext = () => {
    switch (currentUser.role) {
      case 'CITIZEN':
        return {
          title: `Active Persona: ${currentUser.name} (Citizen / Panchayat Representative)`,
          desc: 'You can submit incomplete village challenges, answer adaptive AI interview questions, and monitor community impact.',
          ctaText: 'Start AI Interview',
          ctaLink: '/problem-interview'
        };
      case 'STUDENT':
        return {
          title: `Active Persona: ${currentUser.name} (Student Engineering Lead)`,
          desc: 'Analyze project capability genome gaps, test the Survival Predictor, or adopt orphaned projects from the Continuity Vault.',
          ctaText: 'Check Survival Score (68/100)',
          ctaLink: '/survival-predictor'
        };
      case 'UNIVERSITY_COORDINATOR':
        return {
          title: `Active Persona: ${currentUser.name} (Dean of Innovation, REC)`,
          desc: 'Monitor multi-institutional student project portfolios, assign faculty mentors, and verify student impact passports.',
          ctaText: 'View Partners & Mentors',
          ctaLink: '/partners'
        };
      case 'INDUSTRY_PARTNER':
        return {
          title: `Active Persona: ${currentUser.name} (Industry R&D Sponsor)`,
          desc: 'Provide testbed sandboxes, review at-risk projects for intervention grants, and sponsor pilot hardware deployments.',
          ctaText: 'Review At-Risk Interventions',
          ctaLink: '/intervention-center'
        };
      case 'MENTOR':
        return {
          title: `Active Persona: ${currentUser.name} (Senior Hydrologist Mentor)`,
          desc: 'Guide student teams on domain technical hurdles, review telemetry logs, and sign verified Impact Passports.',
          ctaText: 'Review Impact Passports',
          ctaLink: '/impact-passports'
        };
      case 'ADMIN':
        return {
          title: `Active Persona: ${currentUser.name} (National SIH Admin)`,
          desc: 'National oversight cell: Moderate crowdsourced societal challenges, detect duplicates, and audit platform survival metrics.',
          ctaText: 'Open SIH Admin Cell',
          ctaLink: '/admin'
        };
      default:
        return {
          title: `Active Persona: ${currentUser.name}`,
          desc: 'Explore the AI Problem-to-Impact civic platform.',
          ctaText: 'Go to Dashboard',
          ctaLink: '/dashboard'
        };
    }
  };

  const context = getRoleContext();

  return (
    <div className="h-11 bg-gradient-to-r from-blue-950/70 via-slate-900/90 to-indigo-950/70 border-b border-slate-800 px-4 sm:px-6 flex items-center shrink-0">
      <div className="w-full max-w-7xl mx-auto flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-blue-500/20 text-blue-400 shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs font-semibold text-blue-200">{context.title}</span>
            <span className="hidden md:inline text-xs text-slate-400 ml-2">— {context.desc}</span>
          </div>
        </div>

        <Link
          href={context.ctaLink}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 hover:text-blue-300 bg-blue-500/10 hover:bg-blue-500/20 px-3 py-1 rounded-lg border border-blue-500/30 transition-colors shrink-0"
        >
          <span>{context.ctaText}</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
}
