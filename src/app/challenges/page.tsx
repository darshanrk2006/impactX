'use client';

import React, { useState } from 'react';
import { useProblemStore } from '@/store/problem-store';
import { 
  Flame, 
  Search, 
  Filter, 
  MapPin, 
  Users, 
  Dna, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle,
  Layers
} from 'lucide-react';
import Link from 'next/link';

const DOMAINS = [
  'ALL',
  'Water Management',
  'Agriculture',
  'Healthcare',
  'Environment',
  'Public Safety',
  'Accessibility'
];

const SEVERITIES = ['ALL', 'CRITICAL', 'HIGH', 'MEDIUM'];

export default function ChallengesPage() {
  const { problems } = useProblemStore();
  const [selectedDomain, setSelectedDomain] = useState('ALL');
  const [selectedSeverity, setSelectedSeverity] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProblems = problems.filter((prob) => {
    const matchesDomain = selectedDomain === 'ALL' || prob.domain === selectedDomain;
    const matchesSeverity = selectedSeverity === 'ALL' || prob.severity === selectedSeverity;
    const matchesSearch = 
      prob.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prob.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prob.rawDescription.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesDomain && matchesSeverity && matchesSearch;
  });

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
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 uppercase">
              Societal Marketplace
            </span>
            <span className="text-xs text-slate-500">•</span>
            <span className="text-xs text-slate-400">Verified Citizen & Panchayat Challenges</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-100 mt-1 tracking-tight">
            Societal Problem Marketplace
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Explore {problems.length} verified real-world challenges across Tamil Nadu and Pan-India districts.
          </p>
        </div>

        <Link
          href="/problem-interview"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-all hover:scale-[1.02] shrink-0"
        >
          <Sparkles className="w-4 h-4" />
          <span>Submit Challenge via AI</span>
        </Link>
      </div>

      {/* Filter Controls Bar */}
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 shadow-lg">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search bar */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search by title, location, keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-9 pr-4 text-xs rounded-xl bg-slate-950 border border-slate-800 focus:border-blue-500 text-slate-200 placeholder-slate-500 outline-none transition-all"
            />
          </div>

          {/* Severity selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-medium whitespace-nowrap">Severity:</span>
            <select
              value={selectedSeverity}
              onChange={(e) => setSelectedSeverity(e.target.value)}
              className="h-10 px-3 text-xs rounded-xl bg-slate-950 border border-slate-800 text-slate-300 outline-none focus:border-blue-500"
            >
              {SEVERITIES.map((s) => (
                <option key={s} value={s}>
                  {s === 'ALL' ? 'All Severities' : s}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Domain Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <span className="text-xs text-slate-400 font-medium mr-1 shrink-0">Domain:</span>
          {DOMAINS.map((domain) => {
            const isSelected = selectedDomain === domain;

            return (
              <button
                key={domain}
                onClick={() => setSelectedDomain(domain)}
                className={`text-xs px-3 py-1.5 rounded-xl font-medium whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30'
                    : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800 hover:border-slate-700'
                }`}
              >
                {domain === 'ALL' ? 'All Domains' : domain}
              </button>
            );
          })}
        </div>
      </div>

      {/* Problems Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredProblems.map((prob) => (
          <div
            key={prob.id}
            className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 shadow-xl flex flex-col justify-between hover:border-blue-500/40 transition-all hover:scale-[1.01] group space-y-4"
          >
            <div className="space-y-3">
              {/* Header Badges */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] px-2 py-0.5 rounded-full font-mono bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  {prob.domain}
                </span>
                <span className={`text-[10px] px-2 py-0.5 rounded font-mono font-medium border ${getSeverityBadge(prob.severity)}`}>
                  {prob.severity}
                </span>
              </div>

              {/* Title & Description */}
              <div>
                <h3 className="text-sm font-bold text-slate-100 group-hover:text-blue-400 transition-colors line-clamp-2">
                  {prob.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-3 leading-relaxed">
                  {prob.rawDescription}
                </p>
              </div>

              {/* Location & Population */}
              <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800 text-[11px] text-slate-400 flex items-center gap-1.5 truncate">
                  <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                  <span className="truncate">{prob.location}</span>
                </div>
                <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800 text-[11px] text-slate-400 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="font-mono text-slate-300 font-semibold truncate">
                    {prob.affectedCount.toLocaleString('en-IN')} citizens
                  </span>
                </div>
              </div>

              {/* DNA Completeness progress */}
              <div className="p-2.5 rounded-xl bg-purple-950/20 border border-purple-500/20 space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-purple-300 font-medium flex items-center gap-1">
                    <Dna className="w-3 h-3 text-purple-400" /> Problem DNA Dossier
                  </span>
                  <span className="text-purple-400 font-mono font-bold">{prob.completenessScore}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-indigo-400 rounded-full"
                    style={{ width: `${prob.completenessScore}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Footer Action */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
              <span className="text-[10px] text-slate-500 truncate">
                By: {prob.authorName}
              </span>

              <Link
                href={`/challenges/${prob.id}`}
                className="inline-flex items-center gap-1 text-xs font-bold text-blue-400 hover:text-blue-300 group-hover:translate-x-0.5 transition-transform"
              >
                <span>View DNA Dossier</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
