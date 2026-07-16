import React from 'react';
import {
  IndianRupee,
  Users,
  Briefcase,
  Clock,
  AlertTriangle,
  Building2,
  TrendingUp,
  MessageSquare,
} from 'lucide-react';

// 8 cards → grid-cols-4 → row 1: hero (spans 2) + 2 regular, row 2: 4 regular
const metrics = [
  {
    id: 'admin-kpi-mrr',
    label: 'Monthly Recurring Revenue',
    value: '₹42.8L',
    subValue: 'Razorpay + Stripe combined',
    trend: '+18.4%',
    trendPositive: true,
    icon: IndianRupee,
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
    featured: true,
    span2: true,
    variant: 'default',
  },
  {
    id: 'admin-kpi-users',
    label: 'Total Users',
    value: '3,84,219',
    subValue: '+2,847 today',
    trend: '+12.1%',
    trendPositive: true,
    icon: Users,
    iconBg: 'bg-violet-50',
    iconColor: 'text-violet-600',
    featured: false,
    span2: false,
    variant: 'default',
  },
  {
    id: 'admin-kpi-jobs',
    label: 'Active Job Posts',
    value: '28,441',
    subValue: '+342 posted today',
    trend: '+9.3%',
    trendPositive: true,
    icon: Briefcase,
    iconBg: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
    featured: false,
    span2: false,
    variant: 'default',
  },
  {
    id: 'admin-kpi-pending',
    label: 'Pending Approvals',
    value: '14',
    subValue: 'Jobs awaiting review',
    trend: '3 overdue',
    trendPositive: false,
    icon: Clock,
    iconBg: 'bg-amber-50',
    iconColor: 'text-amber-600',
    featured: false,
    span2: false,
    variant: 'warning',
  },
  {
    id: 'admin-kpi-fraud',
    label: 'Fraud Alerts',
    value: '3',
    subValue: '1 critical, 2 moderate',
    trend: 'Action required',
    trendPositive: false,
    icon: AlertTriangle,
    iconBg: 'bg-red-50',
    iconColor: 'text-danger',
    featured: false,
    span2: false,
    variant: 'danger',
  },
  {
    id: 'admin-kpi-employers',
    label: 'New Employers Today',
    value: '23',
    subValue: '8 pending verification',
    trend: '+31%',
    trendPositive: true,
    icon: Building2,
    iconBg: 'bg-teal-50',
    iconColor: 'text-teal-600',
    featured: false,
    span2: false,
    variant: 'default',
  },
  {
    id: 'admin-kpi-revenue',
    label: 'Revenue This Month',
    value: '₹38.2L',
    subValue: 'Target: ₹45L',
    trend: '84.9% of target',
    trendPositive: true,
    icon: TrendingUp,
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
    featured: false,
    span2: false,
    variant: 'default',
  },
  {
    id: 'admin-kpi-tickets',
    label: 'Open Support Tickets',
    value: '6',
    subValue: '2 escalated',
    trend: '-3 from yesterday',
    trendPositive: true,
    icon: MessageSquare,
    iconBg: 'bg-slate-50',
    iconColor: 'text-slate-600',
    featured: false,
    span2: false,
    variant: 'default',
  },
];

const variantBg: Record<string, string> = {
  default: 'bg-card',
  warning: 'bg-amber-50 border-amber-200',
  danger: 'bg-red-50 border-red-200',
  success: 'bg-emerald-50 border-emerald-200',
};

export default function AdminKPIBento() {
  const hero = metrics[0];
  const rest = metrics.slice(1);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
      {/* Hero card — spans 2 cols */}
      <div
        className={`col-span-2 rounded-xl border p-6 shadow-card card-hover ${variantBg[hero.variant]} ring-2 ring-primary/20`}
      >
        <div className="flex items-start justify-between mb-4">
          <p className="text-xs font-600 uppercase tracking-wider text-muted-foreground">
            {hero.label}
          </p>
          <div className={`w-10 h-10 rounded-lg ${hero.iconBg} flex items-center justify-center`}>
            <hero.icon size={20} className={hero.iconColor} />
          </div>
        </div>
        <p className="tabular-nums font-800 text-foreground text-4xl mb-1">{hero.value}</p>
        <p className="text-xs text-muted-foreground mb-2">{hero.subValue}</p>
        <div className="flex items-center gap-2">
          <span className="text-xs font-700 text-success">{hero.trend}</span>
          <span className="text-xs text-muted-foreground">vs last month</span>
        </div>
        {/* Mini progress bar for MRR target */}
        <div className="mt-3">
          <div className="flex items-center justify-between text-[11px] text-muted-foreground mb-1">
            <span>Monthly target: ₹50L</span>
            <span className="font-600 text-foreground">85.6%</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full" style={{ width: '85.6%' }} />
          </div>
        </div>
      </div>

      {/* Regular cards */}
      {rest.map((m) => (
        <div
          key={m.id}
          className={`rounded-xl border p-5 shadow-card card-hover ${variantBg[m.variant]}`}
        >
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-600 uppercase tracking-wider text-muted-foreground leading-tight">
              {m.label}
            </p>
            <div
              className={`w-9 h-9 rounded-lg ${m.iconBg} flex items-center justify-center flex-shrink-0`}
            >
              <m.icon size={18} className={m.iconColor} />
            </div>
          </div>
          <p className="tabular-nums font-800 text-foreground text-2xl">{m.value}</p>
          <p className="text-xs text-muted-foreground mt-0.5 mb-2">{m.subValue}</p>
          <span className={`text-xs font-600 ${m.trendPositive ? 'text-success' : 'text-danger'}`}>
            {m.trend}
          </span>
        </div>
      ))}
    </div>
  );
}
