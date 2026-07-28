'use client';

import { Receipt, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const claims = [
  { id: 1, amount: '$125.50', description: 'Travel - Ryan Giggs' },
  { id: 2, amount: '$42.00', description: 'Meals - Emily Blunt' },
  { id: 3, amount: '$78.25', description: 'Supplies - Marcus Thorne' },
];

export function ExpenseClaims() {
  return (
    <div className="bg-card border border-border rounded-xl shadow-sm p-5">
      <div className="flex items-center gap-2 mb-4">
        <Receipt className="h-5 w-5 text-red-500" />
        <h5 className="font-semibold">Expense Claims Pending</h5>
      </div>
      <div className="space-y-3">
        {claims.map((claim) => (
          <div
            key={claim.id}
            className="p-3 bg-muted/30 rounded-lg border border-border"
          >
            <div className="flex justify-between items-start mb-2">
              <div>
                <p className="font-bold">{claim.amount}</p>
                <p className="text-xs text-muted-foreground">{claim.description}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90 text-white text-xs font-bold">
                Approve
              </Button>
              <Button size="sm" variant="outline" className="flex-1 border-red-500 text-red-500 hover:bg-red-50 text-xs font-bold">
                Reject
              </Button>
            </div>
          </div>
        ))}
      </div>
      <Button variant="link" className="mt-3 w-full text-primary text-sm font-semibold">
        View All Claims →
      </Button>
    </div>
  );
}