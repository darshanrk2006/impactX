'use client';

import React, { useState } from 'react';
import { User, CapabilityGap } from '@/types';
import { recommendAdditionsToFillGaps } from '@/lib/team-matching';
import { DEMO_USERS, STUDENT_ROSTER } from '@/data/users';
import { 
  UserPlus, 
  Check, 
  Sparkles, 
  GraduationCap, 
  Building2, 
  UserCheck, 
  Users,
  Award
} from 'lucide-react';

interface RecommendedTeamBuilderProps {
  gaps: CapabilityGap[];
  onTeamUpdated?: (newMembers: User[]) => void;
}

export function RecommendedTeamBuilder({ gaps, onTeamUpdated }: RecommendedTeamBuilderProps) {
  const recommendedCandidates = recommendAdditionsToFillGaps(gaps);
  const [recruitedIds, setRecruitedIds] = useState<string[]>([]);

  const handleRecruit = (user: User) => {
    if (recruitedIds.includes(user.id)) return;
    const next = [...recruitedIds, user.id];
    setRecruitedIds(next);
    if (onTeamUpdated) {
      const fullList = recommendedCandidates.filter(c => next.includes(c.id));
      onTeamUpdated(fullList);
    }
  };

  const handleRecruitAll = () => {
    const allIds = recommendedCandidates.map(c => c.id);
    setRecruitedIds(allIds);
    if (onTeamUpdated) {
      onTeamUpdated(recommendedCandidates);
    }
  };

  return (
    <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div>
          <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue-400" />
            AI Recommended Multidisciplinary Roster
          </h3>
          <p className="text-xs text-slate-400">
            Cross-university students, faculty hydrologists, grassroots NGOs, and industry partners
          </p>
        </div>

        <button
          onClick={handleRecruitAll}
          disabled={recruitedIds.length === recommendedCandidates.length}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 text-white text-xs font-semibold shadow-md shadow-blue-500/20 transition-all shrink-0"
        >
          <UserPlus className="w-3.5 h-3.5" />
          <span>{recruitedIds.length === recommendedCandidates.length ? 'All Recruited' : 'Build Recommended Team'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {recommendedCandidates.map((candidate) => {
          const isRecruited = recruitedIds.includes(candidate.id);

          return (
            <div
              key={candidate.id}
              className={`p-4 rounded-xl border transition-all ${
                isRecruited
                  ? 'bg-emerald-950/20 border-emerald-500/40 ring-1 ring-emerald-500/30'
                  : 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-start gap-3">
                <img
                  src={candidate.avatar}
                  alt={candidate.name}
                  className="w-10 h-10 rounded-full object-cover shrink-0 ring-1 ring-slate-700"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-slate-100 truncate">{candidate.name}</h4>
                  <span className="text-[10px] text-blue-400 block font-medium truncate">
                    {candidate.organization || candidate.university}
                  </span>
                  <span className="text-[9px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 border border-slate-700 inline-block my-1">
                    {candidate.role.replace('_', ' ')}
                  </span>
                </div>
              </div>

              <p className="text-[11px] text-slate-400 mt-2 line-clamp-2">{candidate.bio}</p>

              {/* Skills */}
              <div className="flex flex-wrap gap-1 mt-2.5">
                {candidate.skills.slice(0, 3).map((skill, i) => (
                  <span key={i} className="text-[9px] px-1.5 py-0.2 rounded bg-slate-900 text-slate-400 border border-slate-800">
                    {skill}
                  </span>
                ))}
              </div>

              {/* Recruit Button */}
              <div className="mt-3 pt-2.5 border-t border-slate-800/80">
                <button
                  onClick={() => handleRecruit(candidate)}
                  disabled={isRecruited}
                  className={`w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    isRecruited
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 cursor-default'
                      : 'bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30'
                  }`}
                >
                  {isRecruited ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Added to Team</span>
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-3.5 h-3.5" />
                      <span>Recruit to Project</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
