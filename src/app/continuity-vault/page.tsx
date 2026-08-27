'use client';

import React, { useState } from 'react';
import { useProjectStore } from '@/store/project-store';
import { InheritanceBreakdown } from '@/components/continuity/InheritanceBreakdown';
import { AdoptionModal } from '@/components/continuity/AdoptionModal';
import { Project } from '@/types';
import { 
  Archive, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  FileCode, 
  Database, 
  Cpu, 
  Layers,
  UsersRound,
  GraduationCap
} from 'lucide-react';
import Link from 'next/link';

export default function ContinuityVaultPage() {
  const { projects } = useProjectStore();
  const vaultProjects = projects.filter(p => p.continuityRecord || p.id.includes('vault'));

  const [selectedVaultProject, setSelectedVaultProject] = useState<Project>(vaultProjects[0] || projects[1]);
  const [isAdoptionModalOpen, setIsAdoptionModalOpen] = useState(false);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 uppercase">
              Core Innovation 07
            </span>
            <span className="text-xs text-slate-500">•</span>
            <span className="text-xs text-slate-400">Institutional Knowledge Preservation</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-100 mt-1 tracking-tight">
            Project Continuity Vault
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Projects do not die when teams graduate. Preserving code, CAD models, and sensor telemetry for successor adoption.
          </p>
        </div>

        <button
          onClick={() => setIsAdoptionModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 via-teal-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-bold shadow-lg shadow-cyan-500/20 transition-all hover:scale-[1.02] shrink-0"
        >
          <Sparkles className="w-4 h-4" />
          <span>Adopt Selected Project (88% Match)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Philosophy Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-cyan-950/40 via-slate-900 to-blue-950/40 border border-cyan-500/30 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
        <div className="space-y-1">
          <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-widest">
            SIH Sustainability Paradigm
          </span>
          <h3 className="text-base font-black text-slate-100">
            PROJECT DOES NOT DIE • TEAM CHANGES • KNOWLEDGE CONTINUES
          </h3>
          <p className="text-xs text-slate-300">
            Over 68% of hackathon prototypes are abandoned after student graduation. The Continuity Vault preserves engineering IP and provides 1-click adoption workflows.
          </p>
        </div>
      </div>

      {/* Vault Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {vaultProjects.map((proj) => {
          const isSelected = selectedVaultProject.id === proj.id;
          const cont = proj.continuityRecord;

          return (
            <div
              key={proj.id}
              onClick={() => setSelectedVaultProject(proj)}
              className={`p-6 rounded-2xl border transition-all cursor-pointer space-y-4 ${
                isSelected
                  ? 'bg-slate-900 border-cyan-500 ring-1 ring-cyan-500/40 shadow-xl'
                  : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-2 py-0.5 rounded-full font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      {proj.domain}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      Completion: <b className="text-cyan-300">{proj.completionPercentage}%</b>
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-100">{proj.title}</h3>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xs font-bold text-emerald-400 font-mono">
                    {cont?.adoptionCompatibility || 88}% Match
                  </span>
                  <span className="text-[10px] text-slate-500 block">Compatibility</span>
                </div>
              </div>

              <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{proj.description}</p>

              {/* Inherited Assets Badges */}
              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5 text-xs">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Available Heritage Assets:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800 flex items-center gap-1">
                    <FileCode className="w-3 h-3 text-blue-400" /> KiCad Schematics
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800 flex items-center gap-1">
                    <Cpu className="w-3 h-3 text-purple-400" /> IP66 3D Enclosure CAD
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800 flex items-center gap-1">
                    <Database className="w-3 h-3 text-emerald-400" /> 180-Day Telemetry Logs
                  </span>
                </div>
              </div>

              {/* Footer */}
              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <span className="text-[11px] text-amber-400">
                  Why stopped: {cont?.stoppedReason || 'Team graduated'}
                </span>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedVaultProject(proj);
                    setIsAdoptionModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1 font-bold text-cyan-400 hover:text-cyan-300"
                >
                  <span>Adopt Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Project Inheritance Breakdown */}
      {selectedVaultProject.continuityRecord && (
        <InheritanceBreakdown continuity={selectedVaultProject.continuityRecord} />
      )}

      {/* Adoption Modal */}
      <AdoptionModal
        project={selectedVaultProject}
        isOpen={isAdoptionModalOpen}
        onClose={() => setIsAdoptionModalOpen(false)}
      />
    </div>
  );
}
