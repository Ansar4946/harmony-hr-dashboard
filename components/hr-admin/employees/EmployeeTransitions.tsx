'use client';

import { UserPlus, UserMinus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const onboardingData = [
  { name: 'Sarah Jenkins', role: 'Product Designer', startDate: 'Oct 28' },
  { name: 'Liam Thompson', role: 'Software Engineer', startDate: 'Nov 2' },
];

const offboardingData = [
  { name: 'David Kim', role: 'Sales Lead', leavingDate: 'Oct 30' },
];

export function EmployeeTransitions() {
  return (
    <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden sticky top-[88px]">
      <div className="p-4 border-b border-border bg-muted/30">
        <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">
          Employee Transition
        </h3>
      </div>

      <div className="p-5 space-y-6">
        {/* Upcoming Onboarding */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-medium text-muted-foreground">Upcoming Onboarding</h4>
            <Badge variant="secondary" className="bg-primary/10 text-primary text-[10px]">
              2 New
            </Badge>
          </div>
          <div className="space-y-3">
            {onboardingData.map((item) => (
              <div
                key={item.name}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer border border-transparent hover:border-border/50"
              >
                <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center text-green-600 flex-shrink-0">
                  <UserPlus className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm">{item.name}</p>
                  <p className="text-sm text-muted-foreground">{item.role}</p>
                  <p className="text-xs text-primary font-semibold mt-1">Starts {item.startDate}</p>
                </div>
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full mt-4 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            Start Onboarding
          </Button>
        </div>

        <div className="border-t border-border" />

        {/* Pending Offboarding */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-medium text-muted-foreground">Pending Offboarding</h4>
          </div>
          <div className="space-y-3">
            {offboardingData.map((item) => (
              <div
                key={item.name}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer border border-transparent hover:border-border/50"
              >
                <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center text-red-600 flex-shrink-0">
                  <UserMinus className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm">{item.name}</p>
                  <p className="text-sm text-muted-foreground">{item.role}</p>
                  <p className="text-xs text-destructive font-semibold mt-1">Leaving {item.leavingDate}</p>
                </div>
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full mt-4 border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground">
            Initiate Offboarding
          </Button>
        </div>
      </div>
    </div>
  );
}