'use client';

import React, { useState } from 'react';
import { UNIVERSITIES, INDUSTRY_PARTNERS } from '@/data/partners';
import { PartnerCard } from '@/components/partners/PartnerCard';
import { 
  Building2, 
  GraduationCap, 
  Sparkles, 
  Award, 
  Search, 
  Filter,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';

export default function PartnersPage() {
  const [activeTab, setActiveTab] = useState<'ALL' | 'INDUSTRY' | 'UNIVERSITY'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredIndustries = INDUSTRY_PARTNERS.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.sector.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredUniversities = UNIVERSITIES.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20 uppercase">
              Ecosystem Hub
            </span>
            <span className="text-xs text-slate-500">•</span>
            <span className="text-xs text-slate-400">Industry Sandboxes & University Labs</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-100 mt-1 tracking-tight">
            University & Industry Collaboration
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            AI matchmaking connecting student engineering teams with industrial pilot hardware and faculty mentorship.
          </p>
        </div>

        <Link
          href="/team-genome"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-all hover:scale-[1.02] shrink-0"
        >
          <Sparkles className="w-4 h-4" />
          <span>Match with Team Genome</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Filter and Search */}
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search partners, sectors, facilities..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 pl-9 pr-4 text-xs rounded-xl bg-slate-950 border border-slate-800 focus:border-blue-500 text-slate-200 placeholder-slate-500 outline-none"
          />
        </div>

        {/* Tab selector */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-950 border border-slate-800">
          <button
            onClick={() => setActiveTab('ALL')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              activeTab === 'ALL' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            All Partners
          </button>
          <button
            onClick={() => setActiveTab('INDUSTRY')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              activeTab === 'INDUSTRY' ? 'bg-amber-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Industry Sandboxes ({INDUSTRY_PARTNERS.length})
          </button>
          <button
            onClick={() => setActiveTab('UNIVERSITY')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              activeTab === 'UNIVERSITY' ? 'bg-purple-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Universities ({UNIVERSITIES.length})
          </button>
        </div>
      </div>

      {/* Industry Partners Grid */}
      {(activeTab === 'ALL' || activeTab === 'INDUSTRY') && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              Industry Sponsors & Testing Sandboxes
            </h3>
            <span className="text-xs text-slate-500 font-mono">
              ₹86 Lakhs Total Hardware Grant Pool
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredIndustries.map((ind) => (
              <PartnerCard key={ind.id} partner={ind} type="INDUSTRY" />
            ))}
          </div>
        </div>
      )}

      {/* Universities Grid */}
      {(activeTab === 'ALL' || activeTab === 'UNIVERSITY') && (
        <div className="space-y-4 pt-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-purple-400 flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              Partner Universities & Research Centers
            </h3>
            <span className="text-xs text-slate-500 font-mono">
              122 Available Faculty Mentors
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredUniversities.map((univ) => (
              <PartnerCard key={univ.id} partner={univ} type="UNIVERSITY" />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
