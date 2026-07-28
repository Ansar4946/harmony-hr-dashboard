'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Plus, UserCog } from 'lucide-react';

const roles = ['HR Admin', 'Owner', 'Manager', 'QA', 'Employee'];

const permissions = [
  { id: 'payroll', label: 'Can view payroll', description: 'Access to all salary and bank information', enabled: true },
  { id: 'leave', label: 'Can approve leave', description: 'Ability to override manager decisions on PTO', enabled: true },
  { id: 'structure', label: 'Can modify company structure', description: 'Access to department and hierarchy settings', enabled: true },
  { id: 'invite', label: 'Can invite new users', description: 'Management of employee onboarding portal', enabled: true },
];

export function AccessControl() {
  const [selectedRole, setSelectedRole] = useState('HR Admin');
  const [permissionStates, setPermissionStates] = useState(permissions);

  const togglePermission = (id: string) => {
    setPermissionStates((prev) =>
      prev.map((perm) =>
        perm.id === id ? { ...perm, enabled: !perm.enabled } : perm
      )
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-primary" />
          Access Control
        </CardTitle>
        <CardDescription>
          Manage user roles and their permissions across the platform.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Roles Sidebar */}
          <div className="lg:col-span-1 space-y-2">
            <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-4">
              Role Management
            </h4>
            <nav className="space-y-1">
              {roles.map((role) => (
                <button
                  key={role}
                  onClick={() => setSelectedRole(role)}
                  className={`w-full text-left px-4 py-2.5 rounded-lg transition-colors text-sm ${
                    selectedRole === role
                      ? 'bg-primary/10 border-l-4 border-primary font-medium text-primary'
                      : 'text-muted-foreground hover:bg-muted/50'
                  }`}
                >
                  {role}
                </button>
              ))}
            </nav>
            <Button variant="outline" className="w-full mt-4 flex items-center justify-center gap-2 border-dashed">
              <Plus className="h-4 w-4" />
              Add New Role
            </Button>
          </div>

          {/* Permissions Matrix */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-4">
              Permission Matrix: {selectedRole}
            </h4>
            <div className="bg-muted/30 rounded-2xl border border-border divide-y divide-border">
              {permissionStates.map((permission) => (
                <div
                  key={permission.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-5 gap-3"
                >
                  <div>
                    <p className="font-medium text-sm">{permission.label}</p>
                    <p className="text-xs text-muted-foreground">{permission.description}</p>
                  </div>
                  <Switch
                    checked={permission.enabled}
                    onCheckedChange={() => togglePermission(permission.id)}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}