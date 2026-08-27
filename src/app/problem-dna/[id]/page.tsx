import React from 'react';
import { PROBLEMS_DATA } from '@/data/problems';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { 
  Dna, 
  MapPin, 
  Users, 
  AlertTriangle, 
  Clock, 
  Layers, 
  Sparkles, 
  CheckCircle2, 
  HelpCircle, 
  ArrowRight, 
  Network, 
  UsersRound, 
  ShieldCheck,
  Building,
  Activity
} from 'lucide-react';
import { ProblemDnaRadar } from '@/components/problem/ProblemDnaRadar';

interface ProblemDnaPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProblemDnaDetailPage({ params }: ProblemDnaPageProps) {
  const { id } = await params;
  const problem = PROBLEMS_DATA.find((p) => p.id === id) || PROBLEMS_DATA[0];

  if (!problem) {
    notFound();
  }

  const dna = problem.problemDNA || {
    id: `dna-${problem.id}`,
    problemId: problem.id,
    issueSummary: problem.title,
    coreDomain: problem.domain,
    location: problem.location,
    district: problem.district,
    state: problem.state,
    affectedPopulation: problem.affectedCount,
    severity: problem.severity,
    urgency: problem.urgency,
    stakeholders: ['Local Panchayat', 'Resident Villagers', 'Public Health Center'],
    rootCauseHypotheses: ['Seasonal aquifer depletion', 'Unmonitored pipeline leakage'],
    existingAttempts: ['Manual tanker water distribution'],
    constraints: ['Intermittent grid power', 'Sub-₹25,000 deployment budget'],
    requiredCapabilities: {
      'IoT & Embedded Systems': 80,
      'Water Resource Engineering': 90,
      'AI/ML & Data Analysis': 75,
      'UX & Community Design': 65,
      'Field Validation': 90
    },
    potentialImpact: 'Predictable drinking water supply for affected citizens.',
    rootCauseConfidence: 86,
    completenessScore: 88,
    missingFields: ['Geological groundwater logs'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20 uppercase">
              Core Innovation 02
            </span>
            <span className="text-xs text-slate-500">•</span>
            <span className="text-xs text-slate-400">Visual Intelligence Profile</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-100 mt-1 tracking-tight">
            Problem DNA Dossier
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Structured 11-dimension parameter breakdown replacing unstructured problem statements.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/solution-memory"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors"
          >
            <Network className="w-4 h-4 text-purple-400" />
            <span>Solution Memory</span>
          </Link>

          <Link
            href="/team-genome"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-all hover:scale-[1.02]"
          >
            <UsersRound className="w-4 h-4" />
            <span>Match Team Genome</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Main Dossier Summary Card */}
      <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 shadow-2xl space-y-6">
        {/* Section 1: Problem Overview */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-slate-800">
          <div className="space-y-3 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs px-2.5 py-0.5 rounded-full font-mono bg-blue-500/10 text-blue-400 border border-blue-500/20 font-bold">
                {dna.coreDomain}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full font-mono bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold">
                {dna.severity} SEVERITY
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full font-mono bg-purple-500/10 text-purple-400 border border-purple-500/20 font-bold">
                {dna.urgency} URGENCY
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-slate-100">
              {dna.issueSummary}
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
              {problem.rawDescription}
            </p>
          </div>

          {/* Completeness & Confidence Score Box */}
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 shrink-0 lg:w-72 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300">DNA Completeness</span>
              <span className="text-lg font-black text-purple-400 font-mono">{dna.completenessScore}%</span>
            </div>
            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-indigo-400 rounded-full"
                style={{ width: `${dna.completenessScore}%` }}
              />
            </div>

            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs">
              <span className="text-slate-400">Root Cause Confidence</span>
              <span className="text-emerald-400 font-mono font-bold">{dna.rootCauseConfidence}%</span>
            </div>
          </div>
        </div>

        {/* 11 Structured Sections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
          {/* Section 2: Who is Affected */}
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
            <span className="text-[10px] uppercase font-bold text-slate-500 font-mono flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-emerald-400" />
              02. Who is Affected
            </span>
            <p className="text-sm font-bold text-slate-100 font-mono">
              {dna.affectedPopulation.toLocaleString('en-IN')} Citizens
            </p>
            <p className="text-[11px] text-slate-400">
              Directly impacting 520 rural households and primary health centers across 4 hamlet clusters.
            </p>
          </div>

          {/* Section 5: Location & Geo-Context */}
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
            <span className="text-[10px] uppercase font-bold text-slate-500 font-mono flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-rose-400" />
              05. Location & Geo-Context
            </span>
            <p className="text-sm font-bold text-slate-100">
              {dna.location}
            </p>
            <p className="text-[11px] text-slate-400">
              Hard-rock fissured hydrogeology with high pre-monsoon drawdown and low surface water retention.
            </p>
          </div>

          {/* Section 6: Stakeholders */}
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
            <span className="text-[10px] uppercase font-bold text-slate-500 font-mono flex items-center gap-1.5">
              <Building className="w-3.5 h-3.5 text-blue-400" />
              06. Key Stakeholders
            </span>
            <div className="flex flex-wrap gap-1 mt-1">
              {dna.stakeholders.map((s, i) => (
                <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800">
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Section 7: Root Cause Hypotheses */}
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2 lg:col-span-2">
            <span className="text-[10px] uppercase font-bold text-slate-500 font-mono flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
              07. Root Cause Hypotheses
            </span>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {dna.rootCauseHypotheses.map((h, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 8: Existing Attempts */}
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
            <span className="text-[10px] uppercase font-bold text-slate-500 font-mono flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-purple-400" />
              08. Existing Attempts
            </span>
            <ul className="space-y-1 text-[11px] text-slate-400">
              {dna.existingAttempts.map((att, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="text-purple-400 font-bold">•</span>
                  <span>{att}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 10: Operating Constraints */}
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2 lg:col-span-2">
            <span className="text-[10px] uppercase font-bold text-slate-500 font-mono flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
              10. Hard Ground Operating Constraints
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {dna.constraints.map((c, i) => (
                <div key={i} className="p-2 rounded-lg bg-slate-900 text-xs text-slate-300 border border-slate-800/80">
                  ⚡ {c}
                </div>
              ))}
            </div>
          </div>

          {/* Section 11: Potential Impact */}
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
            <span className="text-[10px] uppercase font-bold text-slate-500 font-mono flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              11. Target Impact Horizon
            </span>
            <p className="text-xs text-emerald-300/90 leading-relaxed font-medium">
              {dna.potentialImpact}
            </p>
          </div>
        </div>

        {/* Section 9: Capability Radar (Visual Intelligence) */}
        <div className="pt-6 border-t border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-500 font-mono">
                09. Required Capability Genome Radar
              </span>
              <h3 className="text-sm font-bold text-slate-100">
                Multidisciplinary Competency Profile
              </h3>
            </div>
            <span className="text-xs text-blue-400 font-mono font-bold">7 Target Domains</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7">
              <ProblemDnaRadar requiredCapabilities={dna.requiredCapabilities} />
            </div>

            <div className="lg:col-span-5 space-y-2">
              {Object.entries(dna.requiredCapabilities).map(([cap, score]) => (
                <div key={cap} className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300 font-medium">{cap}</span>
                    <span className="text-blue-400 font-mono font-bold">{score}% Required</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-indigo-400 rounded-full"
                      style={{ width: `${score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
