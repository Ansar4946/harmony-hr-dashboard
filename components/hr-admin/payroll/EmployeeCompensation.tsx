'use client';

import { Search, FileDown } from 'lucide-react';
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

interface EmployeeCompensationProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  selectedDepartment: string;
  setSelectedDepartment: (value: string) => void;
}

const employees = [
  {
    id: 1,
    name: 'Alex Thompson',
    initials: 'AT',
    role: 'Senior Developer',
    department: 'Engineering',
    baseSalary: '$125,000',
    bonuses: '+$12,500',
    totalComp: '$137,500',
  },
  {
    id: 2,
    name: 'Mia Rodriguez',
    initials: 'MR',
    role: 'Lead Designer',
    department: 'Creative',
    baseSalary: '$112,000',
    bonuses: '+$5,000',
    totalComp: '$117,000',
  },
  {
    id: 3,
    name: 'Jordan White',
    initials: 'JW',
    role: 'HR Manager',
    department: 'HR & Ops',
    baseSalary: '$95,000',
    bonuses: '$0',
    totalComp: '$95,000',
  },
  {
    id: 4,
    name: 'Sarah Jenkins',
    initials: 'SJ',
    role: 'Product Manager',
    department: 'Product',
    baseSalary: '$135,000',
    bonuses: '+$15,000',
    totalComp: '$150,000',
  },
  {
    id: 5,
    name: 'Michael Park',
    initials: 'MP',
    role: 'Backend Engineer',
    department: 'Engineering',
    baseSalary: '$118,000',
    bonuses: '+$8,000',
    totalComp: '$126,000',
  },
];

const departments = ['All Departments', 'Engineering', 'Creative', 'HR & Ops', 'Product', 'Sales', 'Marketing'];

export function EmployeeCompensation({
  searchTerm,
  setSearchTerm,
  selectedDepartment,
  setSelectedDepartment,
}: EmployeeCompensationProps) {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === 'All Departments' || emp.department === selectedDepartment;
    return matchesSearch && matchesDepartment;
  });

  return (
    <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-border">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h4 className="text-lg font-semibold">Employee Compensation</h4>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search employees..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
              <SelectTrigger className="w-full sm:w-[160px]">
                <SelectValue placeholder="All Departments" />
              </SelectTrigger>
              <SelectContent>
                {departments.map((dept) => (
                  <SelectItem key={dept} value={dept}>
                    {dept}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" className="flex items-center gap-2 whitespace-nowrap">
              <FileDown className="h-4 w-4" />
              Bulk Export
            </Button>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Employee Name</TableHead>
              <TableHead>Role & Dept</TableHead>
              <TableHead>Base Salary</TableHead>
              <TableHead>Bonuses</TableHead>
              <TableHead>Total Comp</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredEmployees.map((emp) => (
              <TableRow key={emp.id} className="hover:bg-muted/50 transition-colors">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-xs bg-primary/10 text-primary">
                        {getInitials(emp.name)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{emp.name}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="text-sm">{emp.role}</div>
                  <div className="text-xs text-muted-foreground">{emp.department}</div>
                </TableCell>
                <TableCell>{emp.baseSalary}</TableCell>
                <TableCell className={emp.bonuses !== '$0' ? 'text-green-600' : 'text-muted-foreground'}>
                  {emp.bonuses}
                </TableCell>
                <TableCell className="font-bold">{emp.totalComp}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary transition-colors" title="Download Payslip">
                    <span className="material-symbols-outlined text-sm">picture_as_pdf</span>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="px-6 py-4 border-t border-border bg-muted/30 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="text-sm text-muted-foreground">
          Showing 1-{Math.min(filteredEmployees.length, 10)} of {filteredEmployees.length} employees
        </span>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">Previous</Button>
          <Button variant="default" size="sm" className="bg-primary text-white">1</Button>
          <Button variant="outline" size="sm">2</Button>
          <Button variant="outline" size="sm">Next</Button>
        </div>
      </div>
    </div>
  );
}