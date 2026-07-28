'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { GeneralSettings } from '@/components/hr-admin/settings/GeneralSettings';
import { IntegrationSettings } from '@/components/hr-admin/settings/IntegrationSettings';
import { BillingSubscription } from '@/components/hr-admin/settings/BillingSubscription';
import { AccessControl } from '@/components/hr-admin/settings/AccessControl';
import { SystemHealth } from '@/components/hr-admin/settings/SystemHealth';
import { Shield, Settings as SettingsIcon } from 'lucide-react';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('general');

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Settings</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage your company preferences, integrations, and system security.
          </p>
        </div>
        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 px-4 py-2 flex items-center gap-2">
          <Shield className="h-4 w-4" />
          <span className="font-medium">HR Admin Zone</span>
        </Badge>
      </div>

      {/* Settings Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid grid-cols-2 md:grid-cols-5 gap-2 bg-muted/50 p-1 rounded-xl">
          <TabsTrigger value="general" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <SettingsIcon className="h-4 w-4 mr-2" />
            General
          </TabsTrigger>
          <TabsTrigger value="integrations" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <span className="material-symbols-outlined text-sm mr-2">integration_instructions</span>
            Integrations
          </TabsTrigger>
          <TabsTrigger value="billing" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <span className="material-symbols-outlined text-sm mr-2">payments</span>
            Billing
          </TabsTrigger>
          <TabsTrigger value="access" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <span className="material-symbols-outlined text-sm mr-2">admin_panel_settings</span>
            Access
          </TabsTrigger>
          <TabsTrigger value="health" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <span className="material-symbols-outlined text-sm mr-2">health_and_safety</span>
            Health
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <GeneralSettings />
        </TabsContent>

        <TabsContent value="integrations">
          <IntegrationSettings />
        </TabsContent>

        <TabsContent value="billing">
          <BillingSubscription />
        </TabsContent>

        <TabsContent value="access">
          <AccessControl />
        </TabsContent>

        <TabsContent value="health">
          <SystemHealth />
        </TabsContent>
      </Tabs>

      {/* Footer */}
      <footer className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
        <p>© 2024 Harmony HR. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-primary transition-colors">Support Portal</a>
        </div>
      </footer>
    </div>
  );
}