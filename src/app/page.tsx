import React from 'react';
import AppLayout from '@/components/ui/AppLayout';
import JobSeekerDashboardContent from './components/JobSeekerDashboardContent';

export default function JobSeekerDashboardPage() {
  return (
    <AppLayout variant="seeker">
      <JobSeekerDashboardContent />
    </AppLayout>
  );
}
