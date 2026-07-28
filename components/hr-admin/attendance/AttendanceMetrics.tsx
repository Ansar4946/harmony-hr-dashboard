'use client';

import { UserCheck, Clock, UserX, TrendingUp, Info, AlertCircle } from 'lucide-react';

const metrics = [
  {
    title: 'Present Today',
    value: '215',
    change: '+4% from average',
    trend: 'up',
    icon: UserCheck,
    iconBg: 'bg-green-50',
    iconColor: 'text-green-600',
  },
  {
    title: 'Late Arrivals',
    value: '12',
    subtitle: 'Monitor required',
    icon: Clock,
    iconBg: 'bg-yellow-50',
    iconColor: 'text-yellow-600',
  },
  {
    title: 'Absent',
    value: '8',
    subtitle: '3 Unexcused',
    icon: UserX,
    iconBg: 'bg-red-50',
    iconColor: 'text-red-600',
  },
];

export function AttendanceMetrics() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {metrics.map((metric, index) => {
        const Icon = metric.icon;
        return (
          <div
            key={index}
            className="bg-card border border-border rounded-xl p-6 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow"
          >
            <div>
              <p className="text-sm text-muted-foreground mb-1">{metric.title}</p>
              <h3 className="text-2xl font-bold">{metric.value}</h3>
              {metric.change && (
                <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" />
                  {metric.change}
                </p>
              )}
              {metric.subtitle && (
                <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                  <Info className="h-3 w-3" />
                  {metric.subtitle}
                </p>
              )}
            </div>
            <div className={`w-12 h-12 rounded-full ${metric.iconBg} flex items-center justify-center`}>
              <Icon className={`h-6 w-6 ${metric.iconColor}`} />
            </div>
          </div>
        );
      })}
    </div>
  );
}