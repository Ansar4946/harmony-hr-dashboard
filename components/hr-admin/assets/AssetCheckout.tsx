'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export function AssetCheckout() {
  return (
    <div className="bg-card border border-border rounded-xl shadow-sm p-6">
      <div className="flex items-center gap-2 mb-4">
        <span className="material-symbols-outlined text-purple-600">assignment_return</span>
        <h4 className="font-bold">Assign Asset</h4>
      </div>

      <form className="space-y-4">
        <div>
          <Label className="text-sm text-muted-foreground">Select Asset</Label>
          <Select>
            <SelectTrigger className="mt-1">
              <SelectValue placeholder="Select available item..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="dell-27">Dell UltraSharp 27 (D-MNT-552)</SelectItem>
              <SelectItem value="logitech">Logitech MX Master 3S</SelectItem>
              <SelectItem value="herman-miller">Herman Miller Aeron (B-CHR-01)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="text-sm text-muted-foreground">Employee</Label>
          <div className="relative mt-1">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">search</span>
            <Input className="pl-9" placeholder="Search employee..." />
          </div>
        </div>

        <div>
          <Label className="text-sm text-muted-foreground">Expected Return Date</Label>
          <Input type="date" className="mt-1" />
        </div>

        <Button className="w-full bg-purple-600 hover:bg-purple-700">
          Complete Assignment
        </Button>
      </form>
    </div>
  );
}