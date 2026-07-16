'use client';

import React from 'react';
import { Bell, ShieldCheck, RefreshCw, ChevronDown, AlertTriangle } from 'lucide-react';

export default function AdminHeader() {
  return (
    <div className="bg-gradient-to-r from-slate-900 to-slate-800 px-6 lg:px-8 xl:px-10 2xl:px-12 py-6 mb-6">
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <ShieldCheck size={18} className="text-primary" />
            <h1 className="text-xl font-700 text-white">Admin Control Panel</h1>
          </div>
          <p className="text-slate-400 text-sm">
            Platform health overview · Last updated: 16 Jul 2026, 12:03 PM IST
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Fraud Alert */}
          <div className="flex items-center gap-2 bg-red-500/20 border border-red-400/30 rounded-lg px-3 py-1.5">
            <AlertTriangle size={14} className="text-red-400" />
            <span className="text-red-300 text-xs font-600">3 Fraud Alerts</span>
          </div>

          {/* Refresh */}
          <button className="w-9 h-9 bg-white/10 border border-white/20 rounded-lg flex items-center justify-center text-white hover:bg-white/20 transition-colors">
            <RefreshCw size={15} />
          </button>

          {/* Notifications */}
          <button className="relative w-9 h-9 bg-white/10 border border-white/20 rounded-lg flex items-center justify-center text-white hover:bg-white/20 transition-colors">
            <Bell size={17} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full" />
          </button>

          {/* Avatar */}
          <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-lg px-3 py-1.5 cursor-pointer hover:bg-white/20 transition-colors">
            <div className="w-6 h-6 rounded-full gradient-warning flex items-center justify-center text-white text-xs font-bold">
              AA
            </div>
            <span className="text-white text-sm font-medium hidden sm:block">Admin Arjun</span>
            <ChevronDown size={14} className="text-white/70" />
          </div>
        </div>
      </div>
    </div>
  );
}
