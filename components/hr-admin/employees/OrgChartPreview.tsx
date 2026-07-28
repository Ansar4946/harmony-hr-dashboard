'use client';

import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function OrgChartPreview() {
  return (
    <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
      <div className="p-6 border-b border-border flex items-center justify-between">
        <h2 className="text-lg font-semibold">Organization Chart Preview</h2>
        <Button variant="link" className="text-primary font-medium">
          View Full Org Chart →
        </Button>
      </div>

      <div className="p-8 flex flex-col items-center">
        {/* CEO Level */}
        <div className="relative mb-10 flex flex-col items-center">
          <div className="relative after:content-[''] after:absolute after:top-full after:left-1/2 after:w-px after:h-6 after:bg-border">
            <div className="bg-primary/5 border-2 border-primary rounded-xl p-4 w-[200px] text-center shadow-md">
              <Avatar className="w-12 h-12 mx-auto mb-2 border-2 border-white shadow-sm">
                <AvatarImage src="https://lh3.googleusercontent.com/aida-public/AB6AXuABaa8eCNdH5g_l-gwdSQLejfgmMm2BEygtw2tMJfg7D_lY4oZz9LQY_ChILTpoRaNSrcDVgwUDjz8_yQD1KY9r8oMvH_BDeQlZVPi_Wp2fW7-YQtmGJTls3XzNf89tkxCJWBXQKGxYOBLLV_Op3_wueM7siWz4VPoTMNKc4o6xJwU6Lt7to_HSo88y_FSqX6RT5hHeCpqOJ9d9I-ScNA7MhnhA6jVOKDoeWvg7SfxU8tyhU8pKqv-Ocavpgwar7rbTEAqbHqbn2gVr" />
                <AvatarFallback>SJ</AvatarFallback>
              </Avatar>
              <p className="font-semibold text-primary">Sarah Jenkinson</p>
              <p className="text-sm text-muted-foreground">Chief Executive Officer</p>
            </div>
          </div>
        </div>

        {/* Department Head Level */}
        <div className="relative w-full flex justify-center gap-8 pt-4">
          {/* Horizontal line connecting CEOs to department heads */}
          <div className="absolute top-0 left-[30%] right-[30%] h-px bg-border" />

          <div className="flex flex-col items-center relative">
            <div className="relative after:content-[''] after:absolute after:top-full after:left-1/2 after:w-px after:h-6 after:bg-border">
              <div className="bg-card border border-border rounded-xl p-4 w-[150px] text-center shadow-sm hover:shadow-md transition-shadow">
                <p className="font-semibold text-sm">Liam Thompson</p>
                <p className="text-sm text-muted-foreground">CTO</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center relative">
            <div className="relative after:content-[''] after:absolute after:top-full after:left-1/2 after:w-px after:h-6 after:bg-border">
              <div className="bg-card border border-border rounded-xl p-4 w-[150px] text-center shadow-sm hover:shadow-md transition-shadow">
                <p className="font-semibold text-sm">Emily Chen</p>
                <p className="text-sm text-muted-foreground">Head of Design</p>
              </div>
            </div>
          </div>
        </div>

        {/* Employee Level Preview */}
        <div className="w-full flex justify-center gap-4 pt-8">
          <div className="bg-muted/30 border border-dashed border-border rounded-lg p-3 w-[100px] text-center opacity-70">
            <p className="text-sm font-medium">Alex Rivera</p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-tight">Sr. Engineer</p>
          </div>
          <div className="bg-muted/30 border border-dashed border-border rounded-lg p-3 w-[100px] text-center opacity-70">
            <p className="text-sm font-medium">Elena Vance</p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-tight">UX Researcher</p>
          </div>
          <div className="bg-muted/30 border border-dashed border-border rounded-lg p-3 w-[100px] text-center opacity-70">
            <p className="text-sm font-medium">Marcus Kane</p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-tight">Account Exec</p>
          </div>
        </div>
      </div>
    </div>
  );
}