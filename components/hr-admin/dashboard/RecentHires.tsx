'use client';

import { Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const recentHires = [
  { name: 'Liam Thompson', department: 'Engineering', joinDate: 'Oct 12, 2023' },
  { name: 'Sophia Martinez', department: 'Marketing', joinDate: 'Oct 10, 2023' },
  { name: 'James Wilson', department: 'Sales', joinDate: 'Oct 08, 2023' },
  { name: 'Emma Davis', department: 'Product', joinDate: 'Oct 05, 2023' },
  { name: 'Noah Brown', department: 'Engineering', joinDate: 'Oct 02, 2023' },
];

export function RecentHires() {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
      <div className="p-6 border-b border-border flex items-center justify-between">
        <h3 className="text-lg font-semibold">Recent Hires</h3>
        <Button variant="link" className="text-primary" asChild>
          <a href="/hr-admin/employees">View All →</a>
        </Button>
      </div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Join Date</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentHires.map((hire) => (
              <TableRow key={hire.name}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8 bg-muted">
                      <AvatarFallback className="text-xs">
                        {getInitials(hire.name)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{hire.name}</span>
                  </div>
                </TableCell>
                <TableCell>{hire.department}</TableCell>
                <TableCell>{hire.joinDate}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">
                    <Eye className="h-4 w-4 mr-1" />
                    View Profile
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}