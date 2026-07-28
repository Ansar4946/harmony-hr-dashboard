'use client';

import { Send, Clock, AlertTriangle, Sparkles } from 'lucide-react';
import Link from 'next/link';

const stats = [
  {
    label: 'Total Sent',
    value: '47',
    icon: Send,
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
  },
  {
    label: 'Pending',
    value: '2',
    icon: Clock,
    iconBg: 'bg-muted',
    iconColor: 'text-secondary',
  },
  {
    label: 'High Priority Alerts',
    value: '3',
    icon: AlertTriangle,
    iconBg: 'bg-red-50',
    iconColor: 'text-red-500',
  },
];

export function QuickStats() {
  return (
    <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
      <h3 className="text-xl font-semibold mb-6">Quick Stats</h3>

      <div className="space-y-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="flex items-center gap-4">
              <div className={`w-12 h-12 ${stat.iconBg} ${stat.iconColor} rounded-xl flex items-center justify-center`}>
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-xl font-bold">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-6 border-t border-border">
        <Link
          href="#"
          className="flex items-center justify-between group p-3 rounded-xl hover:bg-muted/50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <Sparkles className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium">Announcement Templates</span>
          </div>
          <span className="material-symbols-outlined text-sm text-muted-foreground group-hover:translate-x-1 transition-transform">
            arrow_forward_ios
          </span>
        </Link>
      </div>
    </div>
  );
}