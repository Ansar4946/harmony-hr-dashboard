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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { X, Bold, Italic, List, Link } from 'lucide-react';

interface AnnouncementFormProps {
  onClose: () => void;
}

export function AnnouncementForm({ onClose }: AnnouncementFormProps) {
  const [scheduleType, setScheduleType] = useState('now');

  return (
    <div className="bg-card/80 backdrop-blur-sm border border-border rounded-2xl overflow-hidden shadow-lg animate-in slide-in-from-top-4 duration-300">
      <div className="p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold">Draft New Announcement</h3>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <Label className="text-sm font-medium text-muted-foreground">
                Announcement Title
              </Label>
              <Input
                placeholder="e.g. Q4 Company All-Hands Meeting"
                className="mt-1.5"
              />
            </div>

            <div className="md:col-span-2">
              <Label className="text-sm font-medium text-muted-foreground">
                Message
              </Label>
              <div className="mt-1.5 border border-input rounded-xl overflow-hidden">
                <div className="bg-muted/30 px-4 py-2 flex gap-3 border-b border-input">
                  <Bold className="h-4 w-4 cursor-pointer hover:text-primary transition-colors" />
                  <Italic className="h-4 w-4 cursor-pointer hover:text-primary transition-colors" />
                  <List className="h-4 w-4 cursor-pointer hover:text-primary transition-colors" />
                  <Link className="h-4 w-4 cursor-pointer hover:text-primary transition-colors" />
                </div>
                <Textarea
                  placeholder="Type your message here..."
                  rows={4}
                  className="border-none focus-visible:ring-0 resize-none"
                />
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium text-muted-foreground mb-2 block">
                Priority Level
              </Label>
              <RadioGroup defaultValue="medium" className="flex gap-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="high" id="high" />
                  <Label htmlFor="high" className="text-sm text-red-600 font-medium cursor-pointer">
                    High
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="medium" id="medium" />
                  <Label htmlFor="medium" className="text-sm text-orange-500 font-medium cursor-pointer">
                    Medium
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="low" id="low" />
                  <Label htmlFor="low" className="text-sm text-green-600 font-medium cursor-pointer">
                    Low
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div>
              <Label className="text-sm font-medium text-muted-foreground mb-2 block">
                Target Audience
              </Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select audience" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Employees</SelectItem>
                  <SelectItem value="engineering">Engineering Department</SelectItem>
                  <SelectItem value="sales">Sales &amp; Marketing</SelectItem>
                  <SelectItem value="management">Senior Management</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-sm font-medium text-muted-foreground mb-2 block">
                Schedule
              </Label>
              <div className="flex gap-3">
                <Select value={scheduleType} onValueChange={setScheduleType}>
                  <SelectTrigger className="flex-1">
                    <SelectValue placeholder="Send Now" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="now">Send Now</SelectItem>
                    <SelectItem value="later">Schedule for Later</SelectItem>
                  </SelectContent>
                </Select>
                {scheduleType === 'later' && (
                  <Input type="datetime-local" className="flex-1" />
                )}
              </div>
            </div>
          </div>

          <div className="pt-6 flex justify-end gap-4 border-t border-border">
            <Button variant="outline" onClick={onClose}>
              Save as Draft
            </Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90">
              Send Now
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}