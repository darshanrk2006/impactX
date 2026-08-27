'use client';

import React from 'react';
import { CapabilityGenome } from '@/types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';

interface GenomeComparisonChartProps {
  genome: CapabilityGenome;
}

export function GenomeComparisonChart({ genome }: GenomeComparisonChartProps) {
  const data = Object.keys(genome.required).map((dim) => ({
    dimension: dim,
    Required: genome.required[dim] || 0,
    Current: genome.current[dim] || 0,
    gap: Math.max(0, (genome.required[dim] || 0) - (genome.current[dim] || 0))
  }));

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis 
            dataKey="dimension" 
            tick={{ fill: '#94a3b8', fontSize: 10 }}
            interval={0}
            angle={-15}
            textAnchor="end"
          />
          <YAxis 
            domain={[0, 100]} 
            tick={{ fill: '#64748b', fontSize: 10 }} 
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#0f172a', 
              borderColor: '#334155', 
              borderRadius: '0.75rem',
              color: '#f8fafc',
              fontSize: '11px'
            }} 
          />
          <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
          <Bar dataKey="Required" fill="#6366f1" radius={[4, 4, 0, 0]} name="Project Requirement" />
          <Bar dataKey="Current" fill="#10b981" radius={[4, 4, 0, 0]} name="Current Team Level" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
