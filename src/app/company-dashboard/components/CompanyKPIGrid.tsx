import React from 'react';
import MetricCard from '@/components/ui/MetricCard';
import { Briefcase, Users, Star, Calendar, TrendingUp, Clock } from 'lucide-react';

const metrics = [
  {
    id: 'emp-kpi-jobs',
    label: 'Active Job Posts',
    value: '8',
    subValue: '3 expiring in 7 days',
    trend: 14,
    trendLabel: 'vs last month',
    icon: <Briefcase size={18} className="text-emerald-600" />,
    iconBg: 'bg-emerald-50',
    variant: 'default' as const,
    featured: true,
  },
  {
    id: 'emp-kpi-applicants',
    label: 'Total Applicants',
    value: '342',
    subValue: 'Across all open roles',
    trend: 31,
    trendLabel: 'vs last month',
    icon: <Users size={18} className="text-primary" />,
    iconBg: 'bg-primary/10',
    variant: 'default' as const,
  },
  {
    id: 'emp-kpi-shortlisted',
    label: 'Shortlisted',
    value: '47',
    subValue: '13.7% shortlist rate',
    trend: 8,
    trendLabel: 'vs last month',
    icon: <Star size={18} className="text-amber-600" />,
    iconBg: 'bg-amber-50',
    variant: 'default' as const,
  },
  {
    id: 'emp-kpi-interviews',
    label: 'Interviews Today',
    value: '4',
    subValue: 'Next at 11:00 AM',
    icon: <Calendar size={18} className="text-accent" />,
    iconBg: 'bg-accent/10',
    variant: 'default' as const,
  },
  {
    id: 'emp-kpi-hirerate',
    label: 'Hire Rate',
    value: '6.4%',
    subValue: '22 hired this quarter',
    trend: -2,
    trendLabel: 'vs last quarter',
    icon: <TrendingUp size={18} className="text-red-500" />,
    iconBg: 'bg-red-50',
    variant: 'danger' as const,
  },
  {
    id: 'emp-kpi-days',
    label: 'Avg. Days to Hire',
    value: '18',
    subValue: 'Industry avg: 24 days',
    trend: 12,
    trendLabel: 'faster than avg',
    icon: <Clock size={18} className="text-teal-600" />,
    iconBg: 'bg-teal-50',
    variant: 'success' as const,
  },
];

export default function CompanyKPIGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 2xl:grid-cols-6 gap-4">
      {metrics.map((m) => (
        <MetricCard
          key={m.id}
          label={m.label}
          value={m.value}
          subValue={m.subValue}
          trend={m.trend}
          trendLabel={m.trendLabel}
          icon={m.icon}
          iconBg={m.iconBg}
          variant={m.variant}
          featured={m.featured}
        />
      ))}
    </div>
  );
}
