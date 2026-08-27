'use client';

import React, { useState } from 'react';
import { useProblemStore } from '@/store/problem-store';
import { useProjectStore } from '@/store/project-store';
import { useUserStore } from '@/store/user-store';
import { 
  FileText, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  Droplets, 
  Users, 
  ArrowRight, 
  MessageSquare, 
  Sparkles, 
  PhoneCall, 
  Activity,
  Award,
  Plus
} from 'lucide-react';
import Link from 'next/link';

export function MyIssuesTracker() {
  const { problems } = useProblemStore();
  const { projects } = useProjectStore();
  const { currentUser } = useUserStore();

  const [selectedIssueId, setSelectedIssueId] = useState('prob-water-kanchipuram');

  const activeProblem = problems.find(p => p.id === selectedIssueId) || problems[0];
  const activeProject = projects.find(p => p.problemId === activeProblem?.id) || projects[0];

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 uppercase">
              Citizen Tracking Desk
            </span>
            <span className="text-xs text-slate-500">•</span>
            <span className="text-xs text-slate-400">Panchayat Ward 4 Telemetry</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-100 mt-1 tracking-tight">
            My Published Village Issues & Status
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Real-time 5-stage engineering progress tracking, hardware testing updates, and student team contacts.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/problem-interview"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02] shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Publish New Issue (Voice / AI)</span>
          </Link>
        </div>
      </div>

      {/* Issues Selection Carousel / List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {problems.slice(0, 2).map((prob) => {
          const isSelected = prob.id === selectedIssueId;
          return (
            <div
              key={prob.id}
              onClick={() => setSelectedIssueId(prob.id)}
              className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-3 ${
                isSelected
                  ? 'bg-slate-900 border-emerald-500 ring-1 ring-emerald-500/40 shadow-xl'
                  : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] px-2 py-0.5 rounded-full font-mono bg-blue-500/10 text-blue-400 border border-blue-500/20 font-bold">
                  {prob.domain}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                  STAGE 4: PILOT ACTIVE
                </span>
              </div>

              <h3 className="text-sm font-bold text-slate-100">
                {prob.title}
              </h3>

              <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-rose-400" /> {prob.location}
                </span>
                <span className="text-emerald-400 font-mono font-bold">88% DNA Complete</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 5-STAGE LIVE STATUS ROADMAP CARD */}
      <div className="rounded-3xl bg-slate-900 border-2 border-emerald-500/30 p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-800">
          <div className="space-y-1">
            <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest">
              Live Resolution Pipeline
            </span>
            <h2 className="text-lg sm:text-xl font-black text-white">
              {activeProblem.title}
            </h2>
            <p className="text-xs text-slate-400">
              Assigned Engineering Cell: <b className="text-blue-300">REC HydroInnovators (Chennai)</b> • Lead: Arjun Kumar
            </p>
          </div>

          <Link
            href="/raise-query"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors shrink-0"
          >
            <MessageSquare className="w-3.5 h-3.5 text-purple-400" />
            <span>Raise Query to Student Team</span>
          </Link>
        </div>

        {/* The 5 Steps */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            Resolution Milestone Tracking
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            {/* Step 1 */}
            <div className="p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-emerald-400 font-bold">STEP 01</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
              <h4 className="text-xs font-bold text-emerald-200">Problem Reported</h4>
              <p className="text-[10px] text-slate-400 leading-tight">
                Priya Raman submitted via Tamil Voice Interview.
              </p>
              <span className="text-[9px] text-emerald-400 block pt-1 font-mono">✓ Verified</span>
            </div>

            {/* Step 2 */}
            <div className="p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-emerald-400 font-bold">STEP 02</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
              <h4 className="text-xs font-bold text-emerald-200">Problem DNA</h4>
              <p className="text-[10px] text-slate-400 leading-tight">
                AI extracted 88% parameter specification.
              </p>
              <span className="text-[9px] text-emerald-400 block pt-1 font-mono">✓ 88% Score</span>
            </div>

            {/* Step 3 */}
            <div className="p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-emerald-400 font-bold">STEP 03</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
              <h4 className="text-xs font-bold text-emerald-200">Team Assigned</h4>
              <p className="text-[10px] text-slate-400 leading-tight">
                Matched REC Hydro + Dr. Suresh (IITM).
              </p>
              <span className="text-[9px] text-emerald-400 block pt-1 font-mono">✓ Matched</span>
            </div>

            {/* Step 4 */}
            <div className="p-3.5 rounded-2xl bg-blue-600/20 border-2 border-blue-400 space-y-1.5 shadow-lg animate-pulse">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-blue-300 font-bold">STEP 04</span>
                <Activity className="w-4 h-4 text-blue-300" />
              </div>
              <h4 className="text-xs font-bold text-white">Pilot Live in Ward</h4>
              <p className="text-[10px] text-blue-200 leading-tight">
                LoRa probes testing at Overhead Tank 1.
              </p>
              <span className="text-[9px] text-blue-300 block pt-1 font-mono font-bold">⚡ IN PROGRESS (90 Days)</span>
            </div>

            {/* Step 5 */}
            <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-1.5 opacity-60">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-slate-500 font-bold">STEP 05</span>
                <Award className="w-4 h-4 text-slate-500" />
              </div>
              <h4 className="text-xs font-bold text-slate-400">Impact Verified</h4>
              <p className="text-[10px] text-slate-500 leading-tight">
                Official Digital Passport issued with audit.
              </p>
              <span className="text-[9px] text-slate-500 block pt-1 font-mono">⏳ Target: 18.4% Saved</span>
            </div>
          </div>
        </div>

        {/* Live Ward Telemetry & Contact Bar */}
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400">
              <Droplets className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-slate-200 block">
                Overhead Tank 1 Telemetry: 82% Full (41,000 Litres)
              </span>
              <p className="text-[11px] text-slate-400">
                Water release scheduled tomorrow morning at 6:00 AM for Ward 1 & 2.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => alert('Dialing student team lead Arjun Kumar at +91 98401 23456...')}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-1.5"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Call Team Lead</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
