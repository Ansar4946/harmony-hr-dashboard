'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { CandidatePanel } from '@/components/hr-admin/recruitment/CandidatePanel';
import { KanbanColumn } from '@/components/hr-admin/recruitment/KanbanColumn';
import { PlusCircle, Search, Filter, Download } from 'lucide-react';

// Mock data
const candidates = {
  new: [
    { id: 1, name: 'Alex Rivera', role: 'Senior Product Designer', match: 92, date: 'Oct 24, 2023' },
    { id: 2, name: 'Sarah Chen', role: 'Backend Engineer', match: 88, date: 'Oct 23, 2023' },
    { id: 3, name: 'Michael Park', role: 'UX Researcher', match: 85, date: 'Oct 22, 2023' },
  ],
  screening: [
    { id: 4, name: 'Jordan Smyth', role: 'HR Manager' },
  ],
  interview: [
    { id: 5, name: 'Elena Rodriguez', role: 'Product Lead' },
  ],
  hired: [
    { id: 6, name: 'Marcus Thorne', role: 'Senior DevOps' },
  ],
};

const jobPosts = [
  {
    id: 1,
    title: 'Senior Product Designer',
    department: 'Design',
    applicants: 12,
    datePosted: 'Oct 12, 2023',
    status: 'Active',
  },
  {
    id: 2,
    title: 'Backend Engineer (Node.js)',
    department: 'Engineering',
    applicants: 8,
    datePosted: 'Oct 15, 2023',
    status: 'Active',
  },
  {
    id: 3,
    title: 'HR Business Partner',
    department: 'Human Resources',
    applicants: 5,
    datePosted: 'Oct 18, 2023',
    status: 'Active',
  },
];

export default function RecruitmentPage() {
  const [selectedCandidate, setSelectedCandidate] = useState<any>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  const handleCandidateClick = (candidate: any) => {
    setSelectedCandidate(candidate);
    setIsPanelOpen(true);
  };

  const handleClosePanel = () => {
    setIsPanelOpen(false);
    setSelectedCandidate(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Recruitment Pipeline</h1>
          <p className="text-sm text-muted-foreground">
            Manage hiring workflows and candidate engagement for Harmony HR.
          </p>
        </div>
        <Button className="flex items-center gap-2">
          <PlusCircle className="h-4 w-4" />
          Create Job Post
        </Button>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <KanbanColumn
          title="📥 New Applicants"
          count={candidates.new.length}
          candidates={candidates.new}
          onCandidateClick={handleCandidateClick}
          color="default"
        />
        <KanbanColumn
          title="📋 Screening"
          count={candidates.screening.length}
          candidates={candidates.screening}
          onCandidateClick={handleCandidateClick}
          color="blue"
        />
        <KanbanColumn
          title="📞 Interview"
          count={candidates.interview.length}
          candidates={candidates.interview}
          onCandidateClick={handleCandidateClick}
          color="orange"
        />
        <KanbanColumn
          title="✅ Hired"
          count={candidates.hired.length}
          candidates={candidates.hired}
          onCandidateClick={handleCandidateClick}
          color="green"
        />
      </div>

      {/* Active Job Posts */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-border flex items-center justify-between">
          <h3 className="text-lg font-semibold">Active Job Posts</h3>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Job Title</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Applicants</TableHead>
                <TableHead>Date Posted</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {jobPosts.map((job) => (
                <TableRow key={job.id}>
                  <TableCell className="font-medium">{job.title}</TableCell>
                  <TableCell>{job.department}</TableCell>
                  <TableCell>
                    <div className="flex -space-x-2">
                      <div className="w-8 h-8 rounded-full bg-muted border-2 border-background flex items-center justify-center text-xs font-medium">
                        JD
                      </div>
                      <div className="w-8 h-8 rounded-full bg-muted border-2 border-background flex items-center justify-center text-xs font-medium">
                        SC
                      </div>
                      <div className="w-8 h-8 rounded-full bg-primary text-white border-2 border-background flex items-center justify-center text-[10px] font-bold">
                        +{job.applicants}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{job.datePosted}</TableCell>
                  <TableCell>
                    <Badge variant="default" className="bg-green-100 text-green-700 hover:bg-green-100">
                      {job.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <span className="material-symbols-outlined text-sm">edit</span>
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                        <span className="material-symbols-outlined text-sm">cancel</span>
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Candidate Panel */}
      <CandidatePanel
        isOpen={isPanelOpen}
        onClose={handleClosePanel}
        candidate={selectedCandidate}
      />
    </div>
  );
}