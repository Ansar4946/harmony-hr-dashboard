import { PlusCircle, CalendarCheck, DollarSign, Megaphone } from 'lucide-react';

const actions = [
  { title: 'Post a Job', icon: PlusCircle, color: 'primary' },
  { title: 'Approve Leave', icon: CalendarCheck, color: 'green' },
  { title: 'Run Payroll', icon: DollarSign, color: 'blue' },
  { title: 'Send Announcement', icon: Megaphone, color: 'orange' },
];

export function QuickActions() {
  const colorStyles = {
    primary: 'hover:border-primary/50 text-primary',
    green: 'hover:border-green-500/50 text-green-600',
    blue: 'hover:border-blue-500/50 text-blue-600',
    orange: 'hover:border-orange-500/50 text-orange-600',
  };

  return (
    <div>
      <h3 className="text-lg font-semibold mb-6">Quick Actions</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.title}
              className={`flex flex-col items-center justify-center p-6 bg-card border border-border rounded-xl hover:shadow-sm transition-all group ${colorStyles[action.color as keyof typeof colorStyles]}`}
            >
              <Icon className="h-8 w-8 mb-3" />
              <span className="font-medium text-sm">{action.title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}