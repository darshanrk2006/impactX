'use client';

import React from 'react';
import { SolutionMemoryGraph } from '@/components/memory/SolutionMemoryGraph';
import { LessonsLearnedCard } from '@/components/memory/LessonsLearnedCard';
import { useProblemStore } from '@/store/problem-store';
import { Network, Sparkles, ArrowRight, Lightbulb, UsersRound } from 'lucide-react';
import Link from 'next/link';

export default function SolutionMemoryPage() {
  const { selectedProblem, problems } = useProblemStore();
  const currentProb = selectedProblem || problems[0];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 uppercase">
              Core Innovation 03
            </span>
            <span className="text-xs text-slate-500">•</span>
            <span className="text-xs text-slate-400">Institutional Memory & Failure Autopsy</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-100 mt-1 tracking-tight">
            Solution Memory Graph
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Cross-references historical prototypes, extracts lessons from failed attempts, and unlocks reusable assets.
          </p>
        </div>

        <Link
          href="/team-genome"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-all hover:scale-[1.02] shrink-0"
        >
          <UsersRound className="w-4 h-4" />
          <span>Match Team Genome</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Interactive Memory Graph */}
      <SolutionMemoryGraph problem={currentProb} />

      {/* AI Lessons for Your Team */}
      <LessonsLearnedCard problem={currentProb} />
    </div>
  );
}
