'use client';

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const data = [
  { day: 'Mon', posts: 1240 },
  { day: 'Tue', posts: 1580 },
  { day: 'Wed', posts: 1320 },
  { day: 'Thu', posts: 1890 },
  { day: 'Fri', posts: 2140 },
  { day: 'Sat', posts: 840 },
  { day: 'Sun', posts: 620 },
];

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg shadow-card-md p-2 text-xs">
        <p className="font-600 text-foreground">{label}</p>
        <p className="text-primary font-700">{payload[0].value.toLocaleString('en-IN')} posts</p>
      </div>
    );
  }
  return null;
};

export default function StateBarChartInner() {
  return (
    <ResponsiveContainer width="100%" height={100}>
      <BarChart data={data} barSize={16}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis
          dataKey="day"
          tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis hide />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="posts" fill="var(--primary)" radius={[3, 3, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
