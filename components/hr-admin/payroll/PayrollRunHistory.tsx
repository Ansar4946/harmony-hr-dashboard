'use client';

import { Play, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const payrollRuns = [
  {
    id: 1,
    date: 'Oct 28, 2023',
    amount: '$485,000.00',
    employees: 156,
    status: 'Pending',
  },
  {
    id: 2,
    date: 'Sep 30, 2023',
    amount: '$478,250.00',
    employees: 154,
    status: 'Completed',
  },
  {
    id: 3,
    date: 'Aug 31, 2023',
    amount: '$472,100.00',
    employees: 152,
    status: 'Completed',
  },
  {
    id: 4,
    date: 'Jul 31, 2023',
    amount: '$468,500.00',
    employees: 150,
    status: 'Completed',
  },
];

export function PayrollRunHistory() {
  return (
    <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h4 className="text-lg font-semibold">Payroll Run History</h4>
        <Button className="flex items-center gap-2">
          <Play className="h-4 w-4" />
          Run Payroll
        </Button>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Run Date</TableHead>
              <TableHead>Total Amount</TableHead>
              <TableHead>Employees</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {payrollRuns.map((run) => (
              <TableRow key={run.id} className="hover:bg-muted/50 transition-colors">
                <TableCell className="font-medium">{run.date}</TableCell>
                <TableCell>{run.amount}</TableCell>
                <TableCell>{run.employees}</TableCell>
                <TableCell>
                  {run.status === 'Pending' ? (
                    <Badge variant="destructive" className="bg-red-100 text-red-700 hover:bg-red-100 border-red-200">
                      Pending
                    </Badge>
                  ) : (
                    <Badge variant="default" className="bg-green-100 text-green-700 hover:bg-green-100 border-green-200">
                      Completed
                    </Badge>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="link" size="sm" className="text-primary">
                    <Eye className="h-3 w-3 mr-1" />
                    View Details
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