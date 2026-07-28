'use client';

import { Button } from '@/components/ui/button';
import { CheckSquare } from 'lucide-react';

export function InventoryAudit() {
  return (
    <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-purple-900 to-indigo-900 p-6 text-white shadow-lg">
      <div className="relative z-10">
        <h4 className="text-lg font-semibold mb-2">Inventory Audit</h4>
        <p className="text-sm text-purple-100 mb-4">
          Your quarterly asset audit is due in 12 days. Ensure all items are accounted for.
        </p>
        <Button className="w-full bg-white text-purple-900 font-bold hover:bg-purple-50 transition-colors">
          <CheckSquare className="h-4 w-4 mr-2" />
          Start Audit
        </Button>
      </div>
      <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-8xl opacity-10 rotate-12">
        fact_check
      </span>
    </div>
  );
}