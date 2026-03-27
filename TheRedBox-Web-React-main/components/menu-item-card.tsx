'use client';

import { Heart, Camera, Play } from 'lucide-react';
import { useState } from 'react';
import { ImageGalleryModal } from './image-gallery-modal';
import { VideoPlayerModal } from './video-player-modal';
import type { MediaItem } from '@/lib/menu-api';

interface MenuItemCardProps {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  images?: MediaItem[];
  videos?: MediaItem[];
  category: string;
  foodType?: 'veg' | 'non-veg';
  isChefRecommended?: boolean;
  isPopular?: boolean;
  rating?: number;
  reviews?: number;
  allergens?: string[];
  spiceLevel?: number;
}

export function MenuItemCard({
  id,
  name,
  description,
  price,
  image,
  images = [],
  videos = [],
  category,
  foodType,
  isChefRecommended,
  isPopular,
  rating,
  reviews,
  allergens,
  spiceLevel
}: MenuItemCardProps) {
  const [isFavorited, setIsFavorited] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  // Use first image from images array or fallback to image prop
  const displayImage = images.length > 0 ? images[0].url : image || '/placeholder.svg?height=256&width=256';
  const hasMultipleImages = images.length > 1;
  const hasVideos = videos.length > 0;

  // Map food type to badge display
  const foodTypeBadge = foodType === 'veg' ? 'Veg' : foodType === 'non-veg' ? 'Non-Veg' : null;
  const foodTypeColor = foodType === 'veg' ? 'bg-green-600' : 'bg-red-600';

  return (
    <>
      <div className="bg-white border-2 border-red-600 rounded-2xl overflow-hidden hover:shadow-2xl hover:scale-105 transition-all duration-300 group">
        {/* Image Container */}
        <div 
          className="relative h-64 mb-4 rounded-xl overflow-hidden cursor-pointer bg-gray-100"
          onClick={() => images.length > 0 && setGalleryOpen(true)}
        >
          <img
            src={displayImage}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />

          {/* Overlay on hover */}
          {images.length > 0 && (
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
              <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center gap-2">
                <Camera size={32} />
                <span className="text-sm font-semibold">View Gallery</span>
              </div>
            </div>
          )}

          {/* Media Badges */}
          <div className="absolute top-3 right-3 flex gap-2">
            {hasMultipleImages && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setGalleryOpen(true);
                }}
                className="bg-white text-gray-900 px-3 py-1 rounded-full text-xs font-semibold hover:bg-gray-100 transition flex items-center gap-1 shadow-md"
              >
                <Camera size={14} />
                {images.length}
              </button>
            )}
            {hasVideos && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setVideoOpen(true);
                }}
                className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-semibold hover:bg-red-700 transition flex items-center gap-1 shadow-md"
              >
                <Play size={14} />
                {videos.length}
              </button>
            )}
          </div>

          {/* Food Type Badge */}
          {foodTypeBadge && (
            <div className={`absolute top-3 left-3 ${foodTypeColor} text-white px-3 py-1 rounded-full text-xs font-semibold border border-opacity-50`}>
              {foodTypeBadge}
            </div>
          )}

          {/* Favorite Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsFavorited(!isFavorited);
            }}
            className="absolute bottom-3 right-3 bg-white rounded-full p-2 hover:bg-gray-100 transition-smooth shadow-md"
            aria-label="Add to favorites"
          >
            <Heart
              size={20}
              className={isFavorited ? 'fill-red-600 text-red-600' : 'text-gray-400'}
            />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-3">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">{name}</h3>
            <p className="text-sm text-gray-600 line-clamp-2">{description}</p>
          </div>

          {/* Rating */}
          {rating && (
            <div className="flex items-center gap-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>{i < Math.round(rating) ? '★' : '☆'}</span>
                ))}
              </div>
              <span className="text-xs text-gray-600">({reviews || 0} reviews)</span>
            </div>
          )}

          {/* Spice Level */}
          {spiceLevel && (
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-gray-700">Spice:</span>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className={`w-2 h-2 rounded-full ${
                      i < spiceLevel ? 'bg-red-600' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Allergens */}
          {allergens && allergens.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {allergens.map((allergen) => (
                <span key={allergen} className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded">
                  {allergen}
                </span>
              ))}
            </div>
          )}

          {/* Price and CTA */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-200">
            <span className="text-2xl font-bold text-red-600">₹{Math.round(price)}</span>
            <button className="bg-red-600 text-white text-sm py-2 px-4 rounded-lg hover:bg-red-700 transition font-semibold">
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      <ImageGalleryModal
        images={images}
        itemName={name}
        isOpen={galleryOpen}
        onClose={() => setGalleryOpen(false)}
      />
      <VideoPlayerModal
        videos={videos}
        itemName={name}
        isOpen={videoOpen}
        onClose={() => setVideoOpen(false)}
      />
    </>
  );
}
