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
import { DocumentList } from '@/components/hr-admin/documents/DocumentList';
import { FolderLibrary } from '@/components/hr-admin/documents/FolderLibrary';
import { RecentAccess } from '@/components/hr-admin/documents/RecentAccess';
import { AccessControl } from '@/components/hr-admin/documents/AccessControl';
import { DocumentStats } from '@/components/hr-admin/documents/DocumentStats';
import { Search, Upload, ArrowDown, Shield, CloudUpload } from 'lucide-react';

export default function DocumentsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Documents');
  const [sortBy, setSortBy] = useState('Name');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Document Management</h1>
        <p className="text-sm text-muted-foreground">
          Manage and organize all company documents, policies, and contracts.
        </p>
      </div>

      {/* Main Content with Sidebar */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Center Content */}
        <div className="flex-1 space-y-6">
          {/* Action Bar */}
          <div className="bg-card border border-border rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-3 flex-wrap">
              <Button className="flex items-center gap-2">
                <Upload className="h-4 w-4" />
                Upload Document
              </Button>
              <div className="h-8 w-px bg-border hidden sm:block" />
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-[180px] bg-muted/30 border-none">
                  <SelectValue placeholder="All Documents" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All Documents">All Documents</SelectItem>
                  <SelectItem value="Policies">Policies</SelectItem>
                  <SelectItem value="Contracts">Contracts</SelectItem>
                  <SelectItem value="Templates">Templates</SelectItem>
                  <SelectItem value="Employee Files">Employee Files</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <span className="text-sm">Sort by:</span>
              <Button variant="ghost" size="sm" className="flex items-center gap-1 font-medium hover:text-primary transition-colors">
                {sortBy}
                <ArrowDown className="h-3 w-3" />
              </Button>
            </div>
          </div>

          {/* Document List */}
          <DocumentList searchTerm={searchTerm} />

          {/* Bottom Section: Access Control & Recent Access */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <RecentAccess />
            <AccessControl />
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-full lg:w-[320px] space-y-6">
          <FolderLibrary />
          <DocumentStats />
        </div>
      </div>
    </div>
  );
}