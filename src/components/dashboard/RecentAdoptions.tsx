'use client';

import React from 'react';
import { useProjectStore } from '@/store/project-store';
import { Archive, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export function RecentAdoptions() {
  const { projects } = useProjectStore();
  const vaultProjects = projects.filter(p => p.continuityRecord?.isAvailableForAdoption || p.id.includes('vault'));

  return (
    <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 sm:p-6 shadow-xl space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div>
          <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wider flex items-center gap-1.5">
            <Archive className="w-4 h-4 text-cyan-400" />
            Project Continuity Vault
          </h3>
          <p className="text-[11px] text-slate-400">High-potential heritage projects seeking student adopters</p>
        </div>

        <Link
          href="/continuity-vault"
          className="text-xs font-medium text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
        >
          <span>Open Vault</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="space-y-3">
        {vaultProjects.slice(0, 2).map((proj) => (
          <div
            key={proj.id}
            className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-cyan-500/40 transition-colors space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-200">{proj.title}</span>
              <span className="text-[10px] px-2 py-0.5 rounded font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                {proj.completionPercentage}% Complete
              </span>
            </div>

            <p className="text-[11px] text-slate-400 line-clamp-1">{proj.description}</p>

            <div className="flex items-center justify-between pt-1 border-t border-slate-800 text-[10px]">
              <span className="text-slate-500">Assets: CAD, Schematics, Dataset</span>
              <Link
                href="/continuity-vault"
                className="font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
              >
                <span>Adopt Project</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
