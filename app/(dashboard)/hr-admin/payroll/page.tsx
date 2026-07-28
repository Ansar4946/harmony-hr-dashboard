'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PayrollMetrics } from '@/components/hr-admin/payroll/PayrollMetrics';
import { PayrollRunHistory } from '@/components/hr-admin/payroll/PayrollRunHistory';
import { EmployeeCompensation } from '@/components/hr-admin/payroll/EmployeeCompensation';
import { SalaryReviews } from '@/components/hr-admin/payroll/SalaryReviews';
import { ExpenseClaims } from '@/components/hr-admin/payroll/ExpenseClaims';
import { Search, FileDown, Settings, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function PayrollPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All Departments');

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Payroll Management</h1>
          <p className="text-sm text-muted-foreground">
            View and manage employee salaries and disbursements.
          </p>
        </div>
        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 px-4 py-1.5">
          HR Admin
        </Badge>
      </div>

      {/* Main Content with Sidebar */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Side - Main Content */}
        <div className="flex-1 space-y-6">
          {/* Metrics Cards */}
          <PayrollMetrics />

          {/* Payroll Run History */}
          <PayrollRunHistory />

          {/* Employee Compensation */}
          <EmployeeCompensation
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedDepartment={selectedDepartment}
            setSelectedDepartment={setSelectedDepartment}
          />
        </div>

        {/* Right Sidebar */}
        <div className="w-full lg:w-80 space-y-6">
          {/* Upcoming Salary Reviews */}
          <SalaryReviews />

          {/* Expense Claims Pending */}
          <ExpenseClaims />

          {/* Payroll Settings Link */}
          <Link
            href="/hr-admin/settings"
            className="flex items-center justify-between p-4 bg-muted/30 border border-border rounded-xl hover:bg-muted/50 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <Settings className="h-5 w-5 text-foreground group-hover:rotate-45 transition-transform duration-300" />
              <span className="font-medium">Payroll Settings</span>
            </div>
            <ArrowRight className="h-4 w-4 text-muted-foreground" />
          </Link>
        </div>
      </div>
    </div>
  );
}