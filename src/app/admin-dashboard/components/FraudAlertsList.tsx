'use client';

import React, { useState } from 'react';
import { AlertTriangle, ShieldOff, Eye, CheckCircle, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';

interface FraudAlert {
  id: string;
  severity: 'critical' | 'moderate' | 'low';
  type: string;
  description: string;
  entity: string;
  detectedAt: string;
  resolved: boolean;
}

const initialAlerts: FraudAlert[] = [
  {
    id: 'fraud-001',
    severity: 'critical',
    type: 'Fake Job Posting',
    description: 'Job post requesting upfront payment from candidates — "QuickEarnIndia"',
    entity: 'QuickEarnIndia · job-pj-006',
    detectedAt: '15 Jul, 2:00 PM',
    resolved: false,
  },
  {
    id: 'fraud-002',
    severity: 'moderate',
    type: 'Unverified Company',
    description: 'Company using GST number belonging to a different registered entity',
    entity: 'FastJobs99 · emp-4821',
    detectedAt: '16 Jul, 8:30 AM',
    resolved: false,
  },
  {
    id: 'fraud-003',
    severity: 'low',
    type: 'Bulk Apply Bot',
    description: 'Single IP applied to 847 jobs in under 2 minutes — possible scraper',
    entity: 'IP: 103.xx.xx.241',
    detectedAt: '16 Jul, 11:18 AM',
    resolved: false,
  },
];

const severityConfig = {
  critical: {
    bg: 'bg-red-50 border-red-200',
    badge: 'bg-red-100 text-red-700 border border-red-300',
    icon: 'text-danger',
    dot: 'bg-danger',
  },
  moderate: {
    bg: 'bg-amber-50 border-amber-200',
    badge: 'bg-amber-100 text-amber-700 border border-amber-300',
    icon: 'text-warning',
    dot: 'bg-warning',
  },
  low: {
    bg: 'bg-blue-50 border-blue-200',
    badge: 'bg-blue-100 text-blue-700 border border-blue-300',
    icon: 'text-primary',
    dot: 'bg-primary',
  },
};

export default function FraudAlertsList() {
  const [alerts, setAlerts] = useState<FraudAlert[]>(initialAlerts);

  const resolve = (id: string, type: string) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, resolved: true } : a)));
    // Backend: PATCH /api/admin/fraud-alerts/:id/resolve
    toast.success(`Fraud alert resolved: ${type}`);
  };

  const unresolved = alerts.filter((a) => !a.resolved);

  return (
    <div className="bg-card rounded-xl border shadow-card p-5 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-700 text-foreground">Fraud Alerts</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            {unresolved.length} active ·{' '}
            <span className="text-danger font-600">
              {unresolved.filter((a) => a.severity === 'critical').length} critical
            </span>
          </p>
        </div>
        <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center">
          <ShieldOff size={16} className="text-danger" />
        </div>
      </div>

      <div className="flex-1 space-y-2.5">
        {alerts.map((alert) => {
          const cfg = severityConfig[alert.severity];
          return (
            <div
              key={alert.id}
              className={`rounded-lg border p-3 transition-all duration-200 ${alert.resolved ? 'opacity-50 bg-muted/30 border-border' : cfg.bg}`}
            >
              <div className="flex items-start gap-2.5">
                <div className="flex-shrink-0 mt-0.5">
                  <AlertTriangle
                    size={15}
                    className={alert.resolved ? 'text-muted-foreground' : cfg.icon}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span
                      className={`text-[10px] font-700 uppercase px-1.5 py-0.5 rounded-full ${cfg.badge}`}
                    >
                      {alert.severity}
                    </span>
                    <span className="text-xs font-600 text-foreground">{alert.type}</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-snug mb-1.5">
                    {alert.description}
                  </p>
                  <p className="text-[11px] text-muted-foreground font-500 truncate">
                    {alert.entity}
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{alert.detectedAt}</p>
                </div>
              </div>

              {!alert.resolved && (
                <div className="flex items-center gap-1.5 mt-2.5 pt-2 border-t border-current/10">
                  <button
                    title="View details"
                    className="flex items-center gap-1 text-[11px] font-600 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Eye size={12} />
                    Review
                  </button>
                  <button
                    onClick={() => resolve(alert.id, alert.type)}
                    className="ml-auto flex items-center gap-1 text-[11px] font-600 text-success hover:underline transition-colors"
                  >
                    <CheckCircle size={12} />
                    Resolve
                  </button>
                </div>
              )}
              {alert.resolved && (
                <p className="text-[11px] text-success font-600 mt-1.5 flex items-center gap-1">
                  <CheckCircle size={11} /> Resolved
                </p>
              )}
            </div>
          );
        })}
      </div>

      <button className="mt-4 w-full flex items-center justify-center gap-1 text-xs text-primary font-600 py-2 border border-primary/30 rounded-lg hover:bg-primary/5 transition-colors">
        View Fraud Log
        <ChevronRight size={13} />
      </button>
    </div>
  );
}
