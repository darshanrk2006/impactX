'use client';

import React from 'react';
import { PROBLEMS_DATA } from '@/data/problems';
import { Flame, MapPin, Users, Dna, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function PriorityChallenges() {
  const priorityList = PROBLEMS_DATA.slice(0, 3);

  return (
    <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 sm:p-6 shadow-xl space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div>
          <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wider flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-amber-400" />
            High-Urgency Societal Challenges
          </h3>
          <p className="text-[11px] text-slate-400">Validated by AI Problem DNA analysis</p>
        </div>

        <Link
          href="/challenges"
          className="text-xs font-medium text-blue-400 hover:text-blue-300 flex items-center gap-1"
        >
          <span>View All (47)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="space-y-3">
        {priorityList.map((prob) => (
          <Link
            key={prob.id}
            href={`/challenges/${prob.id}`}
            className="block p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 transition-all hover:scale-[1.01] group"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] px-2 py-0.2 rounded-full font-mono bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    {prob.domain}
                  </span>
                  <span className="text-[10px] text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-rose-400" /> {prob.location}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-200 group-hover:text-blue-400 transition-colors line-clamp-1">
                  {prob.title}
                </h4>
                <p className="text-[11px] text-slate-400 line-clamp-1">{prob.rawDescription}</p>
              </div>

              <div className="text-right shrink-0">
                <span className="text-[10px] text-purple-400 font-mono font-bold block">
                  {prob.completenessScore}% DNA
                </span>
                <span className="text-[10px] text-slate-500 font-mono">
                  {prob.affectedCount.toLocaleString('en-IN')} affected
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
