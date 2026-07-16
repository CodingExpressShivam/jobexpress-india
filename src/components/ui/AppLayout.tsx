import React from 'react';
import Sidebar from './Sidebar';

type LayoutVariant = 'seeker' | 'employer' | 'admin';

interface AppLayoutProps {
  children: React.ReactNode;
  variant: LayoutVariant;
}

export default function AppLayout({ children, variant }: AppLayoutProps) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar variant={variant} />
      <main className="flex-1 overflow-y-auto scrollbar-thin">{children}</main>
    </div>
  );
}
