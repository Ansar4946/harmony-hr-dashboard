'use client';

import { Wallet, TrendingUp, AlertTriangle } from 'lucide-react';

const metrics = [
  {
    title: 'Total Monthly Payroll',
    value: '$485,000',
    change: '2.4% from last month',
    trend: 'up',
    icon: Wallet,
    iconBg: 'bg-primary/5',
    iconColor: 'text-primary',
  },
  {
    title: 'Average Salary',
    value: '$78,500',
    subtitle: 'Market competitive',
    icon: TrendingUp,
    iconBg: 'bg-secondary/20',
    iconColor: 'text-secondary',
  },
  {
    title: 'Pending Payroll Runs',
    value: '1',
    subtitle: 'Needs approval',
    icon: AlertTriangle,
    iconBg: 'bg-red-50',
    iconColor: 'text-red-600',
  },
];

export function PayrollMetrics() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {metrics.map((metric, index) => {
        const Icon = metric.icon;
        return (
          <div
            key={index}
            className="bg-card border border-border rounded-xl p-6 flex items-start justify-between shadow-sm hover:shadow-md transition-shadow"
          >
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                {metric.title}
              </p>
              <h3 className="text-xl font-bold">{metric.value}</h3>
              {metric.change && (
                <div className="mt-3 flex items-center text-primary text-sm font-semibold">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  {metric.change}
                </div>
              )}
              {metric.subtitle && (
                <div className="mt-3 flex items-center text-sm">
                  <span className="w-2 h-2 rounded-full bg-red-600 mr-2" />
                  <span className="text-red-600 font-semibold">{metric.subtitle}</span>
                </div>
              )}
            </div>
            <div className={`p-3 rounded-lg ${metric.iconBg}`}>
              <Icon className={`h-6 w-6 ${metric.iconColor}`} />
            </div>
          </div>
        );
      })}
    </div>
  );
}