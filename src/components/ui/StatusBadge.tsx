import React from 'react';

type BadgeVariant =
  | 'applied'
  | 'screening'
  | 'shortlisted'
  | 'interview'
  | 'offered'
  | 'hired'
  | 'rejected'
  | 'active'
  | 'paused'
  | 'closed'
  | 'expired'
  | 'draft'
  | 'verified'
  | 'pending'
  | 'suspended'
  | 'flagged'
  | 'approved'
  | 'new';

const variantStyles: Record<BadgeVariant, string> = {
  applied: 'bg-blue-50 text-blue-700 border border-blue-200',
  screening: 'bg-violet-50 text-violet-700 border border-violet-200',
  shortlisted: 'bg-indigo-50 text-indigo-700 border border-indigo-200',
  interview: 'bg-amber-50 text-amber-700 border border-amber-200',
  offered: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  hired: 'bg-green-100 text-green-800 border border-green-300',
  rejected: 'bg-red-50 text-red-700 border border-red-200',
  active: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  paused: 'bg-amber-50 text-amber-700 border border-amber-200',
  closed: 'bg-slate-100 text-slate-600 border border-slate-200',
  expired: 'bg-red-50 text-red-600 border border-red-200',
  draft: 'bg-slate-50 text-slate-500 border border-slate-200',
  verified: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  pending: 'bg-amber-50 text-amber-700 border border-amber-200',
  suspended: 'bg-red-100 text-red-700 border border-red-300',
  flagged: 'bg-red-50 text-red-600 border border-red-200',
  approved: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  new: 'bg-blue-50 text-blue-700 border border-blue-200',
};

const variantLabels: Record<BadgeVariant, string> = {
  applied: 'Applied',
  screening: 'Screening',
  shortlisted: 'Shortlisted',
  interview: 'Interview',
  offered: 'Offered',
  hired: 'Hired',
  rejected: 'Rejected',
  active: 'Active',
  paused: 'Paused',
  closed: 'Closed',
  expired: 'Expired',
  draft: 'Draft',
  verified: 'Verified',
  pending: 'Pending',
  suspended: 'Suspended',
  flagged: 'Flagged',
  approved: 'Approved',
  new: 'New',
};

interface StatusBadgeProps {
  variant: BadgeVariant;
  label?: string;
  size?: 'sm' | 'md';
}

export default function StatusBadge({ variant, label, size = 'md' }: StatusBadgeProps) {
  const sizeClass = size === 'sm' ? 'text-[10px] px-1.5 py-0.5' : 'text-xs px-2 py-1';
  return (
    <span
      className={`inline-flex items-center rounded-full font-semibold ${sizeClass} ${variantStyles[variant]}`}
    >
      {label ?? variantLabels[variant]}
    </span>
  );
}
