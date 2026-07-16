'use client';

import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const data = [
  { week: '28 Apr', employer: 18.2, seeker: 4.1, featured: 2.8 },
  { week: '05 May', employer: 21.4, seeker: 4.8, featured: 3.2 },
  { week: '12 May', employer: 19.8, seeker: 5.1, featured: 2.9 },
  { week: '19 May', employer: 24.3, seeker: 5.6, featured: 3.8 },
  { week: '26 May', employer: 22.1, seeker: 5.2, featured: 3.5 },
  { week: '02 Jun', employer: 27.6, seeker: 6.3, featured: 4.1 },
  { week: '09 Jun', employer: 25.4, seeker: 6.8, featured: 3.9 },
  { week: '16 Jun', employer: 29.8, seeker: 7.2, featured: 4.6 },
  { week: '23 Jun', employer: 31.2, seeker: 7.8, featured: 5.1 },
  { week: '30 Jun', employer: 28.9, seeker: 7.1, featured: 4.4 },
  { week: '07 Jul', employer: 34.5, seeker: 8.4, featured: 5.8 },
  { week: '14 Jul', employer: 32.8, seeker: 8.1, featured: 5.3 },
];

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}) => {
  if (active && payload && payload.length) {
    const total = payload.reduce((s, p) => s + p.value, 0);
    return (
      <div className="bg-card border border-border rounded-lg shadow-card-md p-3 text-sm min-w-[160px]">
        <p className="font-600 text-foreground mb-2">{label}</p>
        {payload.map((p) => (
          <div
            key={`rev-tip-${p.name}`}
            className="flex items-center justify-between gap-4 text-xs mb-1"
          >
            <span style={{ color: p.color }} className="font-500">
              {p.name}
            </span>
            <span className="font-700 text-foreground tabular-nums">₹{p.value}L</span>
          </div>
        ))}
        <div className="border-t border-border mt-1.5 pt-1.5 flex items-center justify-between text-xs">
          <span className="text-muted-foreground font-500">Total</span>
          <span className="font-700 text-foreground tabular-nums">₹{total.toFixed(1)}L</span>
        </div>
      </div>
    );
  }
  return null;
};

export default function RevenueAreaChartInner() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="gradEmployer" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.25} />
            <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="gradSeeker" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.25} />
            <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="gradFeatured" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis
          dataKey="week"
          tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => `₹${v}L`}
        />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="employer"
          name="Employer Plans"
          stroke="var(--primary)"
          fill="url(#gradEmployer)"
          strokeWidth={2}
          dot={false}
        />
        <Area
          type="monotone"
          dataKey="seeker"
          name="Premium Seekers"
          stroke="var(--accent)"
          fill="url(#gradSeeker)"
          strokeWidth={2}
          dot={false}
        />
        <Area
          type="monotone"
          dataKey="featured"
          name="Featured Jobs"
          stroke="#10b981"
          fill="url(#gradFeatured)"
          strokeWidth={2}
          dot={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
