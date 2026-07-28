'use client';

import { useState } from 'react';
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
import { ChevronLeft, ChevronRight, Download, Edit, Trash2 } from 'lucide-react';

interface DocumentListProps {
  searchTerm: string;
}

const documents = [
  {
    id: 1,
    name: 'Employee_Handbook_2024.pdf',
    category: 'Policy',
    categoryColor: 'blue',
    uploadedBy: 'Sarah Jenkins',
    date: 'Oct 12, 2023',
    size: '2.4 MB',
    icon: 'picture_as_pdf',
    iconBg: 'bg-red-50',
    iconColor: 'text-red-600',
  },
  {
    id: 2,
    name: 'Standard_Employment_Contract.docx',
    category: 'Contract',
    categoryColor: 'purple',
    uploadedBy: 'Admin System',
    date: 'Nov 05, 2023',
    size: '45 KB',
    icon: 'description',
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  {
    id: 3,
    name: 'Payroll_Tax_Summary_Q3.xlsx',
    category: 'Compliance',
    categoryColor: 'amber',
    uploadedBy: 'David Chen',
    date: 'Dec 15, 2023',
    size: '1.1 MB',
    icon: 'table_view',
    iconBg: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
  },
  {
    id: 4,
    name: 'Remote_Work_Policy_v2.pdf',
    category: 'Policy',
    categoryColor: 'blue',
    uploadedBy: 'Sarah Jenkins',
    date: 'Jan 02, 2024',
    size: '890 KB',
    icon: 'picture_as_pdf',
    iconBg: 'bg-red-50',
    iconColor: 'text-red-600',
  },
  {
    id: 5,
    name: 'Performance_Review_Template.docx',
    category: 'Template',
    categoryColor: 'green',
    uploadedBy: 'HR Team',
    date: 'Feb 10, 2024',
    size: '120 KB',
    icon: 'description',
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
];

const categoryColors: Record<string, string> = {
  Policy: 'bg-blue-50 text-blue-700',
  Contract: 'bg-purple-50 text-purple-700',
  Compliance: 'bg-amber-50 text-amber-700',
  Template: 'bg-green-50 text-green-700',
  'Employee Files': 'bg-pink-50 text-pink-700',
};

export function DocumentList({ searchTerm }: DocumentListProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filteredDocuments = documents.filter((doc) =>
    doc.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredDocuments.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedDocs = filteredDocuments.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Document Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Uploaded By</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Size</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedDocs.map((doc) => (
              <TableRow key={doc.id} className="hover:bg-muted/50 transition-colors group">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg ${doc.iconBg} flex items-center justify-center ${doc.iconColor}`}>
                      <span className="material-symbols-outlined">{doc.icon}</span>
                    </div>
                    <span className="font-medium">{doc.name}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge className={categoryColors[doc.category] || 'bg-muted text-muted-foreground'}>
                    {doc.category}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm">{doc.uploadedBy}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{doc.date}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{doc.size}</TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-primary hover:bg-primary/10 transition-all" title="Download">
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:bg-muted transition-all" title="Edit">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10 transition-all" title="Delete">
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
      <div className="p-4 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="text-sm text-muted-foreground">
          Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredDocuments.length)} of {filteredDocuments.length} documents
        </span>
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
          {totalPages > 5 && (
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
  );
}