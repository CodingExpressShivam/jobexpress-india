'use client';

import React from 'react';
import dynamic from 'next/dynamic';

const UserGrowthLineInner = dynamic(() => import('./UserGrowthLineInner'), { ssr: false });

export default function AdminUserGrowthChart() {
  return (
    <div className="bg-card rounded-xl border shadow-card p-5 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-700 text-foreground">User Growth</h2>
          <p className="text-xs text-muted-foreground mt-0.5">New registrations — last 8 weeks</p>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-2xl font-800 text-foreground tabular-nums">3,84,219</span>
          <span className="text-xs text-success font-600">+12.1% this month</span>
        </div>
      </div>
      {/* Role breakdown */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          {
            id: 'ug-seekers',
            label: 'Job Seekers',
            value: '3,21,847',
            color: 'bg-primary/10 text-primary',
          },
          {
            id: 'ug-employers',
            label: 'Employers',
            value: '58,204',
            color: 'bg-emerald-50 text-emerald-700',
          },
          {
            id: 'ug-recruiters',
            label: 'Recruiters',
            value: '4,168',
            color: 'bg-violet-50 text-violet-700',
          },
        ]?.map((item) => (
          <div key={item?.id} className={`rounded-lg p-2 text-center ${item?.color}`}>
            <p className="text-xs font-700 tabular-nums">{item?.value}</p>
            <p className="text-[10px] font-500 mt-0.5 leading-tight">{item?.label}</p>
          </div>
        ))}
      </div>
      <div className="flex-1">
        <UserGrowthLineInner />
      </div>
    </div>
  );
}
