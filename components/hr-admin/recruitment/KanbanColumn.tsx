'use client';

import { MoreHorizontal, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface Candidate {
  id: number;
  name: string;
  role: string;
  match?: number;
  date?: string;
}

interface KanbanColumnProps {
  title: string;
  count: number;
  candidates: Candidate[];
  onCandidateClick: (candidate: Candidate) => void;
  color?: 'default' | 'blue' | 'orange' | 'green';
}

export function KanbanColumn({
  title,
  count,
  candidates,
  onCandidateClick,
  color = 'default',
}: KanbanColumnProps) {
  const colorStyles = {
    default: 'bg-card border-border',
    blue: 'bg-blue-50 border-blue-200',
    orange: 'bg-orange-50 border-orange-200',
    green: 'bg-green-50 border-green-200',
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className={cn('rounded-xl p-4 flex flex-col min-h-[300px]', colorStyles[color])}>
      <div className="flex items-center justify-between mb-4 px-2">
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          {title} ({count})
        </h3>
        <Button variant="ghost" size="icon" className="h-6 w-6">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-3 flex-1">
        {candidates.map((candidate) => (
          <div
            key={candidate.id}
            onClick={() => onCandidateClick(candidate)}
            className="bg-card p-4 rounded-lg border border-border shadow-sm hover:shadow-md hover:border-primary/50 cursor-pointer transition-all group"
          >
            <div className="flex justify-between items-start mb-1">
              <h4 className="font-medium text-sm group-hover:text-primary transition-colors">
                {candidate.name}
              </h4>
              {candidate.match && (
                <Badge variant="outline" className="bg-primary/10 text-primary text-[10px]">
                  {candidate.match}% Match
                </Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground">{candidate.role}</p>
            {candidate.date && (
              <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">calendar_today</span>
                  {candidate.date}
                </span>
                <span className="material-symbols-outlined text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  arrow_forward
                </span>
              </div>
            )}
          </div>
        ))}

        {/* Add Card Placeholder */}
        <div className="border-2 border-dashed border-border rounded-lg p-4 flex flex-col items-center justify-center text-muted-foreground gap-1 h-20 hover:border-primary/50 transition-colors cursor-pointer">
          <span className="material-symbols-outlined text-sm">add</span>
          <span className="text-xs">Add Card</span>
        </div>
      </div>
    </div>
  );
}