import React from 'react';
import AdminHeader from './AdminHeader';
import AdminKPIBento from './AdminKPIBento';
import AdminRevenueChart from './AdminRevenueChart';
import AdminUserGrowthChart from './AdminUserGrowthChart';
import PendingApprovalsTable from './PendingApprovalsTable';
import FraudAlertsList from './FraudAlertsList';
import TopEmployersLeaderboard from './TopEmployersLeaderboard';
import AdminStateSummary from './AdminStateSummary';

export default function AdminDashboardContent() {
  return (
    <div className="min-h-screen bg-background">
      <AdminHeader />
      <div className="px-6 lg:px-8 xl:px-10 2xl:px-12 pb-10 max-w-screen-2xl mx-auto">
        {/* KPI Bento Grid */}
        <div className="mb-6">
          <AdminKPIBento />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-3 gap-5 mb-6">
          <div className="lg:col-span-2">
            <AdminRevenueChart />
          </div>
          <div className="lg:col-span-1">
            <AdminUserGrowthChart />
          </div>
        </div>

        {/* Operations Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-3 gap-5 mb-6">
          <div className="lg:col-span-2">
            <PendingApprovalsTable />
          </div>
          <div className="lg:col-span-1">
            <FraudAlertsList />
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-3 gap-5">
          <div className="lg:col-span-2">
            <TopEmployersLeaderboard />
          </div>
          <div className="lg:col-span-1">
            <AdminStateSummary />
          </div>
        </div>
      </div>
    </div>
  );
}
