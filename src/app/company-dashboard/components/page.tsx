import React from 'react';
import AppLayout from '@/components/ui/AppLayout';
import CompanyDashboardContent from './CompanyDashboardContent';

export default function CompanyDashboardPage() {
  return (
    <AppLayout variant="employer">
      <CompanyDashboardContent />
    </AppLayout>
  );
}
