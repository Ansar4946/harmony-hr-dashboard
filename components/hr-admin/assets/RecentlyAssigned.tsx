'use client';

import { Laptop, Car, Smartphone, Monitor, Keyboard } from 'lucide-react';
import { Button } from '@/components/ui/button';

const recentAssignments = [
  { icon: Laptop, name: 'MacBook Pro 14"', assignedTo: 'Sarah J.', time: '2h ago' },
  { icon: Car, name: 'Tesla Model 3', assignedTo: 'David K.', time: '5h ago' },
  { icon: Smartphone, name: 'iPhone 15 Pro', assignedTo: 'Alex Rivera', time: 'Yesterday' },
  { icon: Monitor, name: 'Dell UltraSharp 27', assignedTo: 'Elena M.', time: 'Oct 22' },
  { icon: Keyboard, name: 'Keychron K2', assignedTo: 'Marcus Chen', time: 'Oct 21' },
];

const iconColors: Record<string, string> = {
  'MacBook Pro 14"': 'text-purple-600',
  'Tesla Model 3': 'text-blue-600',
  'iPhone 15 Pro': 'text-green-600',
  'Dell UltraSharp 27': 'text-orange-600',
  'Keychron K2': 'text-pink-600',
};

export function RecentlyAssigned() {
  return (
    <div className="bg-card border border-border rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-bold">Recently Assigned</h4>
        <Button variant="link" className="text-primary text-[10px] font-bold uppercase tracking-widest p-0 h-auto">
          View All
        </Button>
      </div>

      <div className="space-y-4">
        {recentAssignments.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.name} className="flex items-center gap-3 group">
              <div className={`w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground group-hover:bg-purple-100 group-hover:text-purple-700 transition-colors`}>
                <Icon className={`h-5 w-5 ${iconColors[item.name] || 'text-muted-foreground'}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{item.name}</p>
                <p className="text-sm text-muted-foreground">
                  {item.assignedTo} • <span className="text-[10px]">{item.time}</span>
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}