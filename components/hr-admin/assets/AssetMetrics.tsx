'use client';

import { Package, User, CheckCircle } from 'lucide-react'; // ← Changed Devices to Package

const metrics = [
  {
    title: 'Total Assets',
    value: '156',
    icon: Package, // ← Changed from Devices
    iconBg: 'bg-purple-50',
    iconColor: 'text-purple-700',
    borderColor: 'hover:border-purple-500',
  },
  {
    title: 'Assigned',
    value: '124',
    icon: User, // ← Changed from UserPin to User
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-700',
    borderColor: 'hover:border-blue-500',
  },
  {
    title: 'Available',
    value: '32',
    icon: CheckCircle,
    iconBg: 'bg-green-50',
    iconColor: 'text-green-700',
    borderColor: 'hover:border-green-500',
  },
];

export function AssetMetrics() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {metrics.map((metric) => {
        const Icon = metric.icon;
        return (
          <div
            key={metric.title}
            className={`bg-card border border-border rounded-xl p-6 flex items-center justify-between shadow-sm hover:shadow-md transition-all ${metric.borderColor}`}
          >
            <div>
              <p className="text-sm text-muted-foreground uppercase tracking-wider">
                {metric.title}
              </p>
              <h3 className="text-2xl font-bold mt-1">{metric.value}</h3>
            </div>
            <div className={`p-3 rounded-full ${metric.iconBg} ${metric.iconColor}`}>
              <Icon className="h-6 w-6" />
            </div>
          </div>
        );
      })}
    </div>
  );
}