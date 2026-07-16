'use client';

import React, { useState } from 'react';
import StatusBadge from '@/components/ui/StatusBadge';
import { CheckCircle, XCircle, Calendar, Download, ChevronUp, ChevronDown } from 'lucide-react';
import { toast } from 'sonner';

type AppStatus = 'applied' | 'screening' | 'shortlisted' | 'interview' | 'offered' | 'rejected';

interface Applicant {
  id: string;
  name: string;
  role: string;
  atsScore: number;
  location: string;
  experience: string;
  education: string;
  appliedDate: string;
  status: AppStatus;
  initials: string;
  avatarColor: string;
}

const applicants: Applicant[] = [
  {
    id: 'app-001',
    name: 'Anjali Singh',
    role: 'Senior React Developer',
    atsScore: 91,
    location: 'Bengaluru',
    experience: '5 yrs',
    education: 'B.Tech IIT Delhi',
    appliedDate: '15 Jul',
    status: 'shortlisted',
    initials: 'AS',
    avatarColor: 'bg-violet-500',
  },
  {
    id: 'app-002',
    name: 'Karthik Rajan',
    role: 'Senior React Developer',
    atsScore: 87,
    location: 'Chennai',
    experience: '4 yrs',
    education: 'M.Tech NIT',
    appliedDate: '15 Jul',
    status: 'interview',
    initials: 'KR',
    avatarColor: 'bg-blue-500',
  },
  {
    id: 'app-003',
    name: 'Neha Gupta',
    role: 'Backend Engineer',
    atsScore: 83,
    location: 'Pune',
    experience: '3 yrs',
    education: 'B.Tech VIT',
    appliedDate: '14 Jul',
    status: 'screening',
    initials: 'NG',
    avatarColor: 'bg-pink-500',
  },
  {
    id: 'app-004',
    name: 'Vikram Nair',
    role: 'DevOps Engineer',
    atsScore: 78,
    location: 'Hyderabad',
    experience: '6 yrs',
    education: 'B.E. BITS Pilani',
    appliedDate: '14 Jul',
    status: 'applied',
    initials: 'VN',
    avatarColor: 'bg-teal-500',
  },
  {
    id: 'app-005',
    name: 'Deepa Krishnan',
    role: 'Senior React Developer',
    atsScore: 74,
    location: 'Mumbai',
    experience: '4 yrs',
    education: 'MCA Symbiosis',
    appliedDate: '13 Jul',
    status: 'shortlisted',
    initials: 'DK',
    avatarColor: 'bg-orange-500',
  },
  {
    id: 'app-006',
    name: 'Rohit Verma',
    role: 'Backend Engineer',
    atsScore: 69,
    location: 'Delhi NCR',
    experience: '2 yrs',
    education: 'B.Tech DTU',
    appliedDate: '13 Jul',
    status: 'applied',
    initials: 'RV',
    avatarColor: 'bg-slate-500',
  },
  {
    id: 'app-007',
    name: 'Sunita Patel',
    role: 'DevOps Engineer',
    atsScore: 88,
    location: 'Ahmedabad',
    experience: '5 yrs',
    education: 'B.E. NIT Surat',
    appliedDate: '12 Jul',
    status: 'offered',
    initials: 'SP',
    avatarColor: 'bg-emerald-500',
  },
  {
    id: 'app-008',
    name: 'Aditya Kumar',
    role: 'Senior React Developer',
    atsScore: 62,
    location: 'Bengaluru',
    experience: '3 yrs',
    education: 'B.Tech Manipal',
    appliedDate: '12 Jul',
    status: 'rejected',
    initials: 'AK',
    avatarColor: 'bg-red-400',
  },
];

