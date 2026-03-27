'use client';

import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface GalleryItem {
  id: string;
  image: string;
  title: string;
  category: string;
  description?: string;
}

interface GalleryLightboxProps {
  items: GalleryItem[];
  categories?: string[];
}

export function GalleryLightbox({ items, categories = [] }: GalleryLightboxProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const allCategories = ['All', ...new Set(items.map(item => item.category))];
  const filteredItems = activeCategory === 'All'
    ? items
    : items.filter(item => item.category === activeCategory);

  const handlePrev = () => {
    if (selectedIndex === null) return;
    setSelectedIndex(selectedIndex === 0 ? filteredItems.length - 1 : selectedIndex - 1);
  };

  const handleNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex(selectedIndex === filteredItems.length - 1 ? 0 : selectedIndex + 1);
  };

  const closeModal = () => {
    setSelectedIndex(null);
  };

  return (
    <div className="w-full">
      {/* Category Filter */}
      {allCategories.length > 1 && (
        <div className="flex flex-wrap gap-3 mb-8 justify-center">
          {allCategories.map(category => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setSelectedIndex(null);
              }}
              className={`px-6 py-2 rounded-full font-semibold transition-smooth ${
                activeCategory === category
                  ? 'bg-red-600 text-white shadow-elegant-lg'
                  : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      {/* Gallery Grid */}
      <div className="gallery-masonry">
        {filteredItems.map((item, idx) => (
          <div
            key={item.id}
            onClick={() => setSelectedIndex(idx)}
            className="relative group cursor-pointer rounded-2xl overflow-hidden shadow-elegant-md hover-shadow-lg transition-smooth"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity text-white text-center">
                <p className="font-semibold mb-1">{item.title}</p>
                <p className="text-xs">{item.category}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          {/* Close Button */}
          <button
            onClick={closeModal}
            className="absolute top-4 right-4 text-white hover:bg-white/20 p-2 rounded-full transition-smooth"
            aria-label="Close"
          >
            <X size={24} />
          </button>

          {/* Previous Button */}
          <button
            onClick={handlePrev}
            className="absolute left-4 text-white hover:bg-white/20 p-3 rounded-full transition-smooth"
            aria-label="Previous"
          >
            <ChevronLeft size={28} />
          </button>

          {/* Image Container */}
          <div className="flex flex-col items-center max-w-4xl w-full">
            <img
              src={filteredItems[selectedIndex].image}
              alt={filteredItems[selectedIndex].title}
              className="max-h-96 md:max-h-screen object-contain rounded-2xl mb-4"
            />

            {/* Image Info */}
            <div className="text-center text-white">
              <h3 className="text-xl font-bold mb-1">{filteredItems[selectedIndex].title}</h3>
              <p className="text-sm text-gray-300 mb-4">{filteredItems[selectedIndex].category}</p>
              {filteredItems[selectedIndex].description && (
                <p className="text-sm text-gray-400">{filteredItems[selectedIndex].description}</p>
              )}
            </div>

            {/* Image Counter */}
            <p className="text-white text-sm mt-4">
              {selectedIndex + 1} / {filteredItems.length}
            </p>
          </div>

          {/* Next Button */}
          <button
            onClick={handleNext}
            className="absolute right-4 text-white hover:bg-white/20 p-3 rounded-full transition-smooth"
            aria-label="Next"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}
    </div>
  );
}
