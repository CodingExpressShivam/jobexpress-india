import React from 'react';
import CompanyHeader from './CompanyHeader';
import CompanyKPIGrid from './CompanyKPIGrid';
import CandidatePipeline from './CandidatePipeline';
import RecentApplicantsTable from './RecentApplicantsTable';
import ActiveJobsList from './ActiveJobsList';
import QuickActions from './QuickActions';

export default function CompanyDashboardContent() {
  return (
    <div className="min-h-screen bg-background">
      <CompanyHeader />
      <div className="px-6 lg:px-8 xl:px-10 2xl:px-12 pb-10 max-w-screen-2xl mx-auto">
        {/* KPI Row */}
        <div className="mb-6">
          <CompanyKPIGrid />
        </div>

        {/* Pipeline + Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-3 gap-5 mb-6">
          <div className="lg:col-span-2">
            <CandidatePipeline />
          </div>
          <div className="lg:col-span-1">
            <QuickActions />
          </div>
        </div>

        {/* Applicants Table + Active Jobs */}
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-3 gap-5">
          <div className="lg:col-span-2">
            <RecentApplicantsTable />
          </div>
          <div className="lg:col-span-1">
            <ActiveJobsList />
          </div>
        </div>
      </div>
    </div>
  );
}
