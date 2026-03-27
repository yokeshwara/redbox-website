'use client';

import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { MediaItem } from '@/lib/menu-api';

interface VideoPlayerModalProps {
  videos: MediaItem[];
  itemName: string;
  isOpen: boolean;
  onClose: () => void;
}

export function VideoPlayerModal({
  videos,
  itemName,
  isOpen,
  onClose
}: VideoPlayerModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!isOpen || videos.length === 0) return null;

  const currentVideo = videos[currentIndex];

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? videos.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === videos.length - 1 ? 0 : prev + 1));
  };

  // Check if URL is YouTube
  const isYouTube = currentVideo.url.includes('youtube.com') || currentVideo.url.includes('youtu.be');
  let videoId = '';
  
  if (isYouTube) {
    const url = new URL(currentVideo.url);
    videoId = url.searchParams.get('v') || url.pathname.split('/').pop() || '';
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 p-4">
      <div className="relative w-full max-w-4xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-white hover:text-gray-300 transition"
          aria-label="Close video"
        >
          <X size={28} />
        </button>

        {/* Video Player */}
        <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
          {isYouTube && videoId ? (
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${videoId}`}
              title={`${itemName} - Video ${currentIndex + 1}`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          ) : (
            <video
              width="100%"
              height="100%"
              controls
              className="w-full h-full"
              key={currentVideo.url}
            >
              <source src={currentVideo.url} />
              Your browser does not support the video tag.
            </video>
          )}
        </div>

        {/* Navigation Controls */}
        {videos.length > 1 && (
          <>
            {/* Previous Button */}
            <button
              onClick={goToPrevious}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-14 text-white hover:text-gray-300 transition"
              aria-label="Previous video"
            >
              <ChevronLeft size={32} />
            </button>

            {/* Next Button */}
            <button
              onClick={goToNext}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-14 text-white hover:text-gray-300 transition"
              aria-label="Next video"
            >
              <ChevronRight size={32} />
            </button>

            {/* Counter */}
            <div className="text-center text-white mt-3 text-sm">
              {currentIndex + 1} / {videos.length}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
