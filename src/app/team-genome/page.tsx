'use client';

import React, { useState } from 'react';
import { GenomeComparisonChart } from '@/components/team/GenomeComparisonChart';
import { CapabilityGapAlert } from '@/components/team/CapabilityGapAlert';
import { RecommendedTeamBuilder } from '@/components/team/RecommendedTeamBuilder';
import { useProblemStore } from '@/store/problem-store';
import { recommendTeamForProblem } from '@/lib/team-matching';
import { User, CapabilityGenome } from '@/types';
import { 
  UsersRound, 
  Sparkles, 
  ArrowRight, 
  Activity, 
  Layers, 
  Award, 
  CheckCircle2, 
  ShieldAlert 
} from 'lucide-react';
import Link from 'next/link';

export default function TeamGenomePage() {
  const { selectedProblem, problems } = useProblemStore();
  const currentProb = selectedProblem || problems[0];

  const initialTeam = recommendTeamForProblem(currentProb);
  const [team, setTeam] = useState(initialTeam);
  const [recruitedMembers, setRecruitedMembers] = useState<User[]>([]);

  const handleTeamUpdated = (newMembers: User[]) => {
    setRecruitedMembers(newMembers);

    // Dynamic genome boost
    const updatedCurrent = { ...team.genome.current };
    newMembers.forEach(m => {
      Object.entries(m.capabilities).forEach(([k, v]) => {
        updatedCurrent[k] = Math.min(100, (updatedCurrent[k] || 0) + Math.round(v * 0.45));
      });
    });

    const updatedGenome: CapabilityGenome = {
      required: team.genome.required,
      current: updatedCurrent
    };

    setTeam({
      ...team,
      genome: updatedGenome,
      matchScore: Math.min(95, team.matchScore + newMembers.length * 10)
    });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20 uppercase">
              Core Innovation 04
            </span>
            <span className="text-xs text-slate-500">•</span>
            <span className="text-xs text-slate-400">Multidisciplinary Competency Matching</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-100 mt-1 tracking-tight">
            Dynamic Project & Team Genome
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Matches beyond coding: pairing students with domain hydrologists, field NGOs, and industry sponsors.
          </p>
        </div>

        <Link
          href="/survival-predictor"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white text-xs font-bold shadow-md shadow-amber-500/20 transition-all hover:scale-[1.02] shrink-0"
        >
          <Activity className="w-4 h-4" />
          <span>Project Survival Predictor</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Main Genome Visualizer Card */}
      <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <span className="text-[10px] uppercase font-bold text-blue-400 font-mono">
              Target Project: {currentProb.title}
            </span>
            <h3 className="text-base font-bold text-slate-100 mt-0.5">
              Project Capability Requirements vs Current Team Composition
            </h3>
          </div>

          <div className="text-right">
            <span className="text-[10px] text-slate-400 font-mono block">Overall Genome Match</span>
            <span className="text-xl font-black text-indigo-400 font-mono">
              {team.matchScore}% Match
            </span>
          </div>
        </div>

        {/* Genome Comparison Chart */}
        <GenomeComparisonChart genome={team.genome} />
      </div>

      {/* Capability Gaps Alert Box */}
      <CapabilityGapAlert gaps={team.gaps} />

      {/* Recommended Multidisciplinary Team Builder */}
      <RecommendedTeamBuilder 
        gaps={team.gaps} 
        onTeamUpdated={handleTeamUpdated} 
      />
    </div>
  );
}
