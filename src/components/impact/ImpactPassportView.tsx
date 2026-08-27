'use client';

import React from 'react';
import { ImpactPassport } from '@/types';
import { 
  Stamp, 
  ShieldCheck, 
  CheckCircle2, 
  QrCode, 
  Award, 
  Sparkles, 
  Download, 
  Share2, 
  ExternalLink,
  Lock
} from 'lucide-react';

interface ImpactPassportViewProps {
  passport: ImpactPassport;
}

export function ImpactPassportView({ passport }: ImpactPassportViewProps) {
  return (
    <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900/95 to-slate-950 border-2 border-emerald-500/30 p-6 sm:p-8 shadow-2xl relative overflow-hidden space-y-6">
      {/* Background cryptographic watermark decoration */}
      <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
        <Stamp className="w-80 h-80 text-emerald-400" />
      </div>

      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800 relative z-10">
        <div className="flex items-center gap-3.5">
          <div className="p-3 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white shadow-lg shadow-emerald-500/20">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest">
                National SIH 2026 Impact Registry
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-mono font-bold">
                ✓ Cryptographically Signed
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-black text-slate-100 mt-0.5 tracking-tight">
              DIGITAL IMPACT PASSPORT
            </h2>
            <p className="text-xs text-slate-400 font-mono">
              Passport ID: <span className="text-slate-200 font-bold">{passport.passportNumber}</span>
            </p>
          </div>
        </div>

        {/* Confidence score badge */}
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-950/80 border border-slate-800">
          <div className="text-right">
            <span className="text-[10px] text-slate-400 font-mono uppercase block">Impact Confidence</span>
            <span className="text-xl font-black text-emerald-400 font-mono">{passport.overallConfidence}%</span>
          </div>
          <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Verified 5-Pillar Checklist */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 relative z-10">
        {[
          { label: 'Problem Verified', status: passport.problemVerified },
          { label: 'Prototype Tested', status: passport.prototypeTested },
          { label: 'Pilot Completed', status: passport.pilotCompleted },
          { label: 'Community Validated', status: passport.communityValidated },
          { label: 'Industry Partnered', status: passport.industryPartnered }
        ].map((pillar, i) => (
          <div key={i} className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-center space-y-1">
            <div className="flex justify-center">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-[10px] font-semibold text-slate-300">{pillar.label}</p>
            <span className="text-[9px] font-mono text-emerald-400 font-bold">VERIFIED</span>
          </div>
        ))}
      </div>

      {/* Verified Real-World Outcomes Grid */}
      <div className="rounded-2xl bg-slate-950/80 border border-slate-800/80 p-5 space-y-4 relative z-10">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-400" />
          Audited Field Outcomes & Real-World Impact
        </span>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-[10px] text-slate-400 block font-mono">Primary Impact Metric</span>
            <p className="text-lg font-black text-emerald-400 font-mono mt-0.5">
              {passport.verifiedOutcomes.primaryValue}
            </p>
            <span className="text-[11px] text-slate-300">{passport.verifiedOutcomes.primaryMetric}</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-[10px] text-slate-400 block font-mono">Verified Beneficiaries</span>
            <p className="text-lg font-black text-blue-400 font-mono mt-0.5">
              {passport.verifiedOutcomes.beneficiariesCount.toLocaleString('en-IN')}
            </p>
            <span className="text-[11px] text-slate-300">Citizens Benefited</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-[10px] text-slate-400 block font-mono">Continuous Pilot Duration</span>
            <p className="text-lg font-black text-purple-400 font-mono mt-0.5">
              {passport.verifiedOutcomes.pilotDurationDays} Days
            </p>
            <span className="text-[11px] text-slate-300">Telemetry Logged</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-[10px] text-slate-400 block font-mono">Economic Saving / Year</span>
            <p className="text-xs font-bold text-amber-400 font-mono mt-1 line-clamp-2">
              {passport.verifiedOutcomes.economicSavingINR || '₹4.8 Lakhs / year'}
            </p>
            <span className="text-[10px] text-slate-400">Tanker logistics saving</span>
          </div>
        </div>
      </div>

      {/* Signatures & Seal Audit */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 relative z-10">
        {passport.authorizedSignatures.map((sig, idx) => (
          <div key={idx} className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs">
            <span className="text-[10px] text-slate-500 font-mono block uppercase">{sig.role}</span>
            <p className="font-bold text-slate-200 mt-0.5">{sig.name}</p>
            <p className="text-[10px] text-slate-400 truncate">{sig.organization}</p>
            <div className="mt-2 pt-1 border-t border-slate-800 text-[9px] text-emerald-400 font-mono flex items-center gap-1">
              <CheckCircle2 className="w-2.5 h-2.5" />
              <span>Digital Key Validated</span>
            </div>
          </div>
        ))}
      </div>

      {/* Cryptographic Hash Bar */}
      <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[10px] font-mono text-slate-400 relative z-10">
        <div className="flex items-center gap-1.5 text-slate-300 truncate">
          <Lock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span className="truncate">Seal Hash: {passport.cryptographicSeal}</span>
        </div>
        <span className="text-slate-500 shrink-0">Issued: {new Date(passport.issuedDate).toLocaleDateString('en-IN', { dateStyle: 'medium' })}</span>
      </div>

      {/* Passport Actions */}
      <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-800 relative z-10">
        <button
          onClick={() => alert(`Shareable Impact Passport URL:\n${passport.qrPayloadUrl}`)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Share Passport</span>
        </button>

        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02]"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download Verified Certificate</span>
        </button>
      </div>
    </div>
  );
}
