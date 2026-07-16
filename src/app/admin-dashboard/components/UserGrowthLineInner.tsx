'use client';

import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const data = [
  { week: 'Wk 1', seekers: 3840, employers: 124, recruiters: 18 },
  { week: 'Wk 2', seekers: 4210, employers: 148, recruiters: 22 },
  { week: 'Wk 3', seekers: 3680, employers: 112, recruiters: 15 },
  { week: 'Wk 4', seekers: 5120, employers: 187, recruiters: 31 },
  { week: 'Wk 5', seekers: 4780, employers: 162, recruiters: 27 },
  { week: 'Wk 6', seekers: 6340, employers: 214, recruiters: 38 },
  { week: 'Wk 7', seekers: 5890, employers: 198, recruiters: 34 },
  { week: 'Wk 8', seekers: 7120, employers: 241, recruiters: 44 },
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
    return (
      <div className="bg-card border border-border rounded-lg shadow-card-md p-3 text-xs">
        <p className="font-600 text-foreground mb-1">{label}</p>
        {payload.map((p) => (
          <p key={`ug-tip-${p.name}`} style={{ color: p.color }} className="mb-0.5">
            {p.name}:{' '}
            <span className="font-700 tabular-nums">{p.value.toLocaleString('en-IN')}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function UserGrowthLineInner() {
  return (
    <ResponsiveContainer width="100%" height={160}>
      <LineChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis
          dataKey="week"
          tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => `${(v / 1000).toFixed(1)}k`}
        />
        <Tooltip content={<CustomTooltip />} />
        <Line
          type="monotone"
          dataKey="seekers"
          name="Job Seekers"
          stroke="var(--primary)"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4 }}
        />
        <Line
          type="monotone"
          dataKey="employers"
          name="Employers"
          stroke="#10b981"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4 }}
        />
        <Line
          type="monotone"
          dataKey="recruiters"
          name="Recruiters"
          stroke="var(--accent)"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
