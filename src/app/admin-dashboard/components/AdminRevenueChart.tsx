'use client';

import React from 'react';
import dynamic from 'next/dynamic';

const RevenueAreaChartInner = dynamic(() => import('./RevenueAreaChartInner'), { ssr: false });

export default function AdminRevenueChart() {
  return (
    <div className="bg-card rounded-xl border shadow-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-700 text-foreground">Platform Revenue Trend</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Weekly MRR — last 12 weeks (₹ in Lakhs)
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-primary inline-block" />
              Employer Plans
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-accent inline-block" />
              Premium Seekers
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
              Featured Jobs
            </span>
          </div>
        </div>
      </div>
      <RevenueAreaChartInner />
    </div>
  );
}
