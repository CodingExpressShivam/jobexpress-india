'use client';

import React from 'react';
import {
  Plus,
  Search,
  Calendar,
  Download,
  MessageSquare,
  BarChart2,
  FileText,
  Bell,
} from 'lucide-react';
import { toast } from 'sonner';

const actions = [
  {
    id: 'qa-post',
    label: 'Post New Job',
    icon: Plus,
    color: 'bg-primary/10 text-primary hover:bg-primary hover:text-white',
  },
  {
    id: 'qa-search',
    label: 'Search Candidates',
    icon: Search,
    color: 'bg-violet-50 text-violet-600 hover:bg-violet-600 hover:text-white',
  },
  {
    id: 'qa-schedule',
    label: 'Schedule Interview',
    icon: Calendar,
    color: 'bg-amber-50 text-amber-600 hover:bg-amber-500 hover:text-white',
  },
  {
    id: 'qa-download',
    label: 'Download Resumes',
    icon: Download,
    color: 'bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white',
  },
  {
    id: 'qa-message',
    label: 'Message Candidate',
    icon: MessageSquare,
    color: 'bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white',
  },
  {
    id: 'qa-analytics',
    label: 'View Analytics',
    icon: BarChart2,
    color: 'bg-teal-50 text-teal-600 hover:bg-teal-600 hover:text-white',
  },
  {
    id: 'qa-report',
    label: 'Generate Report',
    icon: FileText,
    color: 'bg-slate-50 text-slate-600 hover:bg-slate-600 hover:text-white',
  },
  {
    id: 'qa-notify',
    label: 'Send Job Alert',
    icon: Bell,
    color: 'bg-pink-50 text-pink-600 hover:bg-pink-600 hover:text-white',
  },
];

export default function QuickActions() {
  return (
    <div className="bg-card rounded-xl border shadow-card p-5 h-full flex flex-col">
      <h2 className="text-base font-700 text-foreground mb-4">Quick Actions</h2>
      <div className="grid grid-cols-2 gap-2 flex-1">
        {actions?.map((action) => {
          const Icon = action?.icon;
          return (
            <button
              key={action?.id}
              onClick={() => toast?.info(`${action?.label} — coming soon`)}
              className={`flex flex-col items-center justify-center gap-2 p-3 rounded-lg border border-border text-xs font-600 transition-all duration-150 active:scale-95 ${action?.color}`}
            >
              <Icon size={18} />
              <span className="text-center leading-tight">{action?.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
