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
  { week: 'Wk 1', applied: 45, shortlisted: 8, hired: 2 },
  { week: 'Wk 2', applied: 62, shortlisted: 11, hired: 3 },
  { week: 'Wk 3', applied: 38, shortlisted: 6, hired: 1 },
  { week: 'Wk 4', applied: 71, shortlisted: 14, hired: 4 },
  { week: 'Wk 5', applied: 55, shortlisted: 9, hired: 3 },
  { week: 'Wk 6', applied: 48, shortlisted: 7, hired: 2 },
  { week: 'Wk 7', applied: 83, shortlisted: 18, hired: 5 },
  { week: 'Wk 8', applied: 66, shortlisted: 12, hired: 3 },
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
      <div className="bg-card border border-border rounded-lg shadow-card-md p-3 text-sm">
        <p className="font-600 text-foreground mb-1">{label}</p>
        {payload.map((p) => (
          <p key={`ptip-${p.name}`} className="text-xs" style={{ color: p.color }}>
            {p.name}: <span className="font-700">{p.value}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function PipelineChartInner() {
  return (
    <ResponsiveContainer width="100%" height={140}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="gradApplied" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
            <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="gradShortlisted" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.3} />
            <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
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
        />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="applied"
          name="Applied"
          stroke="var(--primary)"
          fill="url(#gradApplied)"
          strokeWidth={2}
        />
        <Area
          type="monotone"
          dataKey="shortlisted"
          name="Shortlisted"
          stroke="var(--accent)"
          fill="url(#gradShortlisted)"
          strokeWidth={2}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
