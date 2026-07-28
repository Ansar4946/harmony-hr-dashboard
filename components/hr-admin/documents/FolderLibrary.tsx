'use client';

import { useState } from 'react';
import { Folder, FolderOpen, ChevronRight, ChevronDown, FileText, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FolderItem {
  id: string;
  name: string;
  count: number;
  files?: { name: string; type: string }[];
  isExpanded?: boolean;
}

const folders: FolderItem[] = [
  {
    id: 'policies',
    name: 'Company Policies',
    count: 12,
    isExpanded: true,
    files: [
      { name: 'Employee Handbook.pdf', type: 'pdf' },
      { name: 'Code of Conduct.pdf', type: 'pdf' },
      { name: 'Data Privacy Policy.pdf', type: 'pdf' },
    ],
  },
  {
    id: 'contracts',
    name: 'Employee Contracts',
    count: 89,
    isExpanded: false,
  },
  {
    id: 'templates',
    name: 'HR Templates',
    count: 24,
    isExpanded: false,
  },
  {
    id: 'compliance',
    name: 'Compliance Reports',
    count: 18,
    isExpanded: false,
  },
];

export function FolderLibrary() {
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(
    new Set(folders.filter(f => f.isExpanded).map(f => f.id))
  );

  const toggleFolder = (id: string) => {
    const newSet = new Set(expandedFolders);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setExpandedFolders(newSet);
  };

  return (
    <div className="bg-card border border-border rounded-xl shadow-sm p-6">
      <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-6">
        Folder Library
      </h3>

      <div className="space-y-3">
        {folders.map((folder) => {
          const isExpanded = expandedFolders.has(folder.id);
          const Icon = isExpanded ? FolderOpen : Folder;

          return (
            <div key={folder.id}>
              <button
                onClick={() => toggleFolder(folder.id)}
                className="w-full flex items-center justify-between group py-2 px-2 -mx-2 rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5 text-primary" />
                  <span className="font-medium text-sm">{folder.name}</span>
                  <span className="text-xs text-muted-foreground">({folder.count})</span>
                </div>
                {isExpanded ? (
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                )}
              </button>

              {isExpanded && folder.files && (
                <div className="ml-9 mt-2 space-y-2 border-l border-border/30 pl-4">
                  {folder.files.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 py-1 cursor-pointer hover:text-primary transition-colors text-sm text-muted-foreground"
                    >
                      <FileText className="h-4 w-4 text-red-500" />
                      <span>{file.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Storage Usage */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="bg-muted/30 rounded-xl p-4">
          <h4 className="text-sm font-medium mb-2">Storage Usage</h4>
          <div className="w-full bg-muted rounded-full h-2 mb-2">
            <div className="bg-primary h-2 rounded-full" style={{ width: '65%' }} />
          </div>
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>6.5 GB of 10 GB</span>
            <span className="text-primary font-medium">Upgrade</span>
          </div>
        </div>
      </div>
    </div>
  );
}