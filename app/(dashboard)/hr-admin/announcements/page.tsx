'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { AnnouncementForm } from '@/components/hr-admin/announcements/AnnouncementForm';
import { AnnouncementFeed } from '@/components/hr-admin/announcements/AnnouncementFeed';
import { AnnouncementAnalytics } from '@/components/hr-admin/announcements/AnnouncementAnalytics';
import { QuickStats } from '@/components/hr-admin/announcements/QuickStats';
import { AdminTools } from '@/components/hr-admin/announcements/AdminTools';
import { Plus, TrendingUp } from 'lucide-react';

export default function AnnouncementsPage() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Page Header & Create CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Announcements</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage organization-wide communications and updates.
          </p>
        </div>
        <Button
          className="flex items-center gap-2"
          onClick={() => setIsFormOpen(!isFormOpen)}
        >
          <Plus className="h-5 w-5" />
          New Announcement
        </Button>
      </div>

      {/* Expandable Create Form */}
      {isFormOpen && <AnnouncementForm onClose={() => setIsFormOpen(false)} />}

      {/* Main Content with Sidebar */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left/Center Column */}
        <div className="flex-1 space-y-6">
          {/* Announcement Feed */}
          <AnnouncementFeed />

          {/* Analytics Section */}
          <AnnouncementAnalytics />
        </div>

        {/* Right Sidebar */}
        <div className="w-full lg:w-[320px] space-y-6">
          <QuickStats />
          <AdminTools />
          
          {/* Visual Asset Card */}
          <div className="relative h-48 rounded-2xl overflow-hidden shadow-inner bg-gradient-to-br from-primary/20 to-primary/5">
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex items-end p-6">
              <p className="text-white text-sm font-medium">
                Mastering Internal Comms: Best Practices for HR Admins.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}