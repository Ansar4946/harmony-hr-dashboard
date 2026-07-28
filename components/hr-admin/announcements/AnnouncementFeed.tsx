'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Eye, Calendar, Users, Info, Trash2, AlertTriangle } from 'lucide-react';

const announcements = [
  {
    id: 1,
    title: 'Urgent: Security Update Required for Remote VPN',
    priority: 'High',
    priorityColor: 'error',
    message: 'All remote employees are required to update their VPN client by Friday 5 PM EST. Failure to update will result in loss of access to internal servers.',
    audience: 'All Remote Staff',
    sentDate: 'Oct 24, 2023 • 09:15 AM',
    readRate: '94%',
  },
  {
    id: 2,
    title: 'New Employee Health & Wellness Benefit',
    priority: 'Medium',
    priorityColor: 'orange',
    message: 'Starting next month, Harmony HR is partnering with Headspace to provide free premium access to all employees. Look out for the activation email.',
    audience: 'All Employees',
    sentDate: 'Oct 20, 2023 • 02:30 PM',
    readRate: '78%',
  },
  {
    id: 3,
    title: 'Volunteer Day: Local Community Garden',
    priority: 'Low',
    priorityColor: 'green',
    message: 'Join us for our quarterly volunteer event. We\'ll be helping out at the downtown community garden this Saturday.',
    audience: 'HQ Staff',
    sentDate: 'Oct 15, 2023 • 10:00 AM',
    readRate: '45%',
  },
];

const priorityStyles = {
  High: 'bg-red-100 text-red-700 border-red-200',
  Medium: 'bg-orange-100 text-orange-700 border-orange-200',
  Low: 'bg-green-100 text-green-700 border-green-200',
};

const priorityBarColors = {
  High: 'bg-red-500',
  Medium: 'bg-orange-400',
  Low: 'bg-green-500',
};

export function AnnouncementFeed() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Announcement History</h2>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="material-symbols-outlined text-sm">sort</span>
          <span>Sort: Most Recent</span>
        </div>
      </div>

      <div className="space-y-4">
        {announcements.map((announcement) => (
          <div
            key={announcement.id}
            className="bg-card border border-border rounded-2xl p-6 hover:shadow-md transition-all group relative overflow-hidden"
          >
            <div
              className={`absolute top-0 left-0 w-1 h-full ${priorityBarColors[announcement.priority as keyof typeof priorityBarColors]}`}
            />

            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h3 className="font-bold text-lg">{announcement.title}</h3>
                  <Badge className={priorityStyles[announcement.priority as keyof typeof priorityStyles]}>
                    {announcement.priority} Priority
                  </Badge>
                </div>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {announcement.message}
                </p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <Users className="h-4 w-4" />
                    <span>{announcement.audience}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4" />
                    <span>Sent: {announcement.sentDate}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-primary font-medium">
                    <Eye className="h-4 w-4" />
                    <span>{announcement.readRate} Read Rate</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">
                  <Info className="h-4 w-4 mr-1" />
                  Details
                </Button>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive hover:bg-destructive/10">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}