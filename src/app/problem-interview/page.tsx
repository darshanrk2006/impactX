'use client';

import React from 'react';
import { InterviewChat } from '@/components/problem/InterviewChat';
import { LiveDnaCard } from '@/components/problem/LiveDnaCard';
import { useProblemStore } from '@/store/problem-store';
import { Sparkles, MessageSquareCode, Dna, Info } from 'lucide-react';

export default function ProblemInterviewPage() {
  const { liveEntities } = useProblemStore();

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 uppercase">
              Core Innovation 01
            </span>
            <span className="text-xs text-slate-500">•</span>
            <span className="text-xs text-slate-400">Natural Language to Engineering DNA</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-100 mt-1 tracking-tight">
            AI Adaptive Problem Interview
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Citizens enter problems in plain words; AI asks dynamic follow-ups to extract engineering parameters in real time.
          </p>
        </div>

        {/* Demo Hint */}
        <div className="p-2.5 rounded-xl bg-blue-950/30 border border-blue-500/20 text-xs text-blue-200 flex items-center gap-2 max-w-sm">
          <Info className="w-4 h-4 text-blue-400 shrink-0" />
          <span className="text-[11px]">
            Try typing your own village problem or click the quick response chips to watch the DNA card adapt live!
          </span>
        </div>
      </div>

      {/* Split Screen 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[620px]">
        {/* LEFT COLUMN: Conversational Interview (7 cols) */}
        <div className="lg:col-span-7 h-[620px]">
          <InterviewChat />
        </div>

        {/* RIGHT COLUMN: Live Problem DNA Card (5 cols) */}
        <div className="lg:col-span-5 h-[620px]">
          <LiveDnaCard entities={liveEntities} />
        </div>
      </div>
    </div>
  );
}
