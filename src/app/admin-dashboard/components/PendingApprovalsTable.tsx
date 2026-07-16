'use client';

import React, { useState } from 'react';
import StatusBadge from '@/components/ui/StatusBadge';
import { CheckCircle, XCircle, Eye, AlertCircle, Clock } from 'lucide-react';
import { toast } from 'sonner';

type ApprovalStatus = 'pending' | 'approved' | 'rejected';

interface PendingJob {
  id: string;
  title: string;
  company: string;
  companyVerified: boolean;
  location: string;
  category: string;
  salary: string;
  submittedAt: string;
  submittedBy: string;
  hoursAgo: number;
  status: ApprovalStatus;
  flagged: boolean;
}

const initialJobs: PendingJob[] = [
  {
    id: 'pj-001',
    title: 'Senior Java Developer',
    company: 'Wipro Technologies',
    companyVerified: true,
    location: 'Hyderabad',
    category: 'Engineering',
    salary: '15–22 LPA',
    submittedAt: '16 Jul, 10:42 AM',
    submittedBy: 'hr@wipro.com',
    hoursAgo: 1,
    status: 'pending',
    flagged: false,
  },
  {
    id: 'pj-002',
    title: 'Digital Marketing Manager',
    company: 'Zomato',
    companyVerified: true,
    location: 'Gurgaon',
    category: 'Marketing',
    salary: '12–18 LPA',
    submittedAt: '16 Jul, 09:15 AM',
    submittedBy: 'talent@zomato.com',
    hoursAgo: 3,
    status: 'pending',
    flagged: false,
  },
  {
    id: 'pj-003',
    title: 'Work From Home Data Entry',
    company: 'FastJobs99',
    companyVerified: false,
    location: 'Remote',
    category: 'Data Entry',
    salary: '₹500/day',
    submittedAt: '16 Jul, 08:30 AM',
    submittedBy: 'admin@fastjobs99.xyz',
    hoursAgo: 4,
    status: 'pending',
    flagged: true,
  },
  {
    id: 'pj-004',
    title: 'Cloud Architect',
    company: 'HCL Technologies',
    companyVerified: true,
    location: 'Noida',
    category: 'Engineering',
    salary: '28–40 LPA',
    submittedAt: '15 Jul, 06:00 PM',
    submittedBy: 'recruit@hcl.com',
    hoursAgo: 18,
    status: 'pending',
    flagged: false,
  },
  {
    id: 'pj-005',
    title: 'CA / Finance Analyst',
    company: 'HDFC Bank',
    companyVerified: true,
    location: 'Mumbai',
    category: 'Finance',
    salary: '10–16 LPA',
    submittedAt: '15 Jul, 04:20 PM',
    submittedBy: 'hr@hdfcbank.com',
    hoursAgo: 20,
    status: 'pending',
    flagged: false,
  },
  {
    id: 'pj-006',
    title: 'Easy Money Online Jobs',
    company: 'QuickEarnIndia',
    companyVerified: false,
    location: 'Remote',
    category: 'Other',
    salary: '₹2000/hr',
    submittedAt: '15 Jul, 02:00 PM',
    submittedBy: 'post@quickearn.in',
    hoursAgo: 22,
    status: 'pending',
    flagged: true,
  },
  {
    id: 'pj-007',
    title: 'Product Manager',
    company: 'Ola Electric',
    companyVerified: true,
    location: 'Bengaluru',
    category: 'Product',
    salary: '25–38 LPA',
    submittedAt: '15 Jul, 11:00 AM',
    submittedBy: 'hiring@olaelectric.com',
    hoursAgo: 25,
    status: 'pending',
    flagged: false,
  },
];

