'use client';

import { TrendingUp } from 'lucide-react';

const months = ['MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT'];
const data = [40, 65, 55, 85, 45, 95];

export function AnnouncementAnalytics() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Bar Chart */}
      <div className="md:col-span-2 bg-card border border-border rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-semibold">Announcements by Month</h3>
          <span className="text-xs text-muted-foreground bg-muted/30 px-2 py-1 rounded">Last 6 Months</span>
        </div>
        <div className="h-48 flex items-end justify-between gap-2 px-2">
          {months.map((month, index) => {
            const height = data[index];
            const isCurrent = index === months.length - 1;
            return (
              <div key={month} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className={`w-full rounded-t-lg transition-all duration-700 hover:opacity-80 ${
                    isCurrent ? 'bg-primary' : 'bg-primary/40'
                  }`}
                  style={{ height: `${height}%` }}
                />
                <span className={`text-[10px] ${isCurrent ? 'text-foreground font-bold' : 'text-muted-foreground'}`}>
                  {month}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Overall Reach Card */}
      <div className="bg-primary text-primary-foreground rounded-2xl p-6 flex flex-col justify-between shadow-lg relative overflow-hidden group">
        <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-700" />
        <div>
          <p className="text-primary-foreground/60 text-sm uppercase tracking-widest font-bold mb-1">
            Overall Reach
          </p>
          <h3 className="text-4xl font-bold">82.4%</h3>
          <p className="text-primary-foreground/60 text-xs mt-2">
            Average read rate across all active announcements this quarter.
          </p>
        </div>
        <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
          <span className="text-xs font-medium">Trending Up +12%</span>
          <TrendingUp className="h-4 w-4" />
        </div>
      </div>
    </div>
  );
}