'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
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
import { Search, ChevronLeft, ChevronRight, Edit, Trash2, User } from 'lucide-react';

interface AssetInventoryProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  assetType: string;
  setAssetType: (value: string) => void;
  assetStatus: string;
  setAssetStatus: (value: string) => void;
  assetDepartment: string;
  setAssetDepartment: (value: string) => void;
}

const assets = [
  {
    id: 1,
    name: 'MacBook Pro 14" M2',
    type: 'Laptop',
    serial: 'SN-8829-XL',
    assignedTo: 'Sarah J.',
    initials: 'SJ',
    assignmentDate: 'Oct 12, 2023',
    status: 'ASSIGNED',
    statusColor: 'blue',
  },
  {
    id: 2,
    name: 'Dell UltraSharp 27',
    type: 'Monitor',
    serial: 'D-MNT-552',
    assignedTo: '—',
    initials: '',
    assignmentDate: '—',
    status: 'AVAILABLE',
    statusColor: 'green',
  },
  {
    id: 3,
    name: 'Tesla Model 3',
    type: 'Vehicle',
    serial: 'VIN-449-XYZ',
    assignedTo: 'David K.',
    initials: 'DK',
    assignmentDate: 'Jan 05, 2024',
    status: 'ASSIGNED',
    statusColor: 'blue',
  },
  {
    id: 4,
    name: 'iPhone 15 Pro',
    type: 'Phone',
    serial: 'IMEI-9921',
    assignedTo: '—',
    initials: '',
    assignmentDate: '—',
    status: 'IN REPAIR',
    statusColor: 'orange',
  },
];

const statusStyles = {
  ASSIGNED: 'bg-blue-100 text-blue-700',
  AVAILABLE: 'bg-green-100 text-green-700',
  'IN REPAIR': 'bg-orange-100 text-orange-700',
};

export function AssetInventory({
  searchTerm,
  setSearchTerm,
  assetType,
  setAssetType,
  assetStatus,
  setAssetStatus,
  assetDepartment,
  setAssetDepartment,
}: AssetInventoryProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filteredAssets = assets.filter((asset) => {
    const matchesSearch = asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.serial.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = assetType === 'All Asset Types' || asset.type === assetType;
    const matchesStatus = assetStatus === 'All Statuses' || asset.status === assetStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const totalPages = Math.ceil(filteredAssets.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedAssets = filteredAssets.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
      {/* Filters */}
      <div className="p-4 border-b border-border bg-muted/30 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-wrap">
          <Select value={assetType} onValueChange={setAssetType}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="All Asset Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All Asset Types">All Asset Types</SelectItem>
              <SelectItem value="Laptop">Laptop</SelectItem>
              <SelectItem value="Monitor">Monitor</SelectItem>
              <SelectItem value="Phone">Phone</SelectItem>
              <SelectItem value="Vehicle">Vehicle</SelectItem>
            </SelectContent>
          </Select>

          <Select value={assetStatus} onValueChange={setAssetStatus}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All Statuses">All Statuses</SelectItem>
              <SelectItem value="ASSIGNED">Assigned</SelectItem>
              <SelectItem value="AVAILABLE">Available</SelectItem>
              <SelectItem value="IN REPAIR">In Repair</SelectItem>
            </SelectContent>
          </Select>

          <Select value={assetDepartment} onValueChange={setAssetDepartment}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="All Departments" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All Departments">All Departments</SelectItem>
              <SelectItem value="Engineering">Engineering</SelectItem>
              <SelectItem value="Marketing">Marketing</SelectItem>
              <SelectItem value="Human Resources">Human Resources</SelectItem>
              <SelectItem value="Sales">Sales</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search serial or employee..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Asset Name</TableHead>
              <TableHead>Asset Type</TableHead>
              <TableHead>Serial Number</TableHead>
              <TableHead>Assigned To</TableHead>
              <TableHead>Assignment Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedAssets.map((asset) => (
              <TableRow key={asset.id} className="hover:bg-purple-50/30 transition-colors">
                <TableCell className="font-medium">{asset.name}</TableCell>
                <TableCell className="text-muted-foreground">{asset.type}</TableCell>
                <TableCell className="font-mono text-sm text-muted-foreground">{asset.serial}</TableCell>
                <TableCell>
                  {asset.assignedTo !== '—' ? (
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold">
                        {asset.initials}
                      </div>
                      <span>{asset.assignedTo}</span>
                    </div>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </TableCell>
                <TableCell className="text-muted-foreground">{asset.assignmentDate}</TableCell>
                <TableCell>
                  <Badge className={statusStyles[asset.status as keyof typeof statusStyles]}>
                    {asset.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-purple-600" title="Assign">
                      <User className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" title="Edit">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10" title="Remove">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="p-4 border-t border-border bg-muted/30 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredAssets.length)} of {filteredAssets.length} assets
        </p>
        <div className="flex items-center gap-2">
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
          {totalPages > 5 && (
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
  );
}