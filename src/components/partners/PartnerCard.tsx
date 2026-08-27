'use client';

import React, { useState } from 'react';
import { UniversityPartner, IndustryPartner } from '@/types';
import { 
  Building2, 
  GraduationCap, 
  Sparkles, 
  Check, 
  Send, 
  MapPin, 
  Layers, 
  Users, 
  Award,
  ArrowRight
} from 'lucide-react';
import { useUserStore } from '@/store/user-store';

interface PartnerCardProps {
  partner: UniversityPartner | IndustryPartner;
  type: 'UNIVERSITY' | 'INDUSTRY';
}

export function PartnerCard({ partner, type }: PartnerCardProps) {
  const { addNotification } = useUserStore();
  const [requested, setRequested] = useState(false);

  const isIndustry = type === 'INDUSTRY';
  const ind = partner as IndustryPartner;
  const univ = partner as UniversityPartner;

  const handleConnect = () => {
    setRequested(true);
    const focalLead = isIndustry ? ind.contactPerson : univ.coordinatorName;
    addNotification({
      title: `Collaboration Requested: ${partner.name}`,
      message: `Your partnership request for pilot sandbox access and domain mentorship has been transmitted to ${focalLead}.`,
      type: 'SUCCESS',
      link: '/partners'
    });
  };

  return (
    <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 sm:p-6 shadow-xl space-y-4 hover:border-slate-700 transition-all flex flex-col justify-between">
      <div className="space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl border ${
              isIndustry ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 'bg-purple-500/10 text-purple-400 border-purple-500/20'
            }`}>
              {isIndustry ? <Building2 className="w-5 h-5" /> : <GraduationCap className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100">{partner.name}</h3>
              <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3 text-rose-400" /> {partner.location}
              </p>
            </div>
          </div>

          {partner.badge && (
            <span className="text-[9px] px-2 py-0.5 rounded-md font-mono bg-blue-500/10 text-blue-400 border border-blue-500/20 shrink-0">
              {partner.badge}
            </span>
          )}
        </div>

        {/* AI Match Rationale (Crucial Innovation) */}
        {isIndustry && ind.aiMatchRationale && (
          <div className="p-3 rounded-xl bg-blue-950/20 border border-blue-500/20 text-xs text-slate-300 space-y-1">
            <span className="text-[10px] uppercase font-bold text-blue-400 flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Why Recommended by AI
            </span>
            <p className="text-[11px] leading-relaxed text-blue-200/90">{ind.aiMatchRationale}</p>
          </div>
        )}

        {/* Focus Areas or Tech Capabilities */}
        <div className="space-y-1.5">
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">
            {isIndustry ? 'Industrial Capabilities & Testbeds' : 'Research Centers & Thrust Areas'}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {(isIndustry ? ind.techCapabilities : univ.focusAreas).map((tag, i) => (
              <span key={i} className="text-[10px] px-2 py-0.5 rounded-md bg-slate-950 text-slate-300 border border-slate-800">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Facilities / Research centers */}
        {isIndustry && ind.pilotFacilities && (
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">Pilot Testbed Sandboxes:</span>
            <ul className="text-[11px] text-slate-400 space-y-0.5">
              {ind.pilotFacilities.map((fac, i) => (
                <li key={i} className="truncate">• {fac}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Footer Contact & Action */}
      <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-3 text-xs">
        <div>
          <span className="text-[10px] text-slate-500 block">Focal Lead</span>
          <span className="text-slate-300 font-semibold">{isIndustry ? ind.contactPerson : univ.coordinatorName}</span>
        </div>

        <button
          onClick={handleConnect}
          disabled={requested}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
            requested
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 cursor-default'
              : 'bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-500/20 hover:scale-[1.02]'
          }`}
        >
          {requested ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>Requested</span>
            </>
          ) : (
            <>
              <Send className="w-3.5 h-3.5" />
              <span>Request Sandbox Access</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
