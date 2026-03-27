'use client';

import dynamic from 'next/dynamic';
import { useMemo } from 'react';
import type { Branch } from '@/lib/branches-data';

interface BranchLocationsGoogleMapProps {
  branches: Branch[];
  selectedBranchId?: string;
  onSelectBranch?: (branchId: string) => void;
  heightClassName?: string;
  initialView?: 'bounds' | 'india';
}

function hasCoordinates(branch: Branch) {
  return Number.isFinite(branch.latitude) && Number.isFinite(branch.longitude) && (branch.latitude !== 0 || branch.longitude !== 0);
}

const DynamicGoogleMap = dynamic(
  () => import('@/components/branch-locations-google-map-inner').then((module) => module.BranchLocationsGoogleMapInner),
  { ssr: false }
);

export function BranchLocationsGoogleMap({
  branches,
  selectedBranchId,
  onSelectBranch,
  heightClassName = 'h-[500px]',
  initialView = 'bounds',
}: BranchLocationsGoogleMapProps) {
  const mappedBranches = useMemo(() => branches.filter(hasCoordinates), [branches]);

  if (mappedBranches.length === 0) {
    return (
      <div className={`flex items-center justify-center rounded-3xl border-2 border-dashed border-red-200 bg-red-50 p-8 text-center text-sm text-gray-600 ${heightClassName}`}>
        Branch coordinates are not available yet.
      </div>
    );
  }

  return (
    <DynamicGoogleMap
      branches={mappedBranches}
      selectedBranchId={selectedBranchId}
      onSelectBranch={onSelectBranch}
      heightClassName={heightClassName}
      initialView={initialView}
    />
  );
}
