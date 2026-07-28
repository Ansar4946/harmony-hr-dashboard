'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Mock calendar data - days with attendance status
const calendarData = [
  { day: 1, status: 'high' as const },
  { day: 2, status: 'high' as const },
  { day: 3, status: 'medium' as const },
  { day: 4, status: 'high' as const },
  { day: 5, status: 'low' as const },
  { day: 6, status: 'high' as const },
  { day: 7, status: null },
  { day: 8, status: null },
  { day: 9, status: 'high' as const },
  { day: 10, status: 'high' as const },
  { day: 11, status: 'medium' as const },
  { day: 12, status: 'high' as const },
  { day: 13, status: 'high' as const },
  { day: 14, status: null },
  { day: 15, status: null },
  { day: 16, status: 'high' as const },
  { day: 17, status: 'high' as const },
  { day: 18, status: 'medium' as const },
  { day: 19, status: 'high' as const },
  { day: 20, status: 'high' as const },
  { day: 21, status: null },
  { day: 22, status: null },
  { day: 23, status: 'high' as const },
  { day: 24, status: 'high' as const },
  { day: 25, status: 'high' as const },
  { day: 26, status: null },
  { day: 27, status: null },
  { day: 28, status: 'high' as const },
  { day: 29, status: 'high' as const },
  { day: 30, status: 'high' as const },
  { day: 31, status: null },
];

const weekDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

// Define the type for status colors
type StatusType = 'high' | 'medium' | 'low';

const statusColors: Record<StatusType, string> = {
  high: 'bg-green-500',
  medium: 'bg-yellow-500',
  low: 'bg-red-500',
};

export function AttendanceTrends() {
  const [currentMonth, setCurrentMonth] = useState('October 2024');

  // Get days for the first week of the month (simplified)
  const firstWeekDays = calendarData.slice(0, 7);
  const secondWeekDays = calendarData.slice(7, 14);
  const thirdWeekDays = calendarData.slice(14, 21);
  const fourthWeekDays = calendarData.slice(21, 28);
  const fifthWeekDays = calendarData.slice(28, 31);

  const weeks = [firstWeekDays, secondWeekDays, thirdWeekDays, fourthWeekDays, fifthWeekDays];

  return (
    <div className="bg-card border border-border rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h4 className="text-lg font-semibold">Attendance Trends</h4>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-xs font-medium text-muted-foreground">High (&gt;95%)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-yellow-500" />
            <span className="text-xs font-medium text-muted-foreground">Med (85-95%)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500" />
            <span className="text-xs font-medium text-muted-foreground">Low (&lt;85%)</span>
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2 text-center">
        {/* Weekday Headers */}
        {weekDays.map((day) => (
          <div key={day} className="text-xs font-bold text-muted-foreground py-1">
            {day}
          </div>
        ))}

        {/* Calendar Days */}
        {weeks.map((week, weekIndex) => (
          week.map((day, dayIndex) => {
            const dayNum = dayIndex + 1 + (weekIndex * 7);
            const isToday = dayNum === 24;
            
            // Safely get the color class
            const statusColor = day.status ? statusColors[day.status as StatusType] : '';
            
            return (
              <div
                key={`${weekIndex}-${dayIndex}`}
                className={`h-16 border border-border/50 rounded-lg p-1 flex flex-col items-center justify-center transition-colors ${
                  isToday ? 'bg-primary/5 border-primary/30 ring-2 ring-primary/20' : ''
                } ${!day.status ? 'bg-muted/20 opacity-40' : ''}`}
              >
                <span className={`text-sm font-medium ${isToday ? 'text-primary' : ''}`}>
                  {dayNum}
                </span>
                {day.status && (
                  <div className={`w-2 h-2 rounded-full ${statusColor} mt-1`} />
                )}
              </div>
            );
          })
        ))}
      </div>
    </div>
  );
}