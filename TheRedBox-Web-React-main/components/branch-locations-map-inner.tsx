'use client';

import { useEffect } from 'react';
import type { Branch } from '@/lib/branches-data';
import L from 'leaflet';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';

interface BranchLocationsMapInnerProps {
  branches: Branch[];
  selectedBranchId?: string;
  onSelectBranch?: (branchId: string) => void;
  heightClassName?: string;
  initialView?: 'bounds' | 'india';
}

function createRedboxIcon(selected: boolean) {
  return L.icon({
    iconUrl: '/redbox-map-marker.png',
    iconRetinaUrl: '/redbox-map-marker.png',
    iconSize: selected ? [60, 60] : [48, 48],
    iconAnchor: selected ? [30, 44] : [24, 36],
    popupAnchor: [0, -34],
    shadowUrl: undefined,
  });
}

function MapViewport({
  branches,
  selectedBranchId,
  initialView,
}: {
  branches: Branch[];
  selectedBranchId?: string;
  initialView?: 'bounds' | 'india';
}) {
  const map = useMap();
  const selectedBranch = branches.find((branch) => branch.id === selectedBranchId) || branches[0];

  useEffect(() => {
    if (!branches.length) {
      return;
    }

    map.attributionControl.setPrefix(false);

    setTimeout(() => {
      map.invalidateSize();
    }, 0);

    if (branches.length === 1) {
      map.setView([selectedBranch.latitude, selectedBranch.longitude], 15);
      return;
    }

    if (selectedBranchId) {
      map.setView([selectedBranch.latitude, selectedBranch.longitude], 13, { animate: true });
      return;
    }

    if (initialView === 'india') {
      map.setView([22.5937, 78.9629], 5);
      return;
    }

    const bounds = L.latLngBounds(
      branches.map((branch) => [branch.latitude, branch.longitude] as [number, number])
    );
    map.fitBounds(bounds, { padding: [40, 40] });
  }, [branches, initialView, map, selectedBranch, selectedBranchId]);

  return null;
}

export function BranchLocationsMapInner({
  branches,
  selectedBranchId,
  onSelectBranch,
  heightClassName = 'h-[500px]',
  initialView = 'bounds',
}: BranchLocationsMapInnerProps) {
  const selectedBranch =
    branches.find((branch) => branch.id === selectedBranchId) || branches[0];

  return (
    <div className={`overflow-hidden rounded-3xl ${heightClassName}`}>
      <MapContainer
        center={[selectedBranch.latitude, selectedBranch.longitude]}
        zoom={12}
        scrollWheelZoom
        className="h-full w-full"
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapViewport branches={branches} selectedBranchId={selectedBranchId} initialView={initialView} />
        {branches.map((branch) => {
          const selected = branch.id === selectedBranch.id;
          return (
            <Marker
              key={branch.id}
              position={[branch.latitude, branch.longitude]}
              icon={createRedboxIcon(selected)}
              eventHandlers={{
                click: () => onSelectBranch?.(branch.id),
              }}
            >
              <Popup>
                <div className="max-w-[220px] space-y-2">
                  <div className="text-sm font-bold text-gray-900">{branch.name}</div>
                  <div className="text-xs text-gray-600">{branch.address}</div>
                  <div className="text-xs text-gray-900">{branch.phone}</div>
                  <a
                    href={branch.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-full bg-red-600 px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    Directions
                  </a>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
