'use client';

import { MetricCard } from '@/components/hr-admin/dashboard/MetricCard';
import { RecentHires } from '@/components/hr-admin/dashboard/RecentHires';
import { UpcomingOnboarding } from '@/components/hr-admin/dashboard/UpcomingOnboarding';
import { QuickActions } from '@/components/hr-admin/dashboard/QuickActions';
import { Badge } from '@/components/ui/badge';

export default function HRAdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Welcome back, Sarah Jenkins</h1>
          <p className="text-sm text-muted-foreground">
            Here's what's happening with your team today.
          </p>
        </div>
        <Badge variant="default" className="bg-primary text-white px-3 py-1.5 flex items-center gap-2">
          HR ADMIN
        </Badge>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Employees"
          value="247"
          change="+5%"
          icon="Users"
          trend="up"
        />
        <MetricCard
          title="Open Positions"
          value="8"
          icon="Briefcase"
          action={{ label: 'Post Job', href: '/hr-admin/recruitment' }}
        />
        <MetricCard
          title="Pending Approvals"
          value="15"
          icon="Clock"
          variant="warning"
        />
        <MetricCard
          title="New Applicants"
          value="24"
          icon="UserPlus"
          variant="info"
          action={{ label: 'Review', href: '/hr-admin/recruitment' }}
        />
      </div>

      {/* Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentHires />
        </div>
        <div className="lg:col-span-1">
          <UpcomingOnboarding />
        </div>
      </div>

      {/* Quick Actions */}
      <QuickActions />
    </div>
  );
}