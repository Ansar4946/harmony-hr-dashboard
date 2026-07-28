'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { AssetMetrics } from '@/components/hr-admin/assets/AssetMetrics';
import { AssetInventory } from '@/components/hr-admin/assets/AssetInventory';
import { AssetCheckout } from '@/components/hr-admin/assets/AssetCheckout';
import { RecentlyAssigned } from '@/components/hr-admin/assets/RecentlyAssigned';
import { AssetReports } from '@/components/hr-admin/assets/AssetReports';
import { InventoryAudit } from '@/components/hr-admin/assets/InventoryAudit';
import { Plus } from 'lucide-react';

export default function AssetsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [assetType, setAssetType] = useState('All Asset Types');
  const [assetStatus, setAssetStatus] = useState('All Statuses');
  const [assetDepartment, setAssetDepartment] = useState('All Departments');

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Asset Management</h1>
          <p className="text-sm text-muted-foreground">
            Track and manage company property across all departments.
          </p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <Badge variant="outline" className="bg-purple-100 text-purple-800 border-purple-200 px-3 py-1">
            <span className="material-symbols-outlined text-sm mr-1">verified_user</span>
            HR Admin Role
          </Badge>
          <Button className="bg-purple-600 hover:bg-purple-700 flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Add Asset
          </Button>
        </div>
      </div>

      {/* Main Content with Sidebar */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left/Center Column */}
        <div className="flex-1 space-y-6">
          {/* Asset Metrics */}
          <AssetMetrics />

          {/* Asset Inventory */}
          <AssetInventory
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            assetType={assetType}
            setAssetType={setAssetType}
            assetStatus={assetStatus}
            setAssetStatus={setAssetStatus}
            assetDepartment={assetDepartment}
            setAssetDepartment={setAssetDepartment}
          />

          {/* Asset Reports */}
          <AssetReports />
        </div>

        {/* Right Sidebar */}
        <div className="w-full lg:w-80 space-y-6">
          <AssetCheckout />
          <RecentlyAssigned />
          <InventoryAudit />
        </div>
      </div>
    </div>
  );
}