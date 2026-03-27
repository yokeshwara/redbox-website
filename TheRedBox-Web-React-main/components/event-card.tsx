'use client';

import { Calendar, Users, MapPin } from 'lucide-react';

interface EventCardProps {
  id: string;
  title: string;
  description: string;
  image: string;
  eventType: string;
  date: Date;
  capacity: number;
  location: string;
  price: number;
}

export function EventCard({
  id,
  title,
  description,
  image,
  eventType,
  date,
  capacity,
  location,
  price
}: EventCardProps) {
  const formattedDate = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(date);

  return (
    <div className="card-premium-lg hover-scale">
      {/* Image Container */}
      <div className="relative h-56 mb-4 rounded-xl overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Event Type Badge */}
        <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full font-semibold text-xs">
          {eventType}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3">
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-1">{title}</h3>
          <p className="text-sm text-gray-600 line-clamp-2">{description}</p>
        </div>

        {/* Event Details */}
        <div className="space-y-2 py-3 border-y border-gray-200">
          <div className="flex items-center gap-3 text-sm">
            <Calendar size={16} className="text-red-600 flex-shrink-0" />
            <span className="font-semibold text-gray-900">{formattedDate}</span>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <MapPin size={16} className="text-red-600 flex-shrink-0" />
            <span className="text-gray-600">{location}</span>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <Users size={16} className="text-red-600 flex-shrink-0" />
            <span className="text-gray-600">Up to {capacity} guests</span>
          </div>
        </div>

        {/* Price and CTA */}
        <div className="flex items-center justify-between pt-3">
          <div>
            <p className="text-xs text-gray-600 mb-1">Starting from</p>
            <span className="text-2xl font-bold text-red-600">₹{price.toLocaleString()}</span>
          </div>
          <button className="btn-premium-primary text-sm py-2">
            Book Event
          </button>
        </div>
      </div>
    </div>
  );
}
