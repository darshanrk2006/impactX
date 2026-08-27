'use client';

import React from 'react';
import { ExtractedEntities } from '@/lib/problem-dna';
import { 
  Dna, 
  MapPin, 
  Users, 
  AlertTriangle, 
  Clock, 
  CheckCircle2, 
  Sparkles, 
  Layers, 
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useProblemStore } from '@/store/problem-store';

interface LiveDnaCardProps {
  entities: ExtractedEntities;
  onGenerateDna?: () => void;
}

export function LiveDnaCard({ entities, onGenerateDna }: LiveDnaCardProps) {
  const router = useRouter();
  const { generateDnaFromCurrentInterview } = useProblemStore();

  const handleGenerate = () => {
    if (onGenerateDna) {
      onGenerateDna();
    } else {
      const generated = generateDnaFromCurrentInterview();
      router.push(`/problem-dna/${generated.id}`);
    }
  };

  const getSeverityBadge = (sev: string) => {
    switch (sev) {
      case 'CRITICAL':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
      case 'HIGH':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      default:
        return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
    }
  };

  return (
    <div className="rounded-2xl bg-slate-900/90 backdrop-blur-xl border border-slate-800 p-5 shadow-xl flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-3.5 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <Dna className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-1.5">
              Live Problem DNA
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </h3>
            <p className="text-[11px] text-slate-400">Continuous AI parameter synthesis</p>
          </div>
        </div>

        {/* Confidence pill */}
        <div className="text-right">
          <span className="text-[10px] text-slate-400 block font-mono">Root Cause Confidence</span>
          <span className="text-xs font-bold text-purple-400 font-mono">
            {entities.rootCauseConfidence}%
          </span>
        </div>
      </div>

      {/* Body content */}
      <div className="space-y-4 py-4 flex-1 overflow-y-auto pr-1">
        {/* Issue summary */}
        <div>
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">Synthesized Issue</span>
          <p className="text-xs font-semibold text-slate-200 mt-0.5">{entities.issueSummary}</p>
        </div>

        {/* Grid metrics */}
        <div className="grid grid-cols-2 gap-2.5 text-xs">
          <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
            <span className="text-[10px] text-slate-500 flex items-center gap-1">
              <Layers className="w-3 h-3 text-blue-400" /> Domain
            </span>
            <p className="font-semibold text-slate-200 mt-0.5 truncate">{entities.domain}</p>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
            <span className="text-[10px] text-slate-500 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-rose-400" /> Location
            </span>
            <p className="font-semibold text-slate-200 mt-0.5 truncate">{entities.location}</p>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
            <span className="text-[10px] text-slate-500 flex items-center gap-1">
              <Users className="w-3 h-3 text-emerald-400" /> Affected Population
            </span>
            <p className="font-semibold text-slate-200 mt-0.5 font-mono">
              {entities.affectedCount.toLocaleString('en-IN')} citizens
            </p>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
            <span className="text-[10px] text-slate-500 flex items-center gap-1">
              <AlertTriangle className="w-3 h-3 text-amber-400" /> Severity / Urgency
            </span>
            <div className="flex items-center gap-1 mt-0.5">
              <span className={`text-[10px] px-1.5 py-0.2 rounded border font-medium ${getSeverityBadge(entities.severity)}`}>
                {entities.severity}
              </span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded border font-medium ${getSeverityBadge(entities.urgency)}`}>
                {entities.urgency}
              </span>
            </div>
          </div>
        </div>

        {/* Stakeholders & Constraints */}
        <div className="space-y-2">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">Key Stakeholders</span>
            <div className="flex flex-wrap gap-1.5 mt-1">
              {entities.stakeholders.slice(0, 3).map((s, i) => (
                <span key={i} className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">Operating Constraints</span>
            <div className="flex flex-wrap gap-1.5 mt-1">
              {entities.constraints.slice(0, 2).map((c, i) => (
                <span key={i} className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800/60 text-slate-400 border border-slate-800">
                  • {c}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Required capabilities breakdown */}
        <div>
          <div className="flex items-center justify-between text-[10px] uppercase font-bold tracking-wider text-slate-500 mb-1.5">
            <span>Required Capability Genome</span>
            <span className="text-blue-400">Match Target</span>
          </div>
          <div className="space-y-1.5">
            {Object.entries(entities.requiredCapabilities).slice(0, 4).map(([cap, score]) => (
              <div key={cap} className="space-y-0.5">
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-300 truncate">{cap}</span>
                  <span className="text-blue-400 font-mono font-medium">{score}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-500"
                    style={{ width: `${score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Completeness score progress bar */}
        <div className="p-3 rounded-xl bg-purple-950/30 border border-purple-500/20">
          <div className="flex justify-between items-center text-xs mb-1">
            <span className="font-semibold text-purple-200 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
              Problem Completeness
            </span>
            <span className="font-bold text-purple-400 font-mono">{entities.completenessScore}%</span>
          </div>
          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-purple-500 to-emerald-400 rounded-full transition-all duration-500"
              style={{ width: `${entities.completenessScore}%` }}
            />
          </div>
          {entities.missingFields.length > 0 ? (
            <p className="text-[10px] text-slate-400 mt-1.5">
              Missing: <span className="text-amber-400">{entities.missingFields[0]}</span>
            </p>
          ) : (
            <p className="text-[10px] text-emerald-400 mt-1.5">✓ Ready for Problem DNA Dossier Generation</p>
          )}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="pt-3 border-t border-slate-800">
        <button
          onClick={handleGenerate}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white text-xs font-bold shadow-lg shadow-purple-500/20 transition-all hover:scale-[1.02]"
        >
          <Sparkles className="w-4 h-4" />
          <span>Generate Problem DNA Dossier</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
