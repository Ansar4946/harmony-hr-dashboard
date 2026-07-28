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
import { AttendanceMetrics } from '@/components/hr-admin/attendance/AttendanceMetrics';
import { AttendanceTrends } from '@/components/hr-admin/attendance/AttendanceTrends';
import { TodaySummary } from '@/components/hr-admin/attendance/TodaySummary';
import { Search, Filter, ChevronLeft, ChevronRight, Download, Calendar } from 'lucide-react';

// Mock attendance data
const attendanceRecords = [
  {
    id: 1,
    name: 'Jordan Smith',
    department: 'Engineering',
    clockIn: '08:52 AM',
    clockOut: '05:32 PM',
    totalHours: '7h 08m',
    status: 'Present',
  },
  {
    id: 2,
    name: 'Elena Martinez',
    department: 'Marketing',
    clockIn: '09:15 AM',
    clockOut: '04:45 PM',
    totalHours: '6h 45m',
    status: 'Late',
  },
  {
    id: 3,
    name: 'Liam Wong',
    department: 'Product',
    clockIn: '08:45 AM',
    clockOut: '05:30 PM',
    totalHours: '7h 15m',
    status: 'Remote',
  },
  {
    id: 4,
    name: 'David Chen',
    department: 'Sales',
    clockIn: '--:--',
    clockOut: '--:--',
    totalHours: '0h 00m',
    status: 'Absent',
  },
  {
    id: 5,
    name: 'Sarah Reed',
    department: 'HR',
    clockIn: '08:30 AM',
    clockOut: '05:00 PM',
    totalHours: '7h 30m',
    status: 'Present',
  },
  {
    id: 6,
    name: 'Kevin Brooks',
    department: 'Support',
    clockIn: '08:58 AM',
    clockOut: '05:20 PM',
    totalHours: '7h 02m',
    status: 'Present',
  },
  {
    id: 7,
    name: 'Avery Woods',
    department: 'Design',
    clockIn: '--:--',
    clockOut: '--:--',
    totalHours: '0h 00m',
    status: 'Absent',
  },
];

const statusColors = {
  Present: 'bg-green-100 text-green-700',
  Late: 'bg-yellow-100 text-yellow-700',
  Absent: 'bg-red-100 text-red-700',
  Remote: 'bg-cyan-100 text-cyan-700',
};

const departments = ['All Departments', 'Engineering', 'Marketing', 'Sales', 'HR', 'Product', 'Support', 'Design'];
const statuses = ['All Statuses', 'Present', 'Late', 'Absent', 'Remote'];

const getInitials = (name: string) => {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

export default function AttendancePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All Departments');
  const [selectedStatus, setSelectedStatus] = useState('All Statuses');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Filter records
  const filteredRecords = attendanceRecords.filter((record) => {
    const matchesSearch = record.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === 'All Departments' || record.department === selectedDepartment;
    const matchesStatus = selectedStatus === 'All Statuses' || record.status === selectedStatus;
    return matchesSearch && matchesDepartment && matchesStatus;
  });

  // Pagination
  const totalPages = Math.ceil(filteredRecords.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedRecords = filteredRecords.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Attendance Management</h1>
        <p className="text-sm text-muted-foreground">
          Track and manage employee attendance across all departments.
        </p>
      </div>

      {/* Metrics Cards */}
      <AttendanceMetrics />

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Section */}
        <div className="lg:flex-1 space-y-6">
          {/* Filters & Table */}
          <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
            <div className="p-4 border-b border-border flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 flex-wrap">
                {/* Date Picker */}
                <div className="relative">
                  <div className="flex items-center gap-2 border border-input px-3 py-1.5 rounded-lg cursor-pointer hover:border-primary transition-colors">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Today, Oct 24</span>
                  </div>
                </div>

                {/* Department Filter */}
                <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                  <SelectTrigger className="w-[160px]">
                    <SelectValue placeholder="Department" />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map((dept) => (
                      <SelectItem key={dept} value={dept}>
                        {dept}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* Status Filter */}
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    {statuses.map((status) => (
                      <SelectItem key={status} value={status}>
                        {status}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search employees..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 w-[200px]"
                  />
                </div>
              </div>

              <Button variant="outline" size="sm" className="flex items-center gap-2 text-primary border-primary/50 hover:bg-primary/10">
                <Filter className="h-4 w-4" />
                More Filters
              </Button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee Name</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Clock In</TableHead>
                    <TableHead>Clock Out</TableHead>
                    <TableHead>Total Hours</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedRecords.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="bg-muted text-muted-foreground text-xs">
                              {getInitials(record.name)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="font-medium text-sm">{record.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>{record.department}</TableCell>
                      <TableCell>{record.clockIn}</TableCell>
                      <TableCell>{record.clockOut}</TableCell>
                      <TableCell>{record.totalHours}</TableCell>
                      <TableCell>
                        <Badge className={statusColors[record.status as keyof typeof statusColors]}>
                          {record.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="link" size="sm" className="text-primary">
                          View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            <div className="p-4 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground">
                Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredRecords.length)} of {filteredRecords.length} employees
              </p>
              <div className="flex items-center gap-1">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                {Array.from({ length: Math.min(totalPages, 3) }, (_, i) => {
                  const pageNum = i + 1;
                  return (
                    <Button
                      key={pageNum}
                      variant={currentPage === pageNum ? 'default' : 'outline'}
                      size="sm"
                      className="h-8 w-8"
                      onClick={() => setCurrentPage(pageNum)}
                    >
                      {pageNum}
                    </Button>
                  );
                })}
                {totalPages > 3 && (
                  <span className="px-2 text-muted-foreground">...</span>
                )}
                {totalPages > 3 && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 w-8"
                    onClick={() => setCurrentPage(totalPages)}
                  >
                    {totalPages}
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Attendance Trends */}
          <AttendanceTrends />
        </div>

        {/* Right Sidebar */}
        <div className="w-full lg:w-[320px] space-y-6">
          <TodaySummary />
        </div>
      </div>
    </div>
  );
}