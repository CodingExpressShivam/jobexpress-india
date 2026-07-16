'use client';

import React, { useState } from 'react';
import { ShieldCheck, TrendingUp, TrendingDown, Crown, ExternalLink } from 'lucide-react';

interface Employer {
  id: string;
  rank: number;
  name: string;
  industry: string;
  city: string;
  activeJobs: number;
  totalHires: number;
  planType: 'enterprise' | 'premium' | 'basic';
  revenue: string;
  trend: number;
  verified: boolean;
  initials: string;
  avatarColor: string;
}

const employers: Employer[] = [
  {
    id: 'emp-001',
    rank: 1,
    name: 'Infosys Limited',
    industry: 'IT Services',
    city: 'Bengaluru',
    activeJobs: 284,
    totalHires: 1240,
    planType: 'enterprise',
    revenue: '₹2.4L',
    trend: 18,
    verified: true,
    initials: 'IN',
    avatarColor: 'bg-blue-600',
  },
  {
    id: 'emp-002',
    rank: 2,
    name: 'Wipro Technologies',
    industry: 'IT Services',
    city: 'Bengaluru',
    activeJobs: 196,
    totalHires: 980,
    planType: 'enterprise',
    revenue: '₹1.9L',
    trend: 12,
    verified: true,
    initials: 'WT',
    avatarColor: 'bg-slate-700',
  },
  {
    id: 'emp-003',
    rank: 3,
    name: 'Flipkart',
    industry: 'E-Commerce',
    city: 'Bengaluru',
    activeJobs: 87,
    totalHires: 420,
    planType: 'premium',
    revenue: '₹84K',
    trend: 24,
    verified: true,
    initials: 'FL',
    avatarColor: 'bg-yellow-500',
  },
  {
    id: 'emp-004',
    rank: 4,
    name: 'Razorpay',
    industry: 'Fintech',
    city: 'Bengaluru',
    activeJobs: 62,
    totalHires: 310,
    planType: 'premium',
    revenue: '₹61K',
    trend: 31,
    verified: true,
    initials: 'RZ',
    avatarColor: 'bg-violet-600',
  },
  {
    id: 'emp-005',
    rank: 5,
    name: 'HCL Technologies',
    industry: 'IT Services',
    city: 'Noida',
    activeJobs: 148,
    totalHires: 740,
    planType: 'enterprise',
    revenue: '₹1.4L',
    trend: -4,
    verified: true,
    initials: 'HC',
    avatarColor: 'bg-teal-600',
  },
  {
    id: 'emp-006',
    rank: 6,
    name: 'Swiggy',
    industry: 'Food Tech',
    city: 'Bengaluru',
    activeJobs: 54,
    totalHires: 270,
    planType: 'premium',
    revenue: '₹52K',
    trend: 8,
    verified: true,
    initials: 'SW',
    avatarColor: 'bg-orange-500',
  },
  {
    id: 'emp-007',
    rank: 7,
    name: 'Ola Electric',
    industry: 'EV / Mobility',
    city: 'Bengaluru',
    activeJobs: 38,
    totalHires: 190,
    planType: 'basic',
    revenue: '₹18K',
    trend: 42,
    verified: true,
    initials: 'OE',
    avatarColor: 'bg-emerald-600',
  },
  {
    id: 'emp-008',
    rank: 8,
    name: 'HDFC Bank',
    industry: 'Banking & Finance',
    city: 'Mumbai',
    activeJobs: 112,
    totalHires: 560,
    planType: 'enterprise',
    revenue: '₹1.1L',
    trend: -2,
    verified: true,
    initials: 'HD',
    avatarColor: 'bg-red-600',
  },
];

const planBadge = {
  enterprise: 'bg-primary/10 text-primary border border-primary/20',
  premium: 'bg-amber-50 text-amber-700 border border-amber-200',
  basic: 'bg-slate-50 text-slate-600 border border-slate-200',
};

type SortKey = 'totalHires' | 'activeJobs' | 'revenue';

export default function TopEmployersLeaderboard() {
  const [sortBy, setSortBy] = useState<SortKey>('totalHires');

  const sorted = [...employers].sort((a, b) => {
    if (sortBy === 'activeJobs') return b.activeJobs - a.activeJobs;
    if (sortBy === 'revenue') return b.rank - a.rank; // rank already reflects revenue
    return b.totalHires - a.totalHires;
  });

  return (
    <div className="bg-card rounded-xl border shadow-card overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <div>
          <h2 className="text-base font-700 text-foreground">Top Employers</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            By platform revenue contribution — all time
          </p>
        </div>
        <div className="flex items-center gap-1">
          {(['totalHires', 'activeJobs', 'revenue'] as SortKey[]).map((key) => (
            <button
              key={`sort-${key}`}
              onClick={() => setSortBy(key)}
              className={`text-xs px-2.5 py-1 rounded-lg font-600 transition-colors ${sortBy === key ? 'bg-primary text-white' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`}
            >
              {key === 'totalHires' ? 'Hires' : key === 'activeJobs' ? 'Jobs' : 'Revenue'}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted/50 border-b border-border">
              <th className="px-5 py-3 text-left text-xs font-600 text-muted-foreground uppercase tracking-wider w-10">
                #
              </th>
              <th className="px-3 py-3 text-left text-xs font-600 text-muted-foreground uppercase tracking-wider">
                Employer
              </th>
              <th className="px-3 py-3 text-left text-xs font-600 text-muted-foreground uppercase tracking-wider">
                Plan
              </th>
              <th className="px-3 py-3 text-left text-xs font-600 text-muted-foreground uppercase tracking-wider">
                Active Jobs
              </th>
              <th className="px-3 py-3 text-left text-xs font-600 text-muted-foreground uppercase tracking-wider">
                Total Hires
              </th>
              <th className="px-3 py-3 text-left text-xs font-600 text-muted-foreground uppercase tracking-wider">
                Revenue
              </th>
              <th className="px-3 py-3 text-left text-xs font-600 text-muted-foreground uppercase tracking-wider">
                Trend
              </th>
              <th className="px-3 py-3 text-right text-xs font-600 text-muted-foreground uppercase tracking-wider pr-5">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((emp, idx) => (
              <tr
                key={emp.id}
                className={`border-b border-border/50 hover:bg-muted/40 transition-colors ${idx % 2 !== 0 ? 'bg-muted/20' : ''}`}
              >
                <td className="px-5 py-3">
                  {emp.rank <= 3 ? (
                    <Crown
                      size={16}
                      className={
                        emp.rank === 1
                          ? 'text-yellow-500'
                          : emp.rank === 2
                            ? 'text-slate-400'
                            : 'text-amber-600'
                      }
                    />
                  ) : (
                    <span className="text-sm font-600 text-muted-foreground tabular-nums">
                      {emp.rank}
                    </span>
                  )}
                </td>
                <td className="px-3 py-3">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-8 h-8 rounded-lg ${emp.avatarColor} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}
                    >
                      {emp.initials}
                    </div>
                    <div>
                      <div className="flex items-center gap-1">
                        <p className="font-600 text-foreground text-sm">{emp.name}</p>
                        {emp.verified && (
                          <ShieldCheck size={12} className="text-success flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-[11px] text-muted-foreground">
                        {emp.industry} · {emp.city}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-3">
                  <span
                    className={`text-[11px] font-600 px-2 py-0.5 rounded-full capitalize ${planBadge[emp.planType]}`}
                  >
                    {emp.planType}
                  </span>
                </td>
                <td className="px-3 py-3 text-sm font-600 text-foreground tabular-nums">
                  {emp.activeJobs}
                </td>
                <td className="px-3 py-3 text-sm font-600 text-foreground tabular-nums">
                  {emp.totalHires.toLocaleString('en-IN')}
                </td>
                <td className="px-3 py-3 text-sm font-700 text-foreground tabular-nums">
                  {emp.revenue}
                </td>
                <td className="px-3 py-3">
                  <div
                    className={`flex items-center gap-1 text-xs font-600 ${emp.trend >= 0 ? 'text-success' : 'text-danger'}`}
                  >
                    {emp.trend >= 0 ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
                    {Math.abs(emp.trend)}%
                  </div>
                </td>
                <td className="px-3 py-3 pr-5 text-right">
                  <button className="p-1.5 rounded-md hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors">
                    <ExternalLink size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between px-5 py-3 border-t border-border">
        <p className="text-xs text-muted-foreground">Showing top 8 of 58,204 employers</p>
        <button className="text-xs text-primary font-600 hover:underline">
          View All Employers
        </button>
      </div>
    </div>
  );
}
