'use client';

import { Mail, Phone, Info, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const attentionItems = [
  {
    name: 'Elena Martinez',
    department: 'Marketing',
    issue: '15m late',
    icon: 'schedule',
    color: 'yellow',
    action: 'mail',
  },
  {
    name: 'David Chen',
    department: 'Sales',
    issue: 'No call/show',
    icon: 'person_off',
    color: 'red',
    action: 'call',
  },
  {
    name: 'Avery Woods',
    department: 'Design',
    issue: 'On Leave',
    icon: 'person_off',
    color: 'red',
    action: 'info',
  },
];

const actionIcons = {
  mail: Mail,
  call: Phone,
  info: Info,
};

export function TodaySummary() {
  // Donut chart data
  const total = 235;
  const present = 215;
  const late = 12;
  const absent = 8;
  
  const presentPercent = Math.round((present / total) * 100);
  const latePercent = Math.round((late / total) * 100);
  const absentPercent = Math.round((absent / total) * 100);

  return (
    <div className="bg-card border border-border rounded-xl shadow-sm p-6 sticky top-[88px]">
      <h4 className="text-lg font-semibold mb-6">Today's Summary</h4>

      {/* Donut Chart */}
      <div className="relative w-48 h-48 mx-auto mb-6">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
          {/* Background circle */}
          <circle cx="18" cy="18" fill="transparent" r="15" stroke="#F1F5F9" strokeWidth="4" />
          
          {/* Present segment */}
          <circle
            cx="18"
            cy="18"
            fill="transparent"
            r="15"
            stroke="#22C55E"
            strokeDasharray={`${presentPercent} 100`}
            strokeLinecap="round"
            strokeWidth="4"
          />
          
          {/* Late segment */}
          <circle
            cx="18"
            cy="18"
            fill="transparent"
            r="15"
            stroke="#EAB308"
            strokeDasharray={`${latePercent} 100`}
            strokeDashoffset={`-${presentPercent}`}
            strokeLinecap="round"
            strokeWidth="4"
          />
          
          {/* Absent segment */}
          <circle
            cx="18"
            cy="18"
            fill="transparent"
            r="15"
            stroke="#EF4444"
            strokeDasharray={`${absentPercent} 100`}
            strokeDashoffset={`-${presentPercent + latePercent}`}
            strokeLinecap="round"
            strokeWidth="4"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold">{total}</span>
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Total</span>
        </div>
      </div>

      {/* Legend */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-muted-foreground">Present</span>
          </div>
          <span className="font-medium">{present}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-yellow-500" />
            <span className="text-muted-foreground">Late</span>
          </div>
          <span className="font-medium">{late}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500" />
            <span className="text-muted-foreground">Absent</span>
          </div>
          <span className="font-medium">{absent}</span>
        </div>
      </div>

      <div className="border-t border-border my-4" />

      {/* Attention Required */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium">Attention Required</span>
          <Button variant="link" size="sm" className="text-primary h-auto p-0">
            View All
          </Button>
        </div>
        <div className="space-y-3">
          {attentionItems.map((item) => {
            const ActionIcon = actionIcons[item.action as keyof typeof actionIcons];
            const colorClasses = {
              yellow: 'bg-yellow-50 border-yellow-100',
              red: 'bg-red-50 border-red-100',
            };
            const iconColorClasses = {
              yellow: 'bg-yellow-200 text-yellow-700',
              red: 'bg-red-200 text-red-700',
            };
            return (
              <div
                key={item.name}
                className={`flex items-center justify-between p-3 rounded-lg border ${colorClasses[item.color as keyof typeof colorClasses]}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full ${iconColorClasses[item.color as keyof typeof iconColorClasses]} flex items-center justify-center`}>
                    <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium">{item.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.department} • {item.issue}
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-primary hover:bg-primary/10">
                  <ActionIcon className="h-4 w-4" />
                </Button>
              </div>
            );
          })}
        </div>
      </div>

      <Button className="w-full mt-6 flex items-center gap-2">
        <Download className="h-4 w-4" />
        Export Report (CSV)
      </Button>
    </div>
  );
}