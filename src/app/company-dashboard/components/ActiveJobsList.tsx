'use client';

import React from 'react';
import StatusBadge from '@/components/ui/StatusBadge';
import { Users, Eye, MoreHorizontal, AlertCircle } from 'lucide-react';

const jobs = [
  {
    id: 'job-001',
    title: 'Senior React Developer',
    department: 'Engineering',
    applicants: 124,
    views: 892,
    daysLeft: 12,
    status: 'active' as const,
    urgency: false,
  },
  {
    id: 'job-002',
    title: 'Backend Engineer (Node.js)',
    department: 'Engineering',
    applicants: 87,
    views: 654,
    daysLeft: 5,
    status: 'active' as const,
    urgency: true,
  },
  {
    id: 'job-003',
    title: 'DevOps Engineer',
    department: 'Infrastructure',
    applicants: 63,
    views: 441,
    daysLeft: 18,
    status: 'active' as const,
    urgency: false,
  },
  {
    id: 'job-004',
    title: 'Product Designer (UI/UX)',
    department: 'Design',
    applicants: 42,
    views: 378,
    daysLeft: 3,
    status: 'active' as const,
    urgency: true,
  },
  {
    id: 'job-005',
    title: 'Data Analyst',
    department: 'Analytics',
    applicants: 26,
    views: 215,
    daysLeft: 22,
    status: 'paused' as const,
    urgency: false,
  },
];

export default function ActiveJobsList() {
  return (
    <div className="bg-card rounded-xl border shadow-card p-5 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-700 text-foreground">Active Jobs</h2>
        <button className="text-xs text-primary font-600 hover:underline">Manage All</button>
      </div>

      <div className="flex-1 space-y-2.5">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="border border-border rounded-lg p-3 hover:border-primary/30 hover:shadow-card transition-all duration-200"
          >
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <p className="font-600 text-foreground text-sm truncate">{job.title}</p>
                  {job.urgency && (
                    <AlertCircle
                      size={13}
                      className="text-danger flex-shrink-0"
                      aria-label="Expiring soon"
                    />
                  )}
                </div>
                <p className="text-xs text-muted-foreground">{job.department}</p>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <StatusBadge variant={job.status} size="sm" />
                <button className="text-muted-foreground hover:text-foreground p-0.5">
                  <MoreHorizontal size={14} />
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Users size={11} />
                {job.applicants} applicants
              </span>
              <span className="flex items-center gap-1">
                <Eye size={11} />
                {job.views} views
              </span>
              <span
                className={`font-600 ${job.daysLeft <= 5 ? 'text-danger' : 'text-muted-foreground'}`}
              >
                {job.daysLeft}d left
              </span>
            </div>
          </div>
        ))}
      </div>

      <button className="mt-4 w-full text-xs text-primary font-600 py-2 border border-primary/30 rounded-lg hover:bg-primary/5 transition-colors">
        + Post New Job
      </button>
    </div>
  );
}
