'use client';

import { X, Mail, Phone, UserCheck, UserX } from 'lucide-react'; // ← Changed UserOff to UserX
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

interface Candidate {
  id: number;
  name: string;
  role: string;
  match?: number;
  date?: string;
}

interface CandidatePanelProps {
  isOpen: boolean;
  onClose: () => void;
  candidate: Candidate | null;
}

export function CandidatePanel({ isOpen, onClose, candidate }: CandidatePanelProps) {
  if (!candidate) return null;

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          'fixed inset-0 bg-black/40 z-50 transition-opacity duration-300 backdrop-blur-sm',
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className={cn(
          'fixed top-0 right-0 h-full w-full md:w-[480px] bg-card shadow-2xl z-50 transition-transform duration-300 ease-in-out border-l border-border overflow-y-auto',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        {/* Header */}
        <div className="sticky top-0 bg-card p-6 border-b border-border flex items-center justify-between z-10">
          <h3 className="text-lg font-semibold">Candidate Details</h3>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="p-6">
          {/* Profile Header */}
          <div className="flex flex-col items-center text-center mb-6">
            <Avatar className="w-24 h-24 border-4 border-primary/20 mb-4 shadow-lg">
              <AvatarFallback className="text-2xl bg-primary/10 text-primary">
                {getInitials(candidate.name)}
              </AvatarFallback>
            </Avatar>
            <h2 className="text-xl font-bold">{candidate.name}</h2>
            <p className="text-muted-foreground">{candidate.role}</p>
            <div className="flex gap-2 mt-3">
              <Badge variant="outline" className="bg-muted">Remote</Badge>
              <Badge variant="outline" className="bg-muted">Full-Time</Badge>
            </div>
          </div>

          {/* AI Score Ring */}
          {candidate.match && (
            <div className="flex items-center justify-center mb-6">
              <div className="relative w-36 h-36">
                <svg className="w-full h-full" viewBox="0 0 36 36">
                  <path
                    className="text-muted"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeDasharray="100, 100"
                    strokeWidth="3"
                  />
                  <path
                    className="text-primary"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeDasharray={`${candidate.match}, 100`}
                    strokeLinecap="round"
                    strokeWidth="3"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-black">{candidate.match}%</span>
                  <span className="text-[10px] font-bold text-muted-foreground uppercase">
                    Match Score
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Contact Info */}
          <div className="grid grid-cols-2 gap-4 mb-6 bg-muted/30 p-4 rounded-lg">
            <div>
              <p className="text-xs text-muted-foreground block mb-1">Email</p>
              <p className="text-sm font-medium">a.rivera@example.com</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground block mb-1">Phone</p>
              <p className="text-sm font-medium">+1 555-0123</p>
            </div>
          </div>

          {/* Skills/Keywords */}
          <div className="mb-6">
            <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">
              Top Matching Keywords
            </h4>
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-primary/10 text-primary hover:bg-primary/20">Python</Badge>
              <Badge className="bg-primary/10 text-primary hover:bg-primary/20">AWS</Badge>
              <Badge className="bg-primary/10 text-primary hover:bg-primary/20">Leadership</Badge>
            </div>
          </div>

          {/* Resume Summary */}
          <div className="mb-8">
            <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">
              AI Resume Summary
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Highly experienced Product Designer with over 8 years in SaaS and Fintech.
              Demonstrated expertise in creating complex design systems and leading
              cross-functional teams. Expert proficiency in Figma, React prototyping,
              and user-centered design methodologies.
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3">
            <Button className="w-full bg-green-600 hover:bg-green-700 flex items-center gap-2">
              <UserCheck className="h-4 w-4" />
              Move to Interview
            </Button>
            <Button variant="destructive" className="w-full flex items-center gap-2">
              <UserX className="h-4 w-4" /> {/* ← Changed from UserOff to UserX */}
              Reject Applicant
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}