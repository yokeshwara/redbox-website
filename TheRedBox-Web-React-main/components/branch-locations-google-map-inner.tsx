'use client';

import { useEffect, useRef, useState } from 'react';
import type { Branch } from '@/lib/branches-data';
import { loadGoogleMaps } from '@/lib/google-maps';

interface BranchLocationsGoogleMapInnerProps {
  branches: Branch[];
  selectedBranchId?: string;
  onSelectBranch?: (branchId: string) => void;
  heightClassName?: string;
  initialView?: 'bounds' | 'india';
}

const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';

function getMarkerIcon(selected: boolean) {
  return {
    url: '/redbox-map-marker.png',
    scaledSize: new google.maps.Size(selected ? 60 : 48, selected ? 60 : 48),
    anchor: new google.maps.Point(selected ? 30 : 24, selected ? 44 : 36),
  };
}

export function BranchLocationsGoogleMapInner({
  branches,
  selectedBranchId,
  onSelectBranch,
  heightClassName = 'h-[500px]',
  initialView = 'bounds',
}: BranchLocationsGoogleMapInnerProps) {
  const mapElementRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<google.maps.Map | null>(null);
  const infoWindowRef = useRef<google.maps.InfoWindow | null>(null);
  const markerRefs = useRef<google.maps.Marker[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!GOOGLE_MAPS_API_KEY) {
      setError('NEXT_PUBLIC_GOOGLE_MAPS_API_KEY is not set.');
      return;
    }

    if (!mapElementRef.current) {
      return;
    }

    let cancelled = false;

    loadGoogleMaps(GOOGLE_MAPS_API_KEY)
      .then(() => {
        if (cancelled || !mapElementRef.current) {
          return;
        }

        const selectedBranch =
          branches.find((branch) => branch.id === selectedBranchId) || branches[0];

        if (!mapRef.current) {
          mapRef.current = new google.maps.Map(mapElementRef.current, {
            center: { lat: selectedBranch.latitude, lng: selectedBranch.longitude },
            zoom: 5,
            mapTypeControl: false,
            streetViewControl: false,
            fullscreenControl: false,
          });
          infoWindowRef.current = new google.maps.InfoWindow();
        }

        markerRefs.current.forEach((marker) => marker.setMap(null));
        markerRefs.current = [];

        const bounds = new google.maps.LatLngBounds();

        branches.forEach((branch) => {
          const isSelected = branch.id === selectedBranch.id;
          const marker = new google.maps.Marker({
            position: { lat: branch.latitude, lng: branch.longitude },
            map: mapRef.current!,
            title: branch.name,
            icon: getMarkerIcon(isSelected),
          });

          marker.addListener('click', () => {
            onSelectBranch?.(branch.id);
            markerRefs.current.forEach((entry) => {
              const markerBranch = branches.find((item) => item.name === entry.getTitle());
              entry.setIcon(getMarkerIcon(markerBranch?.id === branch.id));
            });

            infoWindowRef.current?.setContent(`
              <div style="max-width:220px;padding:4px 2px;">
                <div style="font-weight:700;font-size:14px;color:#111827;margin-bottom:6px;">${branch.name}</div>
                <div style="font-size:12px;color:#4b5563;margin-bottom:6px;">${branch.address}</div>
                <div style="font-size:12px;color:#111827;margin-bottom:10px;">${branch.phone}</div>
                <a href="${branch.mapUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#dc2626;color:#fff;text-decoration:none;border-radius:9999px;padding:6px 12px;font-size:12px;font-weight:600;">Directions</a>
              </div>
            `);
            infoWindowRef.current?.open({
              anchor: marker,
              map: mapRef.current!,
            });
          });

          bounds.extend(marker.getPosition()!);
          markerRefs.current.push(marker);
        });

        if (branches.length === 1) {
          mapRef.current.setCenter({
            lat: selectedBranch.latitude,
            lng: selectedBranch.longitude,
          });
          mapRef.current.setZoom(15);
          return;
        }

        if (selectedBranchId) {
          mapRef.current.setCenter({
            lat: selectedBranch.latitude,
            lng: selectedBranch.longitude,
          });
          mapRef.current.setZoom(13);
          return;
        }

        if (initialView === 'india') {
          mapRef.current.setCenter({ lat: 22.5937, lng: 78.9629 });
          mapRef.current.setZoom(5);
          return;
        }

        mapRef.current.fitBounds(bounds, 40);
      })
      .catch((loadError) => {
        if (!cancelled) {
          setError(loadError instanceof Error ? loadError.message : 'Failed to load Google Maps.');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [branches, initialView, onSelectBranch, selectedBranchId]);

  if (error) {
    return (
      <div className={`flex items-center justify-center rounded-3xl border-2 border-dashed border-red-200 bg-red-50 p-8 text-center text-sm text-gray-600 ${heightClassName}`}>
        {error}
      </div>
    );
  }

  return (
    <div className={`overflow-hidden rounded-3xl ${heightClassName}`}>
      <div ref={mapElementRef} className="h-full w-full" />
    </div>
  );
}
