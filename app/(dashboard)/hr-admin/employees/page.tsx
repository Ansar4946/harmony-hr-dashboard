'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
import { EmployeeTransitions } from '@/components/hr-admin/employees/EmployeeTransitions';
import { OrgChartPreview } from '@/components/hr-admin/employees/OrgChartPreview';
import { Plus, Search, Eye, Edit, UserMinus, ChevronLeft, ChevronRight } from 'lucide-react';

// Mock employee data
const employees = [
  {
    id: 1,
    name: 'Alex Rivera',
    email: 'alex.r@harmony.com',
    role: 'Senior Frontend Eng',
    department: 'Engineering',
    status: 'Active',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC96PDQYKe_uxTwgHvmQ6VVFYoZtlOnpuIMHwO3sVjyvLesbVMd_tjV49NkEZk-vNgz0F46NCsWYs9Q1AwBSL_nYOjGlyIMpUNiyDl6MnVPpXi0bCppsLr6QOIspLGsLlSrXTPzMZmadnkFbeXa2HvAl-yPvpDzp0WrXJOeLHAf24MU88N-BwN6i2P9LRB2q9_TIwkhMyjU0qODxSTHg9KZiPtCTG9h1uJ4XnTEMxBFKZxU-OXROpPBYa8i6vHZSwf61sit5cZkxOmr',
  },
  {
    id: 2,
    name: 'Elena Vance',
    email: 'elena.v@harmony.com',
    role: 'UX Researcher',
    department: 'Design',
    status: 'Remote',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUOsaBMdgoAZ1-rKsEtgLpcLcZbrf3aSsRPXwaAl_HD46AJPYPUfUBmDtjiF5Bq-y_nnGTTQRptpulRF5z2m-Lg_oJsfEiJxCTwqVLkXiDsraw0Ay_T4v6QRhmlP19maqbVgca7D3f8POn8b9UbXSJJu5usWbY2JtYvN1vvqVrWiARejxGk9izdle5m6wCQ6Tnx0em38j-M3XACCLz5VwBZuHXCzNhl2yO041fjMCKEigHWSNFKi31c5tWU1I3mqx77sWVikDUwSwL',
  },
  {
    id: 3,
    name: 'Marcus Kane',
    email: 'marcus.k@harmony.com',
    role: 'Account Executive',
    department: 'Sales',
    status: 'On Leave',
    avatar: '',
  },
  {
    id: 4,
    name: 'Jordan Smith',
    email: 'jordan.s@harmony.com',
    role: 'Lead Developer',
    department: 'Engineering',
    status: 'Active',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBLDImvk7j4NVL4ZkxamC6SGT601E52s91Q1ZYXVAZ7yyXU_u81jcXENPsGOZL2PByEvjHpzBajnfn3jWHJxvqVoJLCBESEWnUUG9lkxOo4m3ZKXGBoaLX1v6OpfchOws_9_G8KSPPO7vp1BHMufRzz1wp_ml-6o3EubyvdyrKRYXCtKyWk9ziTTtdX3sbMRz9s-0ypX1cmXe30Fa0OhSWZoc-pGwd0FDsLIqt28dhuzfwdCAMNGU5d039gjmfGf3D9iN-fLF76GUs',
  },
  {
    id: 5,
    name: 'Sarah Jenkins',
    email: 'sarah.j@harmony.com',
    role: 'Product Designer',
    department: 'Design',
    status: 'Active',
    avatar: '',
  },
  {
    id: 6,
    name: 'Michael Park',
    email: 'michael.p@harmony.com',
    role: 'Backend Engineer',
    department: 'Engineering',
    status: 'Remote',
    avatar: '',
  },
  {
    id: 7,
    name: 'Amelia Brooks',
    email: 'amelia.b@harmony.com',
    role: 'HR Specialist',
    department: 'Human Resources',
    status: 'Active',
    avatar: '',
  },
  {
    id: 8,
    name: 'David Kim',
    email: 'david.k@harmony.com',
    role: 'Sales Lead',
    department: 'Sales',
    status: 'On Leave',
    avatar: '',
  },
  {
    id: 9,
    name: 'Sophia Martinez',
    email: 'sophia.m@harmony.com',
    role: 'Marketing Manager',
    department: 'Marketing',
    status: 'Active',
    avatar: '',
  },
  {
    id: 10,
    name: 'James Wilson',
    email: 'james.w@harmony.com',
    role: 'QA Lead',
    department: 'Engineering',
    status: 'Active',
    avatar: '',
  },
];

const statusColors = {
  Active: 'bg-green-100 text-green-700',
  Remote: 'bg-blue-100 text-blue-700',
  'On Leave': 'bg-orange-100 text-orange-700',
};

const departments = ['All', 'Engineering', 'Design', 'Sales', 'Marketing', 'Human Resources'];
const statuses = ['All', 'Active', 'Remote', 'On Leave'];
const roles = ['All', 'Manager', 'Individual Contributor', 'Intern'];

export default function EmployeesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedRole, setSelectedRole] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Filter employees
  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === 'All' || emp.department === selectedDepartment;
    const matchesStatus = selectedStatus === 'All' || emp.status === selectedStatus;
    const matchesRole = selectedRole === 'All' || emp.role.toLowerCase().includes(selectedRole.toLowerCase());
    return matchesSearch && matchesDepartment && matchesStatus && matchesRole;
  });

  // Pagination
  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedEmployees = filteredEmployees.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Employee Directory</h1>
          <p className="text-sm text-muted-foreground">
            Manage and view all employees across the organization.
          </p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Add Employee
        </Button>
      </div>

      {/* Main Content with Sidebar */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Center Content */}
        <div className="flex-1 space-y-6">
          {/* Employee Table */}
          <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
            {/* Filters */}
            <div className="p-4 border-b border-border bg-muted/30 flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, email or ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Department: All" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map((dept) => (
                    <SelectItem key={dept} value={dept}>
                      {dept}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Status: All" />
                </SelectTrigger>
                <SelectContent>
                  {statuses.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedRole} onValueChange={setSelectedRole}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Role: All" />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((role) => (
                    <SelectItem key={role} value={role}>
                      {role}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee Name</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedEmployees.map((employee) => (
                    <TableRow key={employee.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={employee.avatar} />
                            <AvatarFallback className="bg-muted text-muted-foreground">
                              {getInitials(employee.name)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{employee.name}</p>
                            <p className="text-sm text-muted-foreground">{employee.email}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{employee.role}</TableCell>
                      <TableCell>{employee.department}</TableCell>
                      <TableCell>
                        <Badge className={statusColors[employee.status as keyof typeof statusColors]}>
                          {employee.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                            <UserMinus className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            <div className="px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border bg-muted/30">
              <p className="text-sm text-muted-foreground">
                Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredEmployees.length)} of {filteredEmployees.length} employees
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
                {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }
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
                {totalPages > 5 && currentPage < totalPages - 2 && (
                  <span className="px-2 text-muted-foreground">...</span>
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

          {/* Org Chart Preview */}
          <OrgChartPreview />
        </div>

        {/* Right Sidebar */}
        <div className="w-full lg:w-[320px] space-y-6">
          <EmployeeTransitions />
          
          {/* Quick Action Card */}
          <div className="bg-primary p-6 rounded-xl text-primary-foreground shadow-lg relative overflow-hidden group">
            <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />
            <h4 className="text-lg font-bold mb-2 relative z-10">Department Analytics</h4>
            <p className="text-sm opacity-80 mb-6 relative z-10">
              View headcount trends and distribution by department for Q4.
            </p>
            <Button variant="secondary" className="relative z-10 w-full">
              View Reports
              <span className="material-symbols-outlined text-sm ml-2">arrow_forward</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}