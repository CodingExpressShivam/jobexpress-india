'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import {
  LayoutDashboard,
  FileText,
  Briefcase,
  BookmarkCheck,
  Bell,
  Calendar,
  BarChart2,
  Building2,
  Users,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  ShieldCheck,
  TrendingUp,
  MessageSquare,
  MapPin,
  Cpu,
  AlertTriangle,
  CreditCard,
  Globe,
  Award,
} from 'lucide-react';

type NavItem = {
  id: string;
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: number;
};

type NavGroup = {
  id: string;
  title: string;
  items: NavItem[];
};

const jobSeekerNav: NavGroup[] = [
  {
    id: 'group-main',
    title: 'Main',
    items: [
      { id: 'nav-seeker-dashboard', label: 'Dashboard', href: '/', icon: LayoutDashboard },
      { id: 'nav-seeker-jobs', label: 'Browse Jobs', href: '/', icon: Briefcase },
      {
        id: 'nav-seeker-applications',
        label: 'Applications',
        href: '/',
        icon: ClipboardList,
        badge: 3,
      },
      { id: 'nav-seeker-saved', label: 'Saved Jobs', href: '/', icon: BookmarkCheck, badge: 12 },
    ],
  },
  {
    id: 'group-profile',
    title: 'Profile & AI',
    items: [
      { id: 'nav-seeker-resume', label: 'Resume Builder', href: '/', icon: FileText },
      { id: 'nav-seeker-ai', label: 'AI Career Coach', href: '/', icon: Cpu },
      { id: 'nav-seeker-skills', label: 'Skill Gap Analysis', href: '/', icon: TrendingUp },
      { id: 'nav-seeker-interviews', label: 'Interviews', href: '/', icon: Calendar, badge: 2 },
    ],
  },
  {
    id: 'group-more',
    title: 'More',
    items: [
      { id: 'nav-seeker-notifications', label: 'Notifications', href: '/', icon: Bell, badge: 5 },
      { id: 'nav-seeker-settings', label: 'Settings', href: '/', icon: Settings },
    ],
  },
];

const employerNav: NavGroup[] = [
  {
    id: 'group-emp-main',
    title: 'Hiring',
    items: [
      {
        id: 'nav-emp-dashboard',
        label: 'Dashboard',
        href: '/company-dashboard',
        icon: LayoutDashboard,
      },
      { id: 'nav-emp-jobs', label: 'Manage Jobs', href: '/company-dashboard', icon: Briefcase },
      {
        id: 'nav-emp-candidates',
        label: 'Candidates',
        href: '/company-dashboard',
        icon: Users,
        badge: 18,
      },
      {
        id: 'nav-emp-pipeline',
        label: 'ATS Pipeline',
        href: '/company-dashboard',
        icon: BarChart2,
      },
    ],
  },
  {
    id: 'group-emp-company',
    title: 'Company',
    items: [
      {
        id: 'nav-emp-profile',
        label: 'Company Profile',
        href: '/company-dashboard',
        icon: Building2,
      },
      {
        id: 'nav-emp-interviews',
        label: 'Interviews',
        href: '/company-dashboard',
        icon: Calendar,
        badge: 4,
      },
      {
        id: 'nav-emp-messages',
        label: 'Messages',
        href: '/company-dashboard',
        icon: MessageSquare,
        badge: 7,
      },
      { id: 'nav-emp-analytics', label: 'Analytics', href: '/company-dashboard', icon: TrendingUp },
    ],
  },
  {
    id: 'group-emp-billing',
    title: 'Billing',
    items: [
      {
        id: 'nav-emp-subscription',
        label: 'Subscription',
        href: '/company-dashboard',
        icon: CreditCard,
      },
      { id: 'nav-emp-settings', label: 'Settings', href: '/company-dashboard', icon: Settings },
    ],
  },
];

const adminNav: NavGroup[] = [
  {
    id: 'group-admin-main',
    title: 'Platform',
    items: [
      {
        id: 'nav-admin-dashboard',
        label: 'Dashboard',
        href: '/admin-dashboard',
        icon: LayoutDashboard,
      },
      { id: 'nav-admin-users', label: 'Manage Users', href: '/admin-dashboard', icon: Users },
      { id: 'nav-admin-employers', label: 'Employers', href: '/admin-dashboard', icon: Building2 },
      {
        id: 'nav-admin-jobs',
        label: 'Jobs Queue',
        href: '/admin-dashboard',
        icon: Briefcase,
        badge: 14,
      },
    ],
  },
  {
    id: 'group-admin-ops',
    title: 'Operations',
    items: [
      {
        id: 'nav-admin-fraud',
        label: 'Fraud Detection',
        href: '/admin-dashboard',
        icon: AlertTriangle,
        badge: 3,
      },
      {
        id: 'nav-admin-verify',
        label: 'Verifications',
        href: '/admin-dashboard',
        icon: ShieldCheck,
        badge: 8,
      },
      { id: 'nav-admin-revenue', label: 'Revenue', href: '/admin-dashboard', icon: TrendingUp },
      { id: 'nav-admin-payments', label: 'Payments', href: '/admin-dashboard', icon: CreditCard },
    ],
  },
  {
    id: 'group-admin-content',
    title: 'Content',
    items: [
      { id: 'nav-admin-blogs', label: 'Blog Manager', href: '/admin-dashboard', icon: Globe },
      { id: 'nav-admin-locations', label: 'Locations', href: '/admin-dashboard', icon: MapPin },
      { id: 'nav-admin-skills', label: 'Skills & Courses', href: '/admin-dashboard', icon: Award },
      {
        id: 'nav-admin-support',
        label: 'Support Tickets',
        href: '/admin-dashboard',
        icon: MessageSquare,
        badge: 6,
      },
    ],
  },
];

type SidebarVariant = 'seeker' | 'employer' | 'admin';

interface SidebarProps {
  variant: SidebarVariant;
}

const variantConfig = {
  seeker: {
    nav: jobSeekerNav,
    userName: 'Priya Sharma',
    userRole: 'Job Seeker',
    userEmail: 'priya.sharma@gmail.com',
    avatarInitials: 'PS',
    avatarColor: 'gradient-primary',
  },
  employer: {
    nav: employerNav,
    userName: 'Rahul Mehta',
    userRole: 'HR Manager',
    userEmail: 'rahul.mehta@techcorp.in',
    avatarInitials: 'RM',
    avatarColor: 'gradient-success',
  },
  admin: {
    nav: adminNav,
    userName: 'Admin Arjun',
    userRole: 'Platform Admin',
    userEmail: 'arjun@jobexpress.in',
    avatarInitials: 'AA',
    avatarColor: 'gradient-warning',
  },
};

export default function Sidebar({ variant }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const config = variantConfig[variant];

  const isActive = (href: string) => {
    if (href === '/' && pathname === '/') return true;
    if (href !== '/' && pathname.startsWith(href)) return true;
    return false;
  };

  return (
    <aside
      className="relative flex flex-col h-screen bg-sidebar-bg shadow-sidebar transition-all duration-300 ease-smooth flex-shrink-0"
      style={{ width: collapsed ? '64px' : '240px' }}
    >
      {/* Logo */}
      <div
        className={`flex items-center h-16 border-b border-white/10 flex-shrink-0 ${collapsed ? 'justify-center px-0' : 'px-4 gap-3'}`}
      >
        <AppLogo size={32} />
        {!collapsed && (
          <span className="font-bold text-white text-base tracking-tight leading-tight">
            JobExpress
            <br />
            <span className="text-primary text-xs font-semibold tracking-wider">INDIA</span>
          </span>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto scrollbar-thin py-3 px-2">
        {config.nav.map((group) => (
          <div key={group.id} className="mb-4">
            {!collapsed && (
              <p className="text-xs font-600 uppercase tracking-widest text-sidebar-muted px-2 mb-1">
                {group.title}
              </p>
            )}
            {group.items.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              if (collapsed) {
                return (
                  <Link key={item.id} href={item.href} title={item.label}>
                    <span className={`sidebar-link-collapsed ${active ? 'active' : ''} relative`}>
                      <Icon size={20} />
                      {item.badge && (
                        <span className="absolute top-0.5 right-0.5 w-4 h-4 bg-danger text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                          {item.badge > 9 ? '9+' : item.badge}
                        </span>
                      )}
                    </span>
                  </Link>
                );
              }
              return (
                <Link key={item.id} href={item.href}>
                  <span className={`sidebar-link ${active ? 'active' : ''}`}>
                    <Icon size={18} className="flex-shrink-0" />
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.badge && (
                      <span className="ml-auto bg-primary/20 text-primary text-[11px] font-700 px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
                        {item.badge}
                      </span>
                    )}
                  </span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Role Switcher (for demo navigation) */}
      {!collapsed && (
        <div className="px-3 pb-2">
          <p className="text-[10px] uppercase tracking-widest text-sidebar-muted mb-1 px-1">
            Switch View
          </p>
          <div className="flex flex-col gap-1">
            <Link href="/">
              <span className={`sidebar-link text-xs ${pathname === '/' ? 'active' : ''}`}>
                <Users size={14} />
                Job Seeker
              </span>
            </Link>
            <Link href="/company-dashboard">
              <span
                className={`sidebar-link text-xs ${pathname === '/company-dashboard' ? 'active' : ''}`}
              >
                <Building2 size={14} />
                Employer
              </span>
            </Link>
            <Link href="/admin-dashboard">
              <span
                className={`sidebar-link text-xs ${pathname === '/admin-dashboard' ? 'active' : ''}`}
              >
                <ShieldCheck size={14} />
                Admin
              </span>
            </Link>
          </div>
        </div>
      )}

      {/* User Profile */}
      <div
        className={`border-t border-white/10 p-3 flex-shrink-0 ${collapsed ? 'flex justify-center' : ''}`}
      >
        {collapsed ? (
          <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            {config.avatarInitials}
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <div
              className={`w-8 h-8 rounded-full ${config.avatarColor} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}
            >
              {config.avatarInitials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-semibold truncate">{config.userName}</p>
              <p className="text-sidebar-muted text-xs truncate">{config.userRole}</p>
            </div>
            <LogOut
              size={16}
              className="text-sidebar-muted hover:text-white cursor-pointer flex-shrink-0 transition-colors"
            />
          </div>
        )}
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 bg-card border border-border rounded-full flex items-center justify-center shadow-card-md hover:shadow-card-lg transition-all duration-200 cursor-pointer z-10"
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? (
          <ChevronRight size={12} className="text-muted-foreground" />
        ) : (
          <ChevronLeft size={12} className="text-muted-foreground" />
        )}
      </button>
    </aside>
  );
}
