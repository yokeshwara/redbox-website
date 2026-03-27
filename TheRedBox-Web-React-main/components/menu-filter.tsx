'use client';

import { useState } from 'react';
import { Filter, X } from 'lucide-react';

interface MenuFilterProps {
  categories: string[];
  onCategoryChange: (category: string) => void;
  onTypeChange: (type: string) => void;
  selectedCategory: string;
  selectedType: string;
}

export function MenuFilter({
  categories,
  onCategoryChange,
  onTypeChange,
  selectedCategory,
  selectedType
}: MenuFilterProps) {
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  return (
    <>
      {/* Desktop Filters */}
      <div className="hidden md:flex flex-col gap-6 p-6 bg-gray-50 rounded-2xl">
        <div>
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Filter size={18} />
            Filter by Category
          </h3>
          <div className="space-y-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => onCategoryChange(cat)}
                className={`w-full text-left px-4 py-2 rounded-lg transition ${
                  selectedCategory === cat
                    ? 'bg-red-600 text-white font-semibold'
                    : 'bg-white text-gray-900 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t pt-6">
          <h3 className="font-bold text-gray-900 mb-4">Filter by Type</h3>
          <div className="space-y-3">
            {['All', 'Veg', 'Non-Veg'].map((type) => (
              <button
                key={type}
                onClick={() => onTypeChange(type)}
                className={`w-full text-left px-4 py-2 rounded-lg transition ${
                  selectedType === type
                    ? 'bg-red-600 text-white font-semibold'
                    : 'bg-white text-gray-900 hover:bg-gray-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Filter Button */}
      <div className="md:hidden mb-4">
        <button
          onClick={() => setShowMobileFilters(!showMobileFilters)}
          className="w-full flex items-center justify-between bg-red-600 text-white px-4 py-3 rounded-lg font-semibold"
        >
          <span className="flex items-center gap-2">
            <Filter size={18} />
            Filters
          </span>
          <span>{selectedCategory !== 'All' || selectedType !== 'All' ? '✓' : ''}</span>
        </button>

        {showMobileFilters && (
          <div className="mt-3 bg-gray-50 rounded-xl p-4 space-y-4">
            <div>
              <h3 className="font-bold text-gray-900 mb-3 text-sm">Category</h3>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      onCategoryChange(cat);
                      setShowMobileFilters(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition ${
                      selectedCategory === cat
                        ? 'bg-red-600 text-white font-semibold'
                        : 'bg-white text-gray-900'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t pt-3">
              <h3 className="font-bold text-gray-900 mb-3 text-sm">Type</h3>
              <div className="space-y-2">
                {['All', 'Veg', 'Non-Veg'].map((type) => (
                  <button
                    key={type}
                    onClick={() => {
                      onTypeChange(type);
                      setShowMobileFilters(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition ${
                      selectedType === type
                        ? 'bg-red-600 text-white font-semibold'
                        : 'bg-white text-gray-900'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
