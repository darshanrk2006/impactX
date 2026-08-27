'use client';

import React, { useState } from 'react';
import { MapPin, Flame, Users, ArrowRight, Layers, Sparkles } from 'lucide-react';
import Link from 'next/link';

interface RegionData {
  district: string;
  count: number;
  primaryDomain: string;
  topChallenge: string;
  severity: 'HIGH' | 'CRITICAL' | 'MEDIUM';
  people: number;
}

const REGIONAL_DISTRIBUTION: RegionData[] = [
  {
    district: 'Kanchipuram',
    count: 8,
    primaryDomain: 'Water Management',
    topChallenge: 'Seasonal Drinking Water Scarcity in Hamlet Clusters',
    severity: 'HIGH',
    people: 2400
  },
  {
    district: 'Thanjavur',
    count: 11,
    primaryDomain: 'Agriculture',
    topChallenge: 'Pest Infestation & Rice Blast in Cauvery Delta',
    severity: 'HIGH',
    people: 8500
  },
  {
    district: 'Villupuram',
    count: 6,
    primaryDomain: 'Healthcare',
    topChallenge: 'Rural Postnatal Healthcare & Immunization Tracking',
    severity: 'CRITICAL',
    people: 3800
  },
  {
    district: 'Cuddalore',
    count: 5,
    primaryDomain: 'Public Safety',
    topChallenge: 'Hyperlocal Flash Flood Early River Telemetry',
    severity: 'CRITICAL',
    people: 16000
  },
  {
    district: 'Chennai Suburbs',
    count: 12,
    primaryDomain: 'Environment',
    topChallenge: 'Campus Food Waste & Anaerobic Digester Optimization',
    severity: 'MEDIUM',
    people: 42000
  },
  {
    district: 'Dharmapuri',
    count: 5,
    primaryDomain: 'Clean Energy',
    topChallenge: 'Off-Grid Solar Micro-Cold Storage for Tomatoes',
    severity: 'HIGH',
    people: 5200
  }
];

export function RegionalProblemMap() {
  const [selectedRegion, setSelectedRegion] = useState<RegionData>(REGIONAL_DISTRIBUTION[0]);

  return (
    <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
        <div>
          <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-rose-400" />
            Regional Societal Problem Hotspot Map (Tamil Nadu)
          </h3>
          <p className="text-xs text-slate-400">
            Real-time geospatial clustering of crowdsourced community challenges
          </p>
        </div>

        <span className="text-[10px] font-mono text-blue-400 bg-blue-500/10 px-2 py-1 rounded-lg border border-blue-500/20">
          6 Active District Clusters
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* District list selector */}
        <div className="lg:col-span-5 space-y-2 max-h-72 overflow-y-auto pr-1">
          {REGIONAL_DISTRIBUTION.map((reg) => {
            const isSelected = selectedRegion.district === reg.district;

            return (
              <button
                key={reg.district}
                onClick={() => setSelectedRegion(reg)}
                className={`w-full p-3 rounded-xl text-left border transition-all flex items-center justify-between ${
                  isSelected
                    ? 'bg-blue-600/15 border-blue-500/40 shadow-sm'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-200">{reg.district}</span>
                    <span className={`text-[9px] px-1.5 py-0.2 rounded font-mono font-medium ${
                      reg.severity === 'CRITICAL' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    }`}>
                      {reg.severity}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 truncate mt-0.5">{reg.topChallenge}</p>
                </div>

                <div className="text-right pl-3 shrink-0">
                  <span className="text-xs font-bold text-blue-400 font-mono">{reg.count}</span>
                  <span className="text-[10px] text-slate-500 block">issues</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Hotspot Display */}
        <div className="lg:col-span-7 rounded-xl bg-slate-950/80 border border-slate-800 p-4 flex flex-col justify-between space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[10px] text-slate-500 uppercase font-mono font-bold">Selected Hotspot</span>
              <h4 className="text-base font-bold text-slate-100 mt-0.5">{selectedRegion.district} District</h4>
              <p className="text-xs text-blue-400 font-medium">{selectedRegion.primaryDomain}</p>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-right">
              <span className="text-[10px] text-slate-400 font-mono block">Impact Reach</span>
              <span className="text-sm font-bold text-emerald-400 font-mono">
                {selectedRegion.people.toLocaleString('en-IN')} Citizens
              </span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800/90 space-y-1.5">
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Priority Challenge</span>
            <p className="text-xs font-semibold text-slate-200">{selectedRegion.topChallenge}</p>
            <p className="text-[11px] text-slate-400">
              Active engineering teams and local panchayat coordinators engaged.
            </p>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
            <span className="text-[11px] text-slate-400">
              {selectedRegion.count} verified societal challenges in this district.
            </span>

            <Link
              href="/challenges"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300"
            >
              <span>Explore Marketplace</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
