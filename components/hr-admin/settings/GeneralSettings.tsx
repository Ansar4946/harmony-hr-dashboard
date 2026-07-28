'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { CloudUpload, Building2, Globe, Calendar } from 'lucide-react';

export function GeneralSettings() {
  const [companyName, setCompanyName] = useState('Harmony Global Corp');
  const [timezone, setTimezone] = useState('pacific');
  const [fiscalYear, setFiscalYear] = useState('2024-01-01');

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Building2 className="h-5 w-5 text-primary" />
          General Settings
        </CardTitle>
        <CardDescription>
          Configure your company's basic information and preferences.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <Label htmlFor="companyName">Company Name</Label>
              <Input
                id="companyName"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="mt-1.5"
              />
            </div>

            <div>
              <Label htmlFor="timezone">Default Timezone</Label>
              <Select value={timezone} onValueChange={setTimezone}>
                <SelectTrigger id="timezone" className="mt-1.5">
                  <SelectValue placeholder="Select timezone" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pacific">(GMT-08:00) Pacific Time (US &amp; Canada)</SelectItem>
                  <SelectItem value="london">(GMT+00:00) London</SelectItem>
                  <SelectItem value="karachi">(GMT+05:00) Karachi</SelectItem>
                  <SelectItem value="dubai">(GMT+04:00) Dubai</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="fiscalYear">Fiscal Year Start</Label>
              <Input
                id="fiscalYear"
                type="date"
                value={fiscalYear}
                onChange={(e) => setFiscalYear(e.target.value)}
                className="mt-1.5"
              />
            </div>
          </div>

          <div>
            <Label>Company Logo</Label>
            <div className="mt-1.5 border-2 border-dashed border-border rounded-xl p-8 flex flex-col items-center justify-center hover:bg-muted/50 transition-all cursor-pointer group">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <CloudUpload className="h-8 w-8 text-primary" />
              </div>
              <p className="font-medium text-sm">Click to upload or drag &amp; drop</p>
              <p className="text-xs text-muted-foreground mt-1 text-center">
                SVG, PNG, JPG or GIF (max. 800x400px)
              </p>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-end border-t border-border pt-6">
        <Button className="bg-primary hover:bg-primary/90">
          Save Changes
        </Button>
      </CardFooter>
    </Card>
  );
}