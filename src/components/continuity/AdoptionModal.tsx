'use client';

import React, { useState } from 'react';
import { Project } from '@/types';
import { useProjectStore } from '@/store/project-store';
import { useUserStore } from '@/store/user-store';
import { useRouter } from 'next/navigation';
import { 
  Archive, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  X, 
  UsersRound, 
  Layers 
} from 'lucide-react';

interface AdoptionModalProps {
  project: Project;
  isOpen: boolean;
  onClose: () => void;
}

export function AdoptionModal({ project, isOpen, onClose }: AdoptionModalProps) {
  const router = useRouter();
  const { adoptVaultProject } = useProjectStore();
  const { currentUser, addNotification } = useUserStore();
  const [teamName, setTeamName] = useState('REC Vanguard Hydro Innovators');
  const [isAdopting, setIsAdopting] = useState(false);

  if (!isOpen) return null;

  const handleAdopt = () => {
    setIsAdopting(true);
    setTimeout(() => {
      const adopted = adoptVaultProject(project.id, teamName);
      addNotification({
        title: 'Project Adopted from Vault!',
        message: `Your team ${teamName} has successfully adopted ${project.title} with 88% compatibility!`,
        type: 'SUCCESS',
        link: `/projects/${adopted.id}`
      });
      setIsAdopting(false);
      onClose();
      router.push(`/projects/${adopted.id}`);
    }, 600);
  };

  const cont = project.continuityRecord;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-150">
      <div className="relative w-full max-w-xl rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl p-6 space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Archive className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-100">
                Adopt Heritage Project from Continuity Vault
              </h3>
              <p className="text-xs text-slate-400">
                Project does not die — Team changes, Knowledge continues
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Compatibility badge banner */}
        <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-950/30 via-slate-950 to-blue-950/30 border border-cyan-500/20 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-cyan-400 font-mono block font-bold uppercase">
              Adoption Compatibility
            </span>
            <p className="text-xs text-slate-200 font-semibold mt-0.5">
              High Skill & Tech-Stack Match
            </p>
          </div>

          <div className="text-right">
            <span className="text-2xl font-black text-cyan-400 font-mono">
              {cont?.adoptionCompatibility || 88}%
            </span>
            <span className="text-[10px] text-slate-400 block font-mono">Ready to resume</span>
          </div>
        </div>

        {/* Input adopting team name */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
            <UsersRound className="w-3.5 h-3.5 text-blue-400" />
            Adopting Student Team Name:
          </label>
          <input
            type="text"
            value={teamName}
            onChange={(e) => setTeamName(e.target.value)}
            placeholder="e.g. REC Hydro Vanguard Phase 2"
            className="w-full h-10 px-3.5 text-xs rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-slate-200 outline-none transition-all"
          />
        </div>

        {/* Inherited Assets summary */}
        <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1 text-xs">
          <span className="font-bold text-slate-300 block text-[11px]">Assets Being Transferred to Your Workspace:</span>
          <p className="text-slate-400 text-[11px]">• Complete 3D CAD (.STL) IP66 Weatherproof Enclosure</p>
          <p className="text-slate-400 text-[11px]">• 180-Day Hourly Water Level & Telemetry Training Dataset</p>
          <p className="text-slate-400 text-[11px]">• KiCad PCB Schematics & Firmware Code Base</p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
          >
            Cancel
          </button>

          <button
            onClick={handleAdopt}
            disabled={!teamName.trim() || isAdopting}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 disabled:opacity-50 text-white text-xs font-bold shadow-lg shadow-cyan-500/20 transition-all hover:scale-[1.02]"
          >
            <Sparkles className="w-4 h-4" />
            <span>{isAdopting ? 'Transferring Assets...' : 'Confirm Adoption & Start Project'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
