'use client';

import React from 'react';
import dynamic from 'next/dynamic';

const StateBarChartInner = dynamic(() => import('./StateBarChartInner'), { ssr: false });

const topStates = [
  { id: 'state-ka', name: 'Karnataka', jobs: 6842, seekers: 84200, color: 'bg-primary' },
  { id: 'state-mh', name: 'Maharashtra', jobs: 5914, seekers: 72100, color: 'bg-violet-500' },
  { id: 'state-tn', name: 'Tamil Nadu', jobs: 4231, seekers: 58400, color: 'bg-teal-500' },
  { id: 'state-dl', name: 'Delhi NCR', jobs: 3987, seekers: 51200, color: 'bg-amber-500' },
  { id: 'state-ts', name: 'Telangana', jobs: 3412, seekers: 44800, color: 'bg-emerald-500' },
];

export default function AdminStateSummary() {
  const maxJobs = topStates?.[0]?.jobs;

  return (
    <div className="bg-card rounded-xl border shadow-card p-5 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-700 text-foreground">Jobs by State</h2>
          <p className="text-xs text-muted-foreground mt-0.5">Top 5 states by active postings</p>
        </div>
      </div>
      {/* State bars */}
      <div className="space-y-3 mb-5">
        {topStates?.map((state) => (
          <div key={state?.id}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-600 text-foreground">{state?.name}</span>
              <span className="text-xs font-700 text-foreground tabular-nums">
                {state?.jobs?.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className={`h-full ${state?.color} rounded-full transition-all duration-500`}
                style={{ width: `${(state?.jobs / maxJobs) * 100}%` }}
              />
            </div>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              {state?.seekers?.toLocaleString('en-IN')} seekers
            </p>
          </div>
        ))}
      </div>
      {/* Mini chart */}
      <div className="flex-1">
        <p className="text-xs font-600 text-muted-foreground uppercase tracking-wider mb-2">
          Weekly Job Posts Trend
        </p>
        <StateBarChartInner />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="bg-muted/50 rounded-lg p-2.5 text-center">
          <p className="text-base font-800 text-foreground tabular-nums">28</p>
          <p className="text-[11px] text-muted-foreground">States covered</p>
        </div>
        <div className="bg-muted/50 rounded-lg p-2.5 text-center">
          <p className="text-base font-800 text-foreground tabular-nums">412</p>
          <p className="text-[11px] text-muted-foreground">Cities active</p>
        </div>
      </div>
    </div>
  );
}
