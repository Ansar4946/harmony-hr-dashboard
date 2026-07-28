import { cn } from '@/lib/utils';
import { Users, Briefcase, Clock, UserPlus, TrendingUp, TrendingDown } from 'lucide-react';
import Link from 'next/link';

const iconMap = {
  Users,
  Briefcase,
  Clock,
  UserPlus,
};

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  variant?: 'default' | 'warning' | 'info' | 'success';
  icon: keyof typeof iconMap;
  action?: { label: string; href: string };
}

export function MetricCard({
  title,
  value,
  change,
  trend,
  variant = 'default',
  icon,
  action,
}: MetricCardProps) {
  const Icon = iconMap[icon];

  const variantStyles = {
    default: 'bg-card border-border',
    warning: 'bg-yellow-50 border-yellow-200',
    info: 'bg-blue-50 border-blue-200',
    success: 'bg-green-50 border-green-200',
  };

  const iconStyles = {
    default: 'bg-primary/10 text-primary',
    warning: 'bg-yellow-100 text-yellow-600',
    info: 'bg-blue-100 text-blue-600',
    success: 'bg-green-100 text-green-600',
  };

  return (
    <div
      className={cn(
        'p-6 rounded-xl border shadow-sm hover:shadow-md transition-all',
        variantStyles[variant]
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold mt-1">{value}</p>
          {change && (
            <p
              className={cn(
                'text-sm mt-1 flex items-center gap-1',
                trend === 'up' ? 'text-green-600' : 'text-red-600'
              )}
            >
              {trend === 'up' ? (
                <TrendingUp className="h-3 w-3" />
              ) : (
                <TrendingDown className="h-3 w-3" />
              )}
              {change} from last month
            </p>
          )}
          {action && (
            <Link
              href={action.href}
              className="text-sm font-medium text-primary hover:underline inline-block mt-1"
            >
              {action.label} →
            </Link>
          )}
        </div>
        <div className={cn('p-3 rounded-lg', iconStyles[variant])}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}