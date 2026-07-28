'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Database, Server, Mail, Shield, Cloud, CheckCircle, RefreshCw, AlertCircle } from 'lucide-react';

const services = [
  { name: 'Database', icon: Database, status: 'Operational', color: 'green' },
  { name: 'API Gateway', icon: Server, status: 'Operational', color: 'green' },
  { name: 'Email Service', icon: Mail, status: 'Operational', color: 'green' },
];

export function SystemHealth() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-primary" />
          System Health
        </CardTitle>
        <CardDescription>
          Monitor the status and performance of all system components.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Service Statuses */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.name}
                className="p-4 rounded-xl border border-border flex items-center gap-4 bg-muted/10"
              >
                <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center">
                  <Icon className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">{service.name}</p>
                  <Badge variant="default" className="bg-green-100 text-green-700 hover:bg-green-100 text-[10px] uppercase">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    {service.status}
                  </Badge>
                </div>
              </div>
            );
          })}
        </div>

        {/* Backup Section */}
        <div className="bg-muted/30 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 border border-border">
          <div className="flex items-center gap-4">
            <Cloud className="h-8 w-8 text-primary" />
            <div>
              <p className="font-medium">Cloud Backups</p>
              <p className="text-sm text-muted-foreground">
                Last Backup: <strong>Today at 3:00 AM</strong> (Full Snapshot)
              </p>
            </div>
          </div>
          <Button className="flex items-center gap-2 bg-primary hover:bg-primary/90">
            <RefreshCw className="h-4 w-4" />
            Run Backup
          </Button>
        </div>

        {/* System Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="p-4 bg-muted/10 rounded-xl border border-border">
            <p className="text-muted-foreground">Uptime</p>
            <p className="font-medium text-green-600">99.98%</p>
          </div>
          <div className="p-4 bg-muted/10 rounded-xl border border-border">
            <p className="text-muted-foreground">Last Incident</p>
            <p className="font-medium text-green-600">No incidents reported</p>
          </div>
          <div className="p-4 bg-muted/10 rounded-xl border border-border">
            <p className="text-muted-foreground">Active Users</p>
            <p className="font-medium">247</p>
          </div>
          <div className="p-4 bg-muted/10 rounded-xl border border-border">
            <p className="text-muted-foreground">API Response Time</p>
            <p className="font-medium text-green-600">142ms</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}