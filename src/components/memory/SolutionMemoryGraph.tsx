'use client';

import React, { useState } from 'react';
import { Problem } from '@/types';
import { buildSolutionMemoryGraph, MemoryGraphNode } from '@/lib/similarity';
import { 
  Network, 
  AlertOctagon, 
  CheckCircle2, 
  Archive, 
  FileCode, 
  Lightbulb, 
  Layers, 
  ArrowRight,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import Link from 'next/link';

interface SolutionMemoryGraphProps {
  problem: Problem;
}

export function SolutionMemoryGraph({ problem }: SolutionMemoryGraphProps) {
  const graphData = buildSolutionMemoryGraph(problem);
  const [selectedNode, setSelectedNode] = useState<MemoryGraphNode | null>(graphData.nodes[1] || graphData.nodes[0]);

  const getNodeIcon = (type: string) => {
    switch (type) {
      case 'CURRENT_PROBLEM':
        return <Layers className="w-5 h-5 text-blue-400" />;
      case 'FAILED_ATTEMPT':
        return <AlertOctagon className="w-5 h-5 text-rose-400" />;
      case 'PILOT_COMPLETED':
        return <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
      case 'ABANDONED_HERITAGE':
        return <Archive className="w-5 h-5 text-amber-400" />;
      default:
        return <Network className="w-5 h-5 text-purple-400" />;
    }
  };

  const getNodeColor = (type: string, isSelected: boolean) => {
    if (isSelected) {
      return 'border-blue-500 bg-blue-950/40 ring-2 ring-blue-500/40 shadow-lg';
    }
    switch (type) {
      case 'CURRENT_PROBLEM':
        return 'border-blue-500/40 bg-slate-900/90 hover:border-blue-500';
      case 'FAILED_ATTEMPT':
        return 'border-rose-500/40 bg-slate-900/90 hover:border-rose-500';
      case 'PILOT_COMPLETED':
        return 'border-emerald-500/40 bg-slate-900/90 hover:border-emerald-500';
      case 'ABANDONED_HERITAGE':
        return 'border-amber-500/40 bg-slate-900/90 hover:border-amber-500';
      default:
        return 'border-slate-800 bg-slate-900/90 hover:border-slate-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Graph Visual Explorer */}
      <div className="rounded-2xl bg-slate-950 border border-slate-800 p-5 sm:p-6 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-6">
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Network className="w-4 h-4 text-purple-400" />
              Interactive Solution Memory Topology
            </h3>
            <p className="text-xs text-slate-400">
              Cross-referencing historical problem attempts, failure post-mortems, and reusable assets
            </p>
          </div>

          <div className="flex items-center gap-2 text-[10px]">
            <span className="flex items-center gap-1 text-rose-400">
              <span className="w-2 h-2 rounded-full bg-rose-500" /> Failed Attempt
            </span>
            <span className="flex items-center gap-1 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500" /> Pilot Completed
            </span>
            <span className="flex items-center gap-1 text-amber-400">
              <span className="w-2 h-2 rounded-full bg-amber-500" /> Abandoned (Vault)
            </span>
          </div>
        </div>

        {/* Tree Flow Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {/* Column 1: Current Problem */}
          <div className="space-y-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              01. Submitted Problem
            </span>
            {graphData.nodes.filter(n => n.type === 'CURRENT_PROBLEM').map((node) => (
              <div
                key={node.id}
                onClick={() => setSelectedNode(node)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer ${getNodeColor(node.type, selectedNode?.id === node.id)}`}
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-blue-500/10 shrink-0">
                    {getNodeIcon(node.type)}
                  </div>
                  <div>
                    <span className="text-[10px] text-blue-400 font-mono font-semibold">Active Anchor</span>
                    <h4 className="text-xs font-bold text-slate-100 mt-0.5">{node.label}</h4>
                    <p className="text-[11px] text-slate-400 mt-1">{node.details}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Column 2: Similar Historical Problems */}
          <div className="space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              02. Semantic Similarities
            </span>
            {graphData.nodes.filter(n => n.type === 'SIMILAR_PROBLEM').map((node) => (
              <div
                key={node.id}
                onClick={() => setSelectedNode(node)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${getNodeColor(node.type, selectedNode?.id === node.id)}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 font-mono">
                    {node.similarityScore}% Match
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                </div>
                <h4 className="text-xs font-bold text-slate-200 mt-2 line-clamp-1">{node.label}</h4>
                <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-2">{node.details}</p>
              </div>
            ))}
          </div>

          {/* Column 3: Outcomes & Autopsy */}
          <div className="space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              03. Historical Outcomes & Lessons
            </span>
            {graphData.nodes.filter(n => ['FAILED_ATTEMPT', 'PILOT_COMPLETED', 'ABANDONED_HERITAGE'].includes(n.type)).map((node) => (
              <div
                key={node.id}
                onClick={() => setSelectedNode(node)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${getNodeColor(node.type, selectedNode?.id === node.id)}`}
              >
                <div className="flex items-center gap-2">
                  {getNodeIcon(node.type)}
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-300">
                    {node.type.replace('_', ' ')}
                  </span>
                </div>
                <p className="text-xs font-medium text-slate-200 mt-1.5">{node.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detail Inspection Drawer / Card for Selected Node */}
      {selectedNode && (
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 sm:p-6 shadow-xl">
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] px-2 py-0.5 rounded font-mono font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                  {selectedNode.type}
                </span>
                {selectedNode.similarityScore && (
                  <span className="text-[10px] text-purple-400 font-mono font-bold">
                    {selectedNode.similarityScore}% Similarity
                  </span>
                )}
              </div>
              <h3 className="text-sm font-bold text-slate-100">{selectedNode.label}</h3>
              <p className="text-xs text-slate-400 mt-0.5">{selectedNode.details}</p>
            </div>

            {selectedNode.type === 'ABANDONED_HERITAGE' && (
              <Link
                href="/continuity-vault"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-semibold shrink-0 transition-colors"
              >
                <Archive className="w-3.5 h-3.5" />
                <span>Adopt in Vault</span>
              </Link>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
            {/* Left: Lessons Learned */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                Key Post-Mortem Insights
              </span>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {selectedNode.lessons ? (
                  selectedNode.lessons.map((les, i) => (
                    <li key={i} className="flex items-start gap-2 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80">
                      <span className="text-amber-400 font-bold">•</span>
                      <span>{les}</span>
                    </li>
                  ))
                ) : (
                  <li className="text-slate-400 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80">
                    Click through the historical attempt nodes above to inspect failure autopsies and lessons.
                  </li>
                )}
              </ul>
            </div>

            {/* Right: Reusable Assets */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 flex items-center gap-1.5">
                <FileCode className="w-3.5 h-3.5 text-blue-400" />
                Reusable Heritage Assets
              </span>
              <div className="space-y-1.5">
                {selectedNode.reusableAssets ? (
                  selectedNode.reusableAssets.map((asset, i) => (
                    <div key={i} className="flex items-center justify-between bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80 text-xs">
                      <span className="text-slate-200 truncate">{asset}</span>
                      <span className="text-[10px] text-blue-400 font-mono shrink-0 ml-2">Available</span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-500 p-2.5">No direct asset attachments on this node.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
