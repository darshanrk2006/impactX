'use client';

import React, { useState } from 'react';
import { PROBLEMS_DATA } from '@/data/problems';
import { PROJECTS_DATA } from '@/data/projects';
import { 
  ShieldCheck, 
  AlertTriangle, 
  Copy, 
  CheckCircle2, 
  XCircle, 
  Filter, 
  Sparkles,
  Flame,
  Activity,
  Layers
} from 'lucide-react';
import { useUserStore } from '@/store/user-store';

export function AdminOverview() {
  const { addNotification } = useUserStore();
  const [approvedIds, setApprovedIds] = useState<string[]>([]);
  const [clusteredIds, setClusteredIds] = useState<string[]>([]);

  const handleApprove = (id: string, title: string) => {
    setApprovedIds([...approvedIds, id]);
    addNotification({
      title: 'Problem Verified & Published',
      message: `Challenge "${title}" has been verified by the National SIH Monitoring Cell.`,
      type: 'SUCCESS',
      link: '/challenges'
    });
  };

  const handleCluster = (id: string) => {
    setClusteredIds([...clusteredIds, id]);
    addNotification({
      title: 'Duplicate Clustered in Solution Memory',
      message: `Problem merged with existing cluster in Kanchipuram district to prevent duplicate effort.`,
      type: 'INFO',
      link: '/solution-memory'
    });
  };

  return (
    <div className="space-y-6">
      {/* Top Admin Telemetry Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-400 font-mono uppercase">Total Challenges Queue</span>
          <p className="text-2xl font-black text-slate-100 font-mono">47</p>
          <span className="text-[10px] text-blue-400">12 Pending Review</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-400 font-mono uppercase">Duplicate Match Rate</span>
          <p className="text-2xl font-black text-purple-400 font-mono">34.2%</p>
          <span className="text-[10px] text-emerald-400">Merged via Memory Graph</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-400 font-mono uppercase">Projects at Risk</span>
          <p className="text-2xl font-black text-amber-400 font-mono">6</p>
          <span className="text-[10px] text-amber-400">Interventions Auto-Suggested</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-400 font-mono uppercase">Verified Impact Passports</span>
          <p className="text-2xl font-black text-emerald-400 font-mono">14</p>
          <span className="text-[10px] text-emerald-400">Cryptographically Signed</span>
        </div>
      </div>

      {/* Moderation & Duplicate Review Queue */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 sm:p-6 shadow-xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-400" />
              National Problem Moderation & AI Deduplication Queue
            </h3>
            <p className="text-xs text-slate-400">
              AI checks incoming societal problems against semantic duplicates and historical repositories
            </p>
          </div>

          <span className="text-[10px] font-mono text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-lg border border-purple-500/20">
            Vector Similarity Threshold: 75%
          </span>
        </div>

        <div className="space-y-3">
          {PROBLEMS_DATA.slice(0, 3).map((prob) => {
            const isApproved = approvedIds.includes(prob.id);
            const isClustered = clusteredIds.includes(prob.id);

            return (
              <div
                key={prob.id}
                className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-200 truncate">{prob.title}</span>
                    <span className="text-[10px] px-2 py-0.2 rounded font-mono bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      {prob.domain}
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 line-clamp-1">{prob.rawDescription}</p>

                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 pt-1">
                    <span>Location: <b className="text-slate-300">{prob.location}</b></span>
                    <span>Submitter: <b className="text-slate-300">{prob.authorName} ({prob.authorRole})</b></span>
                    <span className="text-purple-400 font-mono">DNA Completeness: {prob.completenessScore}%</span>
                  </div>
                </div>

                {/* Moderation Actions */}
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleCluster(prob.id)}
                    disabled={isClustered}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                      isClustered
                        ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
                    }`}
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{isClustered ? 'Clustered' : 'Link Duplicate'}</span>
                  </button>

                  <button
                    onClick={() => handleApprove(prob.id, prob.title)}
                    disabled={isApproved}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors ${
                      isApproved
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-500/20'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{isApproved ? 'Verified' : 'Verify & Publish'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