export default function RecentApplicantsTable() {
  const [sortField, setSortField] = useState<'atsScore' | 'appliedDate'>('atsScore');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [statuses, setStatuses] = useState<Record<string, AppStatus>>(
    Object.fromEntries(applicants.map((a) => [a.id, a.status]))
  );

  const sorted = [...applicants].sort((a, b) => {
    if (sortField === 'atsScore') {
      return sortDir === 'desc' ? b.atsScore - a.atsScore : a.atsScore - b.atsScore;
    }
    return sortDir === 'desc'
      ? b.appliedDate.localeCompare(a.appliedDate)
      : a.appliedDate.localeCompare(b.appliedDate);
  });

  const toggleSort = (field: 'atsScore' | 'appliedDate') => {
    if (sortField === field) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else {
      setSortField(field);
      setSortDir('desc');
    }
  };

  const toggleRow = (id: string) => {
    setSelectedRows((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (selectedRows.size === applicants.length) setSelectedRows(new Set());
    else setSelectedRows(new Set(applicants.map((a) => a.id)));
  };

  const handleShortlist = (id: string, name: string) => {
    setStatuses((prev) => ({ ...prev, [id]: 'shortlisted' }));
    // Backend: PATCH /api/applications/:id { status: 'shortlisted' }
    toast.success(`${name} moved to Shortlisted`);
  };

  const handleReject = (id: string, name: string) => {
    setStatuses((prev) => ({ ...prev, [id]: 'rejected' }));
    // Backend: PATCH /api/applications/:id { status: 'rejected' }
    toast.error(`${name} marked as Rejected`);
  };

  const getAtsColor = (score: number) => {
    if (score >= 85) return 'text-success font-700';
    if (score >= 70) return 'text-warning font-700';
    return 'text-danger font-700';
  };

  const SortIcon = ({ field }: { field: 'atsScore' | 'appliedDate' }) => {
    if (sortField !== field) return <ChevronUp size={12} className="text-muted-foreground/40" />;
    return sortDir === 'desc' ? (
      <ChevronDown size={12} className="text-primary" />
    ) : (
      <ChevronUp size={12} className="text-primary" />
    );
  };

  return (
    <div className="bg-card rounded-xl border shadow-card overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <div>
          <h2 className="text-base font-700 text-foreground">Recent Applicants</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            {applicants.length} applications across all roles
          </p>
        </div>
        <div className="flex items-center gap-2">
          {selectedRows.size > 0 && (
            <span className="text-xs font-600 text-primary bg-primary/10 px-2.5 py-1 rounded-lg">
              {selectedRows.size} selected
            </span>
          )}
          <button className="text-xs text-muted-foreground hover:text-foreground font-500 border border-border rounded-lg px-3 py-1.5 transition-colors">
            Export CSV
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted/50 border-b border-border">
              <th className="pl-5 pr-3 py-3 text-left">
                <input
                  type="checkbox"
                  checked={selectedRows.size === applicants.length}
                  onChange={toggleAll}
                  className="w-3.5 h-3.5 rounded border-border accent-primary"
                />
              </th>
              <th className="px-3 py-3 text-left text-xs font-600 text-muted-foreground uppercase tracking-wider">
                Candidate
              </th>
              <th className="px-3 py-3 text-left text-xs font-600 text-muted-foreground uppercase tracking-wider">
                Role
              </th>
              <th
                className="px-3 py-3 text-left text-xs font-600 text-muted-foreground uppercase tracking-wider cursor-pointer hover:text-foreground"
                onClick={() => toggleSort('atsScore')}
              >
                <span className="flex items-center gap-1">
                  ATS Score <SortIcon field="atsScore" />
                </span>
              </th>
              <th className="px-3 py-3 text-left text-xs font-600 text-muted-foreground uppercase tracking-wider">
                Location
              </th>
              <th className="px-3 py-3 text-left text-xs font-600 text-muted-foreground uppercase tracking-wider">
                Experience
              </th>
              <th
                className="px-3 py-3 text-left text-xs font-600 text-muted-foreground uppercase tracking-wider cursor-pointer hover:text-foreground"
                onClick={() => toggleSort('appliedDate')}
              >
                <span className="flex items-center gap-1">
                  Applied <SortIcon field="appliedDate" />
                </span>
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
            {sorted.map((a, idx) => (
              <tr
                key={a.id}
                className={`border-b border-border/50 hover:bg-muted/40 transition-colors ${idx % 2 === 0 ? '' : 'bg-muted/20'} ${selectedRows.has(a.id) ? 'bg-primary/5' : ''}`}
              >
                <td className="pl-5 pr-3 py-3">
                  <input
                    type="checkbox"
                    checked={selectedRows.has(a.id)}
                    onChange={() => toggleRow(a.id)}
                    className="w-3.5 h-3.5 rounded border-border accent-primary"
                  />
                </td>
                <td className="px-3 py-3">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-8 h-8 rounded-full ${a.avatarColor} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}
                    >
                      {a.initials}
                    </div>
                    <div>
                      <p className="font-600 text-foreground text-sm">{a.name}</p>
                      <p className="text-[11px] text-muted-foreground">{a.education}</p>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-3">
                  <p className="text-sm text-foreground font-500 whitespace-nowrap">{a.role}</p>
                </td>
                <td className="px-3 py-3">
                  <span className={`tabular-nums text-sm ${getAtsColor(a.atsScore)}`}>
                    {a.atsScore}
                  </span>
                  <span className="text-muted-foreground text-xs">/100</span>
                </td>
                <td className="px-3 py-3 text-sm text-muted-foreground whitespace-nowrap">
                  {a.location}
                </td>
                <td className="px-3 py-3 text-sm text-muted-foreground">{a.experience}</td>
                <td className="px-3 py-3 text-sm text-muted-foreground whitespace-nowrap">
                  {a.appliedDate}
                </td>
                <td className="px-3 py-3">
                  <StatusBadge
                    variant={statuses[a.id] as Parameters<typeof StatusBadge>[0]['variant']}
                    size="sm"
                  />
                </td>
                <td className="px-3 py-3 pr-5">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      onClick={() => handleShortlist(a.id, a.name)}
                      title="Shortlist candidate"
                      className="p-1.5 rounded-md hover:bg-emerald-50 text-muted-foreground hover:text-success transition-colors"
                    >
                      <CheckCircle size={15} />
                    </button>
                    <button
                      title="Schedule interview"
                      className="p-1.5 rounded-md hover:bg-amber-50 text-muted-foreground hover:text-warning transition-colors"
                    >
                      <Calendar size={15} />
                    </button>
                    <button
                      title="Download resume"
                      className="p-1.5 rounded-md hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Download size={15} />
                    </button>
                    <button
                      onClick={() => handleReject(a.id, a.name)}
                      title="Reject candidate"
                      className="p-1.5 rounded-md hover:bg-red-50 text-muted-foreground hover:text-danger transition-colors"
                    >
                      <XCircle size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-5 py-3 border-t border-border">
        <p className="text-xs text-muted-foreground">Showing 8 of 342 applicants</p>
        <div className="flex items-center gap-1">
          {['1', '2', '3', '...', '43'].map((p) => (
            <button
              key={`page-${p}`}
              className={`w-7 h-7 text-xs rounded-md transition-colors ${p === '1' ? 'bg-primary text-white font-600' : 'text-muted-foreground hover:bg-muted'}`}
            >
              {p}
            </button>
          ))}
        </div>
        <select className="text-xs border border-border rounded px-2 py-1 text-muted-foreground bg-card">
          <option>8 / page</option>
          <option>20 / page</option>
          <option>50 / page</option>
        </select>
      </div>
    </div>
  );
}
