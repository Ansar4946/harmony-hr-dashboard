'use client';

import { Users, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function AdminTools() {
  return (
    <div className="bg-muted/30 rounded-2xl p-6 border border-border">
      <h4 className="font-bold mb-2">Admin Tools</h4>
      <p className="text-xs text-muted-foreground mb-4">
        Quickly manage audience segments and messaging channels.
      </p>
      <div className="grid grid-cols-2 gap-2">
        <Button variant="outline" className="p-3 h-auto flex flex-col items-center gap-1 border-border hover:border-primary transition-colors">
          <Users className="h-5 w-5 text-primary" />
          <span className="text-[10px] font-bold">Segments</span>
        </Button>
        <Button variant="outline" className="p-3 h-auto flex flex-col items-center gap-1 border-border hover:border-primary transition-colors">
          <Mail className="h-5 w-5 text-primary" />
          <span className="text-[10px] font-bold">Channels</span>
        </Button>
      </div>
    </div>
  );
}