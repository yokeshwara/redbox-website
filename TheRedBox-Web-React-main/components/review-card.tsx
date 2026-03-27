'use client';

import { ThumbsUp, MapPin } from 'lucide-react';
import { useState } from 'react';

interface ReviewCardProps {
  id: string;
  customerName: string;
  rating: number;
  date: Date;
  content: string;
  branch: string;
  images?: string[];
  helpful?: number;
  response?: {
    text: string;
    date: Date;
  };
}

export function ReviewCard({
  id,
  customerName,
  rating,
  date,
  content,
  branch,
  images,
  helpful = 0,
  response
}: ReviewCardProps) {
  const [isHelpful, setIsHelpful] = useState(false);
  const [helpfulCount, setHelpfulCount] = useState(helpful);

  const handleHelpful = () => {
    setIsHelpful(!isHelpful);
    setHelpfulCount(isHelpful ? helpfulCount - 1 : helpfulCount + 1);
  };

  const formattedDate = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(date);

  return (
    <div className="card-premium">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center text-white font-bold">
              {customerName.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="font-semibold text-gray-900">{customerName}</p>
              <p className="text-xs text-gray-600">{formattedDate}</p>
            </div>
          </div>
        </div>

        {/* Rating Stars */}
        <div className="flex text-yellow-400">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="text-lg">
              {i < rating ? '★' : '☆'}
            </span>
          ))}
        </div>
      </div>

      {/* Branch */}
      <div className="flex items-center gap-2 mb-3 text-sm text-gray-600">
        <MapPin size={14} className="text-red-600" />
        <span>{branch}</span>
      </div>

      {/* Review Content */}
      <p className="text-gray-700 mb-4 leading-relaxed">{content}</p>

      {/* Review Images */}
      {images && images.length > 0 && (
        <div className="grid grid-cols-3 gap-2 mb-4">
          {images.slice(0, 3).map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`Review image ${idx + 1}`}
              className="w-full h-24 object-cover rounded-lg hover-shadow-lg transition-smooth cursor-pointer"
            />
          ))}
          {images.length > 3 && (
            <div className="w-full h-24 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 font-semibold">
              +{images.length - 3}
            </div>
          )}
        </div>
      )}

      {/* Response from Restaurant */}
      {response && (
        <div className="bg-blue-50 rounded-lg p-3 mb-4 border-l-4 border-blue-600">
          <p className="text-xs font-semibold text-blue-900 mb-1">Response from Redbox</p>
          <p className="text-sm text-blue-800 mb-2">{response.text}</p>
          <p className="text-xs text-blue-600">
            {new Intl.DateTimeFormat('en-US', {
              month: 'short',
              day: 'numeric'
            }).format(response.date)}
          </p>
        </div>
      )}

      {/* Helpful Button */}
      <button
        onClick={handleHelpful}
        className={`flex items-center gap-2 text-sm font-semibold transition-smooth ${
          isHelpful
            ? 'text-red-600'
            : 'text-gray-600 hover:text-red-600'
        }`}
      >
        <ThumbsUp size={16} className={isHelpful ? 'fill-current' : ''} />
        Helpful ({helpfulCount})
      </button>
    </div>
  );
}
