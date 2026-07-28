'use client';

import { CloudUpload, FileText, Upload, Eye } from 'lucide-react';

export function DocumentStats() {
  return (
    <div className="bg-card border border-border rounded-xl shadow-sm p-6 overflow-hidden relative">
      <div className="absolute -right-4 -bottom-4 opacity-5">
        <CloudUpload className="h-32 w-32" />
      </div>

      <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4">
        Document Stats
      </h3>

      <div className="space-y-4 relative z-10">
        <div>
          <p className="text-3xl font-bold text-primary">143</p>
          <p className="text-sm text-muted-foreground">Total active documents</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-muted/30 p-3 rounded-lg">
            <div className="flex items-center gap-2">
              <Upload className="h-4 w-4 text-primary" />
              <p className="text-xl font-bold">24</p>
            </div>
            <p className="text-xs text-muted-foreground">Added this month</p>
          </div>
          <div className="bg-muted/30 p-3 rounded-lg">
            <div className="flex items-center gap-2">
              <Eye className="h-4 w-4 text-primary" />
              <p className="text-xl font-bold">1.2k</p>
            </div>
            <p className="text-xs text-muted-foreground">Views</p>
          </div>
        </div>
      </div>
    </div>
  );
}
