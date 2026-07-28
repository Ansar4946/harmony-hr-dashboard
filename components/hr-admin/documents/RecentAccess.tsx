'use client';

import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const recentAccess = [
  {
    id: 1,
    initials: 'MK',
    name: 'Michael K.',
    action: 'downloaded',
    document: 'Insurance_Benefits.pdf',
    time: '12 minutes ago',
  },
  {
    id: 2,
    initials: 'AJ',
    name: 'Anita J.',
    action: 'viewed',
    document: 'Performance_Review_Template',
    time: '1 hour ago',
  },
  {
    id: 3,
    initials: 'ST',
    name: 'System',
    action: 'updated',
    document: 'Compliance_Report_v4',
    time: '3 hours ago',
  },
];

export function RecentAccess() {
  return (
    <div className="bg-card border border-border rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Recent Document Access</h3>
        <Button variant="link" className="text-primary p-0 h-auto font-medium">
          View All
        </Button>
      </div>

      <div className="space-y-4">
        {recentAccess.map((item) => (
          <div key={item.id} className="flex items-center gap-4">
            <Avatar className="h-10 w-10 bg-muted">
              <AvatarFallback className="text-sm font-medium text-muted-foreground">
                {item.initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">
                {item.name}{' '}
                <span className="font-normal text-muted-foreground">
                  {item.action}
                </span>{' '}
                <span className="text-primary font-medium">
                  {item.document}
                </span>
              </p>
              <p className="text-xs text-muted-foreground">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}