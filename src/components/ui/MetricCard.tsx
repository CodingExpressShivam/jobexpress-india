import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: string | number;
  subValue?: string;
  trend?: number;
  trendLabel?: string;
  icon: React.ReactNode;
  iconBg: string;
  variant?: 'default' | 'warning' | 'danger' | 'success';
  featured?: boolean;
  className?: string;
}

export default function MetricCard({
  label,
  value,
  subValue,
  trend,
  trendLabel,
  icon,
  iconBg,
  variant = 'default',
  featured = false,
  className = '',
}: MetricCardProps) {
  const variantBg = {
    default: 'bg-card',
    warning: 'bg-amber-50 border-amber-200',
    danger: 'bg-red-50 border-red-200',
    success: 'bg-emerald-50 border-emerald-200',
  };

  const trendColor =
    trend === undefined
      ? ''
      : trend > 0
        ? 'text-success'
        : trend < 0
          ? 'text-danger'
          : 'text-muted-foreground';

  const TrendIcon =
    trend === undefined ? null : trend > 0 ? TrendingUp : trend < 0 ? TrendingDown : Minus;

  return (
    <div
      className={`rounded-xl border p-5 shadow-card card-hover ${variantBg[variant]} ${featured ? 'ring-2 ring-primary/20' : ''} ${className}`}
    >
      <div className="flex items-start justify-between mb-3">
        <p className="text-xs font-600 uppercase tracking-wider text-muted-foreground">{label}</p>
        <div
          className={`w-9 h-9 rounded-lg ${iconBg} flex items-center justify-center flex-shrink-0`}
        >
          {icon}
        </div>
      </div>
      <p className={`tabular-nums font-800 text-foreground ${featured ? 'text-3xl' : 'text-2xl'}`}>
        {value}
      </p>
      {subValue && <p className="text-xs text-muted-foreground mt-0.5">{subValue}</p>}
      {(trend !== undefined || trendLabel) && (
        <div className={`flex items-center gap-1 mt-2 text-xs font-600 ${trendColor}`}>
          {TrendIcon && <TrendIcon size={13} />}
          {trend !== undefined && <span>{Math.abs(trend)}%</span>}
          {trendLabel && <span className="text-muted-foreground font-400">{trendLabel}</span>}
        </div>
      )}
    </div>
  );
}
