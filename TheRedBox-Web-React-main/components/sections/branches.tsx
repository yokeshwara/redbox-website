'use client';

import { useEffect, useMemo, useState } from 'react';
import { branches as defaultBranches, Branch } from '@/lib/branches-data';
import { fetchBranches } from '@/lib/branches-api';
import { BranchCard } from '@/components/branch-card';
import Link from 'next/link';
import { MapPin, ChevronDown } from 'lucide-react';

export function BranchesSection() {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedBranchId, setSelectedBranchId] = useState('');
  const cities = useMemo(
    () => Array.from(new Set(branches.map((branch) => branch.city).filter(Boolean))).sort(),
    [branches]
  );
  const cityBranches = useMemo(
    () => branches.filter((branch) => branch.city === selectedCity),
    [branches, selectedCity]
  );
  const selectedBranch =
    cityBranches.find((branch) => branch.id === selectedBranchId) ||
    cityBranches[0] ||
    branches.find((branch) => branch.id === selectedBranchId) ||
    branches[0];

  // Fetch branches from API on mount
  useEffect(() => {
    const loadBranches = async () => {
      try {
        console.log('[v0] BranchesSection: Starting to fetch branches from API...');
        setLoading(true);
        const apiBranches = await fetchBranches();
        console.log('[v0] BranchesSection: API branches received:', apiBranches);
        
        // Use API branches if available, otherwise fallback to default data
        const branchesToUse = apiBranches.length > 0 ? apiBranches : defaultBranches;
        console.log('[v0] BranchesSection: Using branches:', branchesToUse.length, 'branches');
        
        setBranches(branchesToUse);
        setSelectedCity(branchesToUse[0]?.city || '');
        setSelectedBranchId(branchesToUse[0].id);
        console.log('[v0] BranchesSection: Branches state updated successfully');
      } catch (err) {
        console.error('[v0] BranchesSection: Error loading branches:', err);
        console.log('[v0] BranchesSection: Falling back to default branches');
        // Fallback to default branches on error
        setBranches(defaultBranches);
        setSelectedCity(defaultBranches[0]?.city || '');
        setSelectedBranchId(defaultBranches[0].id);
      } finally {
        setLoading(false);
        console.log('[v0] BranchesSection: Loading state set to false');
      }
    };

    loadBranches();
  }, []);

  useEffect(() => {
    if (!selectedCity || cityBranches.length === 0) {
      return;
    }

    const hasSelectedBranchInCity = cityBranches.some((branch) => branch.id === selectedBranchId);
    if (!hasSelectedBranchInCity) {
      setSelectedBranchId(cityBranches[0].id);
    }
  }, [cityBranches, selectedBranchId, selectedCity]);

  // Show loading skeleton
  if (loading && branches.length === 0) {
    return (
      <section className="w-full py-20 md:py-32 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="animate-pulse space-y-8">
            <div className="text-center">
              <div className="h-6 bg-gray-200 rounded w-24 mx-auto mb-4"></div>
              <div className="h-12 bg-gray-200 rounded w-1/2 mx-auto mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3 mx-auto"></div>
            </div>
            <div className="h-80 bg-gray-200 rounded-2xl"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full py-20 md:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        {/* Branch Dropdown */}
        <div className="flex justify-center mb-12">
          <div className="relative w-full md:w-80">
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full px-6 py-3 pr-12 bg-slate-900 border-2 border-red-600 rounded-lg appearance-none cursor-pointer font-semibold text-white hover:border-red-500 focus:outline-none focus:border-red-500 transition"
            >
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-red-600" size={20} />
          </div>
        </div>

        {/* Our Branches Header */}
        <div className="text-center mb-12">
          <h3 className="text-4xl md:text-5xl font-bold text-white">
            Our Branches
          </h3>
        </div>

        {/* Branches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {(cityBranches.length > 0 ? cityBranches : branches).map((branch) => (
            <div
              key={branch.id}
              className="bg-slate-900 rounded-2xl p-6 hover:bg-slate-800 transition-colors cursor-pointer group"
              onClick={() => setSelectedBranchId(branch.id)}
            >
              <h3 className="text-2xl font-bold text-red-600 mb-4 group-hover:text-red-500">
                {branch.name}
              </h3>
              <div className="space-y-3">
                <div className="flex gap-2 items-start">
                  <MapPin size={18} className="text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-300 text-sm">{branch.address}</p>
                </div>
                <div className="flex gap-2 items-center">
                  <span className="text-red-600">📞</span>
                  <a
                    href={`tel:${branch.phone}`}
                    className="text-gray-300 text-sm hover:text-red-600 transition"
                  >
                    {branch.phone}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>


      </div>
    </section>
  );
}
