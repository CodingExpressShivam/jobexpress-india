'use client';

import React from 'react';
import dynamic from 'next/dynamic';

const PipelineChart = dynamic(() => import('./PipelineChartInner'), { ssr: false });

const stages = [
  { id: 'stage-applied', label: 'Applied', count: 342, color: 'bg-slate-400', pct: 100 },
  { id: 'stage-screening', label: 'Screening', count: 198, color: 'bg-blue-500', pct: 57.9 },
  { id: 'stage-shortlisted', label: 'Shortlisted', count: 47, color: 'bg-violet-500', pct: 13.7 },
  { id: 'stage-interview', label: 'Interview', count: 28, color: 'bg-amber-500', pct: 8.2 },
  { id: 'stage-offered', label: 'Offered', count: 9, color: 'bg-emerald-500', pct: 2.6 },
  { id: 'stage-hired', label: 'Hired', count: 22, color: 'bg-green-600', pct: 6.4 },
];

export default function CandidatePipeline() {
  return (
    <div className="bg-card rounded-xl border shadow-card p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-base font-700 text-foreground">Candidate Pipeline</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            All open roles combined — last 90 days
          </p>
        </div>
        <select className="text-xs border border-border rounded-lg px-2.5 py-1.5 text-muted-foreground bg-card focus:outline-none focus:ring-2 focus:ring-ring">
          <option>All Roles</option>
          <option>Senior React Developer</option>
          <option>Backend Engineer</option>
          <option>DevOps Engineer</option>
        </select>
      </div>
      {/* Funnel Bars */}
      <div className="space-y-2.5 mb-5">
        {stages?.map((stage) => (
          <div key={stage?.id} className="flex items-center gap-3">
            <p className="text-xs font-500 text-muted-foreground w-20 text-right flex-shrink-0">
              {stage?.label}
            </p>
            <div className="flex-1 h-6 bg-muted rounded-md overflow-hidden relative">
              <div
                className={`h-full ${stage?.color} rounded-md transition-all duration-500`}
                style={{ width: `${stage?.pct}%` }}
              />
              <span className="absolute inset-0 flex items-center pl-2.5 text-[11px] font-700 text-white">
                {stage?.count}
              </span>
            </div>
            <p className="text-xs font-600 text-muted-foreground w-10 text-right tabular-nums">
              {stage?.pct?.toFixed(1)}%
            </p>
          </div>
        ))}
      </div>
      {/* Chart */}
      <PipelineChart />
    </div>
  );
}
