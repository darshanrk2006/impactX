import React from 'react';
import { PROJECTS_DATA } from '@/data/projects';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { 
  FolderKanban, 
  MapPin, 
  Users, 
  Activity, 
  LifeBuoy, 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  FileCode, 
  ChevronLeft,
  ArrowRight,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { SurvivalScoreGauge } from '@/components/survival/SurvivalScoreGauge';
import { RiskBreakdownGrid } from '@/components/survival/RiskBreakdownGrid';

interface ProjectDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = await params;
  const project = PROJECTS_DATA.find((p) => p.id === id) || PROJECTS_DATA[0];

  if (!project) {
    notFound();
  }

  return (
    <div className="space-y-8">
      {/* Breadcrumb & Navigation */}
      <div className="flex items-center justify-between">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </Link>

        <span className="text-[10px] font-mono font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
          ID: {project.id}
        </span>
      </div>

      {/* Project Header Dossier */}
      <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="space-y-3 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs px-2.5 py-0.5 rounded-full font-mono bg-blue-500/10 text-blue-400 border border-blue-500/20">
                {project.domain}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full font-mono bg-amber-500/10 text-amber-400 border border-amber-500/20">
                {project.status.replace('_', ' ')}
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-100 tracking-tight">
              {project.title}
            </h1>

            <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
              {project.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-1">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-rose-400" /> {project.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-blue-400" /> {project.teamName} ({project.memberCount} members)
              </span>
            </div>
          </div>

          {/* Direct CTA Buttons */}
          <div className="flex flex-col gap-2.5 shrink-0 sm:w-60">
            <Link
              href="/intervention-center"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white text-xs font-bold shadow-md shadow-amber-500/20 transition-all hover:scale-[1.02]"
            >
              <LifeBuoy className="w-4 h-4" />
              <span>Generate Recovery Plan (68→84)</span>
            </Link>

            <Link
              href="/impact-passports"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all hover:scale-[1.02]"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Digital Impact Passport</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Grid: Survival Meter + Risk Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4">
          <SurvivalScoreGauge 
            score={project.survivalScore.overallScore} 
            status={project.survivalScore.status}
            projectedScore={project.survivalScore.projectedScoreAfterInterventions}
          />
        </div>

        <div className="lg:col-span-8">
          <RiskBreakdownGrid breakdown={project.survivalScore} />
        </div>
      </div>

      {/* Milestones Roadmap */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200 flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-400" />
            Milestones & Field Execution Roadmap
          </h3>
          <span className="text-xs text-blue-400 font-mono font-bold">
            {project.completionPercentage}% Overall Progress
          </span>
        </div>

        <div className="space-y-3">
          {project.milestones.map((m) => (
            <div
              key={m.id}
              className={`p-3.5 rounded-xl border flex items-start gap-3 transition-colors ${
                m.isCompleted 
                  ? 'bg-emerald-950/20 border-emerald-500/30' 
                  : 'bg-slate-950/60 border-slate-800'
              }`}
            >
              <div className="mt-0.5 shrink-0">
                {m.isCompleted ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <div className="w-4 h-4 rounded-full border-2 border-slate-600" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold ${m.isCompleted ? 'text-emerald-300 line-through' : 'text-slate-200'}`}>
                    {m.title}
                  </span>
                  {m.completedAt ? (
                    <span className="text-[10px] text-emerald-400 font-mono">Completed</span>
                  ) : m.dueDate ? (
                    <span className="text-[10px] text-amber-400 font-mono">Due: {new Date(m.dueDate).toLocaleDateString()}</span>
                  ) : null}
                </div>
                <p className="text-xs text-slate-400 mt-0.5">{m.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
