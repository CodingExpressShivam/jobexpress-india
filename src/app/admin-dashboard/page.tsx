import React from 'react';
import AppLayout from '@/components/ui/AppLayout';
import AdminDashboardContent from './components/AdminDashboardContent';

export default function AdminDashboardPage() {
  return (
    <AppLayout variant="admin">
      <AdminDashboardContent />
    </AppLayout>
  );
}
