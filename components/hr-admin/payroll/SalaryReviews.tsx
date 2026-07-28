'use client';

import { Calendar, ChevronRight } from 'lucide-react';

const reviews = [
  { name: 'Liam Thompson', dueDate: 'Nov 15, 2023' },
  { name: 'Sophia Martinez', dueDate: 'Nov 22, 2023' },
  { name: 'James Wilson', dueDate: 'Dec 01, 2023' },
];

export function SalaryReviews() {
  return (
    <div className="bg-card border border-border rounded-xl shadow-sm p-5">
      <div className="flex items-center gap-2 mb-4">
        <Calendar className="h-5 w-5 text-primary" />
        <h5 className="font-semibold">Upcoming Salary Reviews</h5>
      </div>
      <ul className="space-y-3">
        {reviews.map((review) => (
          <li
            key={review.name}
            className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors border border-transparent hover:border-border cursor-pointer"
          >
            <div>
              <p className="font-medium">{review.name}</p>
              <p className="text-xs text-muted-foreground">Due: {review.dueDate}</p>
            </div>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </li>
        ))}
      </ul>
    </div>
  );
}