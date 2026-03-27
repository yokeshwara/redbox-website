'use client';

import { Clock, MapPin } from 'lucide-react';
import { useState, useEffect } from 'react';

interface OfferCardProps {
  id: string;
  title: string;
  description: string;
  image: string;
  discountPercent: number;
  validFrom: Date;
  validUntil: Date;
  applicableBranches: string[];
  couponCode?: string;
  offerType: 'discount' | 'combo' | 'loyalty' | 'seasonal';
  ctaText?: string;
  ctaLink?: string;
}

export function OfferCard({
  id,
  title,
  description,
  image,
  discountPercent,
  validFrom,
  validUntil,
  applicableBranches,
  couponCode,
  offerType,
  ctaText = 'View Menu',
  ctaLink = '/menu'
}: OfferCardProps) {
  const [timeRemaining, setTimeRemaining] = useState('');

  useEffect(() => {
    const calculateTimeRemaining = () => {
      const now = new Date();
      const diffTime = validUntil.getTime() - now.getTime();
      
      if (diffTime <= 0) {
        setTimeRemaining('Expired');
        return;
      }

      const days = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diffTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      
      if (days > 0) {
        setTimeRemaining(`${days}d ${hours}h remaining`);
      } else if (hours > 0) {
        setTimeRemaining(`${hours}h remaining`);
      } else {
        setTimeRemaining('Ending soon');
      }
    };

    calculateTimeRemaining();
    const timer = setInterval(calculateTimeRemaining, 60000);
    return () => clearInterval(timer);
  }, [validUntil]);

  const typeColors = {
    discount: 'bg-red-600',
    combo: 'bg-blue-600',
    loyalty: 'bg-purple-600',
    seasonal: 'bg-amber-600'
  };

  return (
    <div className="card-premium-lg hover-scale">
      {/* Image Container */}
      <div className="relative h-48 mb-4 rounded-xl overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Discount Badge */}
        <div className={`absolute top-4 right-4 ${typeColors[offerType]} text-white px-4 py-2 rounded-xl font-bold text-lg shadow-elegant-lg`}>
          {discountPercent}% OFF
        </div>

        {/* Offer Type Badge */}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
          <span className="text-xs font-semibold text-gray-900 capitalize">
            {offerType}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3">
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-1">{title}</h3>
          <p className="text-sm text-gray-600">{description}</p>
        </div>

        {/* Coupon Code */}
        {couponCode && (
          <div className="bg-gray-100 rounded-lg px-3 py-2 flex items-center justify-between">
            <span className="text-xs text-gray-600">Coupon Code:</span>
            <code className="text-sm font-mono font-bold text-red-600">{couponCode}</code>
          </div>
        )}

        {/* Applicable Branches */}
        {applicableBranches.length > 0 && (
          <div className="flex items-start gap-2">
            <MapPin size={16} className="text-red-600 mt-0.5 flex-shrink-0" />
            <div className="text-xs text-gray-600">
              <p className="font-semibold mb-1">Valid at {applicableBranches.length} branches</p>
              <div className="flex flex-wrap gap-1">
                {applicableBranches.slice(0, 3).map((branch) => (
                  <span key={branch} className="badge-premium-red">
                    {branch}
                  </span>
                ))}
                {applicableBranches.length > 3 && (
                  <span className="badge-premium text-gray-600 bg-gray-100">
                    +{applicableBranches.length - 3} more
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Time Remaining */}
        <div className="flex items-center gap-2 text-sm text-red-600 font-semibold">
          <Clock size={16} />
          {timeRemaining}
        </div>

        {/* CTA Button */}
        <a
          href={ctaLink}
          className="btn-premium-primary w-full text-center mt-4 block"
        >
          {ctaText}
        </a>
      </div>
    </div>
  );
}