export default function PendingApprovalsTable() {
  const [jobs, setJobs] = useState<PendingJob[]>(initialJobs);
  const [filter, setFilter] = useState<'all' | 'flagged'>('all');

  const displayed = filter === 'flagged' ? jobs.filter((j) => j.flagged) : jobs;

  const approve = (id: string, title: string) => {
    setJobs((prev) => prev.map((j) => (j.id === id ? { ...j, status: 'approved' } : j)));
    // Backend: PATCH /api/admin/jobs/:id/approve
    toast.success(`"${title}" approved and published`);
  };

  const reject = (id: string, title: string) => {
    setJobs((prev) => prev.map((j) => (j.id === id ? { ...j, status: 'rejected' } : j)));
    // Backend: PATCH /api/admin/jobs/:id/reject
    toast.error(`"${title}" rejected`);
  };

  return (
    <div className="bg-card rounded-xl border shadow-card overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <div>
          <h2 className="text-base font-700 text-foreground">Pending Job Approvals</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            {jobs.filter((j) => j.status === 'pending').length} awaiting review ·{' '}
            <span className="text-danger font-600">
              {jobs.filter((j) => j.flagged).length} flagged
            </span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`text-xs px-3 py-1.5 rounded-lg font-600 transition-colors ${filter === 'all' ? 'bg-primary text-white' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`}
          >
            All ({jobs.length})
          </button>
          <button
            onClick={() => setFilter('flagged')}
            className={`text-xs px-3 py-1.5 rounded-lg font-600 transition-colors flex items-center gap-1 ${filter === 'flagged' ? 'bg-danger text-white' : 'bg-red-50 text-danger hover:bg-red-100'}`}
          >
            <AlertCircle size={12} />
            Flagged ({jobs.filter((j) => j.flagged).length})
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted/50 border-b border-border">
              <th className="px-5 py-3 text-left text-xs font-600 text-muted-foreground uppercase tracking-wider">
                Job / Company
              </th>
              <th className="px-3 py-3 text-left text-xs font-600 text-muted-foreground uppercase tracking-wider">
                Category
              </th>
              <th className="px-3 py-3 text-left text-xs font-600 text-muted-foreground uppercase tracking-wider">
                Location
              </th>
              <th className="px-3 py-3 text-left text-xs font-600 text-muted-foreground uppercase tracking-wider">
                Salary
              </th>
              <th className="px-3 py-3 text-left text-xs font-600 text-muted-foreground uppercase tracking-wider">
                Submitted
              </th>
              <th className="px-3 py-3 text-left text-xs font-600 text-muted-foreground uppercase tracking-wider">
                Status
              </th>
              <th className="px-3 py-3 text-right text-xs font-600 text-muted-foreground uppercase tracking-wider pr-5">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {displayed.map((job, idx) => (
              <tr
                key={job.id}
                className={`border-b border-border/50 transition-colors ${job.flagged ? 'bg-red-50/50 hover:bg-red-50' : idx % 2 === 0 ? 'hover:bg-muted/40' : 'bg-muted/20 hover:bg-muted/40'}`}
              >
                <td className="px-5 py-3">
                  <div className="flex items-start gap-2">
                    {job.flagged && (
                      <AlertCircle size={14} className="text-danger flex-shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="font-600 text-foreground text-sm leading-tight">{job.title}</p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <p className="text-xs text-muted-foreground">{job.company}</p>
                        {job.companyVerified ? (
                          <span className="text-[10px] text-success font-600 flex items-center gap-0.5">
                            <CheckCircle size={10} /> Verified
                          </span>
                        ) : (
                          <span className="text-[10px] text-danger font-600 flex items-center gap-0.5">
                            <XCircle size={10} /> Unverified
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-3">
                  <span className="text-xs bg-secondary text-secondary-foreground px-2 py-0.5 rounded font-500">
                    {job.category}
                  </span>
                </td>
                <td className="px-3 py-3 text-sm text-muted-foreground whitespace-nowrap">
                  {job.location}
                </td>
                <td className="px-3 py-3 text-sm font-600 text-foreground tabular-nums whitespace-nowrap">
                  {job.salary}
                </td>
                <td className="px-3 py-3">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock size={11} />
                    <span className={job.hoursAgo > 12 ? 'text-danger font-600' : ''}>
                      {job.hoursAgo}h ago
                    </span>
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-0.5 truncate max-w-[120px]">
                    {job.submittedBy}
                  </p>
                </td>
                <td className="px-3 py-3">
                  <StatusBadge
                    variant={
                      job.status === 'pending'
                        ? 'pending'
                        : job.status === 'approved'
                          ? 'approved'
                          : 'rejected'
                    }
                    size="sm"
                  />
                </td>
                <td className="px-3 py-3 pr-5">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      title="Preview job"
                      className="p-1.5 rounded-md hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Eye size={15} />
                    </button>
                    {job.status === 'pending' && (
                      <>
                        <button
                          onClick={() => approve(job.id, job.title)}
                          title="Approve job"
                          className="p-1.5 rounded-md hover:bg-emerald-50 text-muted-foreground hover:text-success transition-colors"
                        >
                          <CheckCircle size={15} />
                        </button>
                        <button
                          onClick={() => reject(job.id, job.title)}
                          title="Reject job"
                          className="p-1.5 rounded-md hover:bg-red-50 text-muted-foreground hover:text-danger transition-colors"
                        >
                          <XCircle size={15} />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between px-5 py-3 border-t border-border">
        <p className="text-xs text-muted-foreground">
          Showing {displayed.length} of {jobs.length} pending jobs
        </p>
        <button className="text-xs text-primary font-600 hover:underline">View Full Queue</button>
      </div>
    </div>
  );
}
