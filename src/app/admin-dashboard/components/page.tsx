import React from 'react';
import AppLayout from '@/components/ui/AppLayout';
import AdminDashboardContent from './AdminDashboardContent';

export default function AdminDashboardPage() {
  return (
    <AppLayout variant="admin">
      <AdminDashboardContent />
    </AppLayout>
  );
}
