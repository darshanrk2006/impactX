'use client';

import React from 'react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer,
  Tooltip
} from 'recharts';

interface ProblemDnaRadarProps {
  requiredCapabilities: Record<string, number>;
  currentCapabilities?: Record<string, number>;
}

export function ProblemDnaRadar({ requiredCapabilities, currentCapabilities }: ProblemDnaRadarProps) {
  const chartData = Object.keys(requiredCapabilities).map((key) => ({
    subject: key,
    required: requiredCapabilities[key] || 0,
    current: currentCapabilities ? (currentCapabilities[key] || 0) : undefined,
    fullMark: 100
  }));

  return (
    <div className="w-full h-72 flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="75%" data={chartData}>
          <PolarGrid stroke="#334155" strokeDasharray="3 3" />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: '#94a3b8', fontSize: 10 }} 
          />
          <PolarRadiusAxis 
            angle={30} 
            domain={[0, 100]} 
            tick={{ fill: '#64748b', fontSize: 9 }} 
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
          <Radar
            name="Required Level"
            dataKey="required"
            stroke="#818cf8"
            fill="#6366f1"
            fillOpacity={0.4}
          />
          {currentCapabilities && (
            <Radar
              name="Current Team Level"
              dataKey="current"
              stroke="#34d399"
              fill="#10b981"
              fillOpacity={0.45}
            />
          )}
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
