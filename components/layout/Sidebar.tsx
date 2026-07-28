'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  UserSearch,
  Users,
  CalendarDays,
  DollarSign,
  FolderOpen,
  Megaphone,
  Settings,
  HardDrive,
} from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/hr-admin', icon: LayoutDashboard },
  { name: 'Recruitment', href: '/hr-admin/recruitment', icon: UserSearch }, // ← This is now active
  { name: 'Employees', href: '/hr-admin/employees', icon: Users },
  { name: 'Attendance', href: '/hr-admin/attendance', icon: CalendarDays },
  { name: 'Payroll', href: '/hr-admin/payroll', icon: DollarSign },
  { name: 'Documents', href: '/hr-admin/documents', icon: FolderOpen },
  { name: 'Announcements', href: '/hr-admin/announcements', icon: Megaphone },
  { name: 'Assets', href: '/hr-admin/assets', icon: HardDrive },
  { name: 'Settings', href: '/hr-admin/settings', icon: Settings },
];

interface SidebarProps {
  isOpen: boolean;
}

export function Sidebar({ isOpen }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        'fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] w-64 bg-card border-r border-border overflow-y-auto transition-transform duration-300',
        isOpen ? 'translate-x-0' : '-translate-x-full',
        'md:translate-x-0'
      )}
    >
      <nav className="flex flex-col h-full py-4">
        <div className="px-6 mb-4">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
            HR Admin Suite
          </p>
        </div>

        <div className="flex-1 px-3 space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all',
                  isActive
                    ? 'bg-primary/10 text-primary border-l-4 border-primary'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            );
          })}
        </div>

        <div className="px-6 py-4 border-t border-border mt-4">
          <div className="bg-primary/5 p-4 rounded-xl border border-primary/20">
            <p className="text-xs font-bold text-primary mb-1">System Health</p>
            <div className="w-full bg-muted h-1.5 rounded-full overflow-hidden">
              <div className="bg-primary w-4/5 h-full rounded-full" />
            </div>
            <p className="text-[10px] text-muted-foreground mt-2">
              All modules functioning correctly.
            </p>
          </div>
        </div>
      </nav>
    </aside>
  );
}