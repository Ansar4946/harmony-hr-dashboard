'use client';

import { Info, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function AssetReports() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Assets by Type */}
      <div className="bg-card border border-border rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h4 className="text-lg font-semibold">Assets by Type</h4>
          <Info className="h-5 w-5 text-muted-foreground cursor-help" />
        </div>
        <div className="flex items-center justify-center gap-8">
          {/* Simulated Pie Chart */}
          <div className="relative w-40 h-40">
            <div className="w-full h-full rounded-full border-[20px] border-purple-500 relative" style={{ borderRightColor: '#0f52ba', borderBottomColor: '#505f76', borderLeftColor: '#ba1a1a' }}>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-bold">156</span>
                <span className="text-[10px] uppercase text-muted-foreground">Total</span>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-purple-500" />
              <span className="text-sm">Laptop (45%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#0f52ba]" />
              <span className="text-sm">Monitor (30%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#505f76]" />
              <span className="text-sm">Phone (15%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#ba1a1a]" />
              <span className="text-sm">Other (10%)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Assets by Department */}
      <div className="bg-card border border-border rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h4 className="text-lg font-semibold">Assets by Department</h4>
          <Button variant="ghost" size="sm" className="text-purple-600 font-medium flex items-center gap-1">
            <Download className="h-4 w-4" />
            Export Report
          </Button>
        </div>
        <div className="h-48 flex items-end justify-between gap-4 px-2">
          {[
            { label: 'ENG', height: 80 },
            { label: 'MKT', height: 60 },
            { label: 'HR', height: 40 },
            { label: 'SALES', height: 90 },
            { label: 'OPS', height: 30 },
          ].map((item) => (
            <div key={item.label} className="flex-1 flex flex-col items-center gap-2">
              <div
                className="w-full bg-purple-200 rounded-t relative group hover:opacity-80 transition-opacity"
                style={{ height: `${item.height}%` }}
              >
                <div className="absolute inset-0 bg-purple-600 opacity-0 group-hover:opacity-100 transition-opacity rounded-t" />
              </div>
              <span className="text-[10px] font-bold">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}