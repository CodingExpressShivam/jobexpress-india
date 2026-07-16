'use client';

import React from 'react';
import { Bell, ShieldCheck, CreditCard, Plus, ChevronDown } from 'lucide-react';

export default function CompanyHeader() {
  return (
    <div className="bg-gradient-to-r from-emerald-700 to-teal-600 px-6 lg:px-8 xl:px-10 2xl:px-12 py-6 mb-6">
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-white font-bold text-lg">
            TC
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-700 text-white">TechCorp Solutions</h1>
              <span className="flex items-center gap-1 bg-emerald-500/30 border border-white/20 text-white text-[11px] font-600 px-2 py-0.5 rounded-full">
                <ShieldCheck size={11} />
                GST Verified
              </span>
            </div>
            <p className="text-white/70 text-sm mt-0.5">
              IT Services · Bengaluru, Karnataka · 500–1000 employees
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Subscription */}
          <div className="hidden md:flex items-center gap-2 bg-white/15 border border-white/20 rounded-lg px-3 py-1.5">
            <CreditCard size={14} className="text-white/80" />
            <div>
              <p className="text-white text-xs font-600">Premium Plan</p>
              <p className="text-white/60 text-[10px]">18 days remaining</p>
            </div>
          </div>

          {/* Post Job CTA */}
          <button className="flex items-center gap-1.5 bg-white text-emerald-700 text-sm font-700 px-4 py-2 rounded-lg hover:bg-white/90 transition-all duration-150 active:scale-95">
            <Plus size={16} />
            Post a Job
          </button>

          {/* Notifications */}
          <button className="relative w-9 h-9 bg-white/15 border border-white/20 rounded-lg flex items-center justify-center text-white hover:bg-white/25 transition-colors">
            <Bell size={17} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full" />
          </button>

          {/* Avatar */}
          <div className="flex items-center gap-2 bg-white/15 border border-white/20 rounded-lg px-3 py-1.5 cursor-pointer hover:bg-white/25 transition-colors">
            <div className="w-6 h-6 rounded-full bg-white/30 flex items-center justify-center text-white text-xs font-bold">
              RM
            </div>
            <span className="text-white text-sm font-medium hidden sm:block">Rahul Mehta</span>
            <ChevronDown size={14} className="text-white/70" />
          </div>
        </div>
      </div>
    </div>
  );
}
