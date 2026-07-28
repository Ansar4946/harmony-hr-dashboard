'use client';

import { Shield, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function AccessControl() {
  return (
    <div className="bg-primary/5 border border-primary/20 rounded-xl shadow-sm p-6 flex flex-col items-center text-center">
      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
        <Shield className="h-8 w-8" />
      </div>
      <h3 className="text-lg font-semibold mb-2">Access Control</h3>
      <p className="text-sm text-muted-foreground mb-6 max-w-xs">
        Define who can view, edit, or delete documents based on department or job seniority.
      </p>
      <Button className="w-full flex items-center gap-2">
        <Lock className="h-4 w-4" />
        Manage Permissions
      </Button>
    </div>
  );
}