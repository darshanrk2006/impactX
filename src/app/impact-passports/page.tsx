'use client';

import React, { useState } from 'react';
import { useProjectStore } from '@/store/project-store';
import { ImpactPassportView } from '@/components/impact/ImpactPassportView';
import { EvidenceVerificationQueue } from '@/components/impact/EvidenceVerificationQueue';
import { SubmitEvidenceModal } from '@/components/impact/SubmitEvidenceModal';
import { 
  Stamp, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  FileCheck2, 
  Award, 
  Layers 
} from 'lucide-react';
import Link from 'next/link';

export default function ImpactPassportsPage() {
  const { impactPassports, projects } = useProjectStore();
  const [selectedPassport, setSelectedPassport] = useState(impactPassports[0]);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 uppercase">
              Core Innovation 08
            </span>
            <span className="text-xs text-slate-500">•</span>
            <span className="text-xs text-slate-400">Cryptographic Impact Verification</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-100 mt-1 tracking-tight">
            Impact Proof Engine & Digital Passports
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Replacing unverified claims with 4-tier cryptographic proofs, sensor telemetry, and government audits.
          </p>
        </div>

        <button
          onClick={() => setIsSubmitModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02] shrink-0"
        >
          <FileCheck2 className="w-4 h-4" />
          <span>Submit Verification Evidence</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Passport Selector */}
      {impactPassports.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <span className="text-xs text-slate-400 font-medium mr-1 shrink-0">Select Passport:</span>
          {impactPassports.map((pass) => {
            const isSelected = pass.id === selectedPassport.id;
            return (
              <button
                key={pass.id}
                onClick={() => setSelectedPassport(pass)}
                className={`text-xs px-3.5 py-1.5 rounded-xl font-medium whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-500/30 font-bold'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                <span>{pass.projectTitle}</span>
                <span className="text-[10px] font-mono px-1.5 rounded bg-slate-950/60 text-emerald-300">
                  {pass.overallConfidence}%
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* The Digital Impact Passport Certificate */}
      {selectedPassport && (
        <ImpactPassportView passport={selectedPassport} />
      )}

      {/* 4-Tier Verification Protocol Queue */}
      {selectedPassport && (
        <EvidenceVerificationQueue 
          breakdown={selectedPassport.breakdown} 
          onSubmitEvidence={() => setIsSubmitModalOpen(true)}
        />
      )}

      {/* Submit Evidence Modal */}
      <SubmitEvidenceModal
        projectId={selectedPassport?.projectId || projects[0].id}
        isOpen={isSubmitModalOpen}
        onClose={() => setIsSubmitModalOpen(false)}
      />
    </div>
  );
}
