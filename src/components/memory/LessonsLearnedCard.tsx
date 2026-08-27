'use client';

import React from 'react';
import { Problem } from '@/types';
import { buildSolutionMemoryGraph } from '@/lib/similarity';
import { Lightbulb, AlertTriangle, ShieldCheck, Sparkles, Database } from 'lucide-react';

interface LessonsLearnedCardProps {
  problem: Problem;
}

export function LessonsLearnedCard({ problem }: LessonsLearnedCardProps) {
  const { synthesis } = buildSolutionMemoryGraph(problem);

  return (
    <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900/90 to-blue-950/40 border border-blue-500/20 p-5 sm:p-6 shadow-xl space-y-6">
      <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Lightbulb className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              Lessons for Your Team
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-mono">
                AI Synthesis
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Never reinvent the wheel or repeat historical engineering failures
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Why previous solutions failed */}
        <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-3">
          <span className="text-xs font-bold text-rose-300 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400" />
            Previous Solutions Failed Because:
          </span>
          <ul className="space-y-2 text-xs text-slate-300">
            {synthesis.keyFailureModes.map((mode, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                <span className="leading-relaxed">{mode}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* AI Recommendations */}
        <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/20 space-y-3">
          <span className="text-xs font-bold text-emerald-300 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            AI Architecture Recommendations:
          </span>
          <ul className="space-y-2 text-xs text-slate-300">
            {synthesis.aiRecommendations.map((rec, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                <span className="leading-relaxed">{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Available Reusable Assets */}
      <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-3">
        <span className="text-xs font-bold text-slate-200 flex items-center gap-2">
          <Database className="w-4 h-4 text-blue-400" />
          Inheritable Assets Ready in Continuity Vault:
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {synthesis.reusableAssetsSummary.map((asset, i) => (
            <div key={i} className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs">
              <span className="text-[10px] text-blue-400 font-mono block">{asset.type}</span>
              <p className="font-semibold text-slate-200 mt-0.5 line-clamp-1">{asset.name}</p>
              <p className="text-[10px] text-slate-500 mt-1 truncate">Src: {asset.source}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
