import React from 'react';
import { PROBLEMS_DATA } from '@/data/problems';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { 
  Dna, 
  MapPin, 
  Users, 
  AlertTriangle, 
  ArrowRight, 
  Network, 
  UsersRound, 
  Sparkles,
  ChevronLeft,
  CheckCircle2,
  Layers,
  Activity
} from 'lucide-react';
import { ProblemDnaRadar } from '@/components/problem/ProblemDnaRadar';

interface ProblemDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProblemDetailPage({ params }: ProblemDetailPageProps) {
  const { id } = await params;
  const problem = PROBLEMS_DATA.find((p) => p.id === id) || PROBLEMS_DATA[0];

  if (!problem) {
    notFound();
  }

  const dna = problem.problemDNA;

  return (
    <div className="space-y-8">
      {/* Back button & Breadcrumb */}
      <div className="flex items-center justify-between">
        <Link
          href="/challenges"
          className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Problem Marketplace</span>
        </Link>

        <span className="text-[10px] font-mono font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
          ID: {problem.id}
        </span>
      </div>

      {/* Main Dossier Header Banner */}
      <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="space-y-3 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs px-2.5 py-0.5 rounded-full font-mono bg-blue-500/10 text-blue-400 border border-blue-500/20">
                {problem.domain}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full font-mono bg-amber-500/10 text-amber-400 border border-amber-500/20">
                {problem.severity} SEVERITY
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full font-mono bg-purple-500/10 text-purple-400 border border-purple-500/20">
                {problem.completenessScore}% DNA COMPLETE
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-100 tracking-tight">
              {problem.title}
            </h1>

            <p className="text-sm text-slate-300 leading-relaxed">
              {problem.rawDescription}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-2">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-rose-400" /> {problem.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-emerald-400" /> {problem.affectedCount.toLocaleString('en-IN')} Affected Citizens
              </span>
              <span>Submitter: <b className="text-slate-200">{problem.authorName} ({problem.authorRole})</b></span>
            </div>
          </div>

          {/* Quick Action CTAs */}
          <div className="flex flex-col gap-2.5 shrink-0 sm:w-60">
            <Link
              href={`/problem-dna/${problem.id}`}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold shadow-md shadow-purple-500/20 transition-all hover:scale-[1.02]"
            >
              <Dna className="w-4 h-4" />
              <span>Explore Problem DNA Dossier</span>
            </Link>

            <Link
              href="/team-genome"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all hover:scale-[1.02]"
            >
              <UsersRound className="w-4 h-4" />
              <span>Match Team Genome</span>
            </Link>

            <Link
              href="/solution-memory"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors"
            >
              <Network className="w-4 h-4 text-purple-400" />
              <span>Solution Memory Graph</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Grid: Capability Radar & Root Causes */}
      {dna && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Capability Radar */}
          <div className="lg:col-span-6 rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200 flex items-center gap-2">
                <Dna className="w-4 h-4 text-purple-400" />
                Required Capability Radar
              </h3>
              <span className="text-[10px] text-purple-400 font-mono">Normalized 0-100</span>
            </div>

            <ProblemDnaRadar requiredCapabilities={dna.requiredCapabilities} />
          </div>

          {/* Right: Root Causes & Constraints */}
          <div className="lg:col-span-6 rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                Hypothesized Root Causes
              </h3>
              <span className="text-[10px] text-emerald-400 font-mono">
                {dna.rootCauseConfidence}% AI Confidence
              </span>
            </div>

            <ul className="space-y-2 text-xs text-slate-300">
              {dna.rootCauseHypotheses.map((h, i) => (
                <li key={i} className="flex items-start gap-2.5 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-2 pt-2 border-t border-slate-800">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Ground Operating Constraints:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {dna.constraints.map((c, i) => (
                  <span key={i} className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-950 text-slate-300 border border-slate-800">
                    • {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
