'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, MessageSquare, Briefcase, Search, Plug } from 'lucide-react';

interface Integration {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  connected: boolean;
}

const initialIntegrations: Integration[] = [
  {
    id: 'google',
    name: 'Google Workspace',
    icon: <Mail className="h-6 w-6 text-primary" />,
    description: 'Sync users and calendars automatically.',
    connected: true,
  },
  {
    id: 'slack',
    name: 'Slack',
    icon: <MessageSquare className="h-6 w-6 text-primary" />,
    description: 'Broadcast announcements to specified channels.',
    connected: true,
  },
  {
    id: 'linkedin',
    name: 'LinkedIn Recruiter',
    icon: <Briefcase className="h-6 w-6 text-primary" />,
    description: 'Post jobs directly to LinkedIn from Recruitment.',
    connected: false,
  },
  {
    id: 'rozee',
    name: 'Rozee.pk',
    icon: <Search className="h-6 w-6 text-primary" />,
    description: 'Enable local talent scouting within Pakistan.',
    connected: false,
  },
];

export function IntegrationSettings() {
  const [integrations, setIntegrations] = useState(initialIntegrations);

  const toggleConnection = (id: string) => {
    setIntegrations((prev) =>
      prev.map((integration) =>
        integration.id === id
          ? { ...integration, connected: !integration.connected }
          : integration
      )
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Plug className="h-5 w-5 text-primary" />
          Integration Settings
        </CardTitle>
        <CardDescription>
          Connect third-party services to extend Harmony HR's capabilities.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-0 divide-y divide-border">
        {integrations.map((integration) => (
          <div
            key={integration.id}
            className="flex flex-col sm:flex-row sm:items-center justify-between py-5 first:pt-0 last:pb-0 gap-4"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                {integration.icon}
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <h4 className="font-medium">{integration.name}</h4>
                  {integration.connected ? (
                    <Badge variant="default" className="bg-green-100 text-green-700 hover:bg-green-100">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5" />
                      Connected
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="bg-muted text-muted-foreground">
                      Disconnected
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{integration.description}</p>
              </div>
            </div>
            <Button
              variant={integration.connected ? 'outline' : 'default'}
              onClick={() => toggleConnection(integration.id)}
              className={integration.connected ? 'border-border hover:bg-muted' : 'bg-primary hover:bg-primary/90'}
            >
              {integration.connected ? 'Disconnect' : 'Connect'}
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}