'use client';

import { Check } from 'lucide-react';

interface Benefit {
  name: string;
  icon?: string;
}

interface LoyaltyTierCardProps {
  tierName: string;
  color: string;
  minPoints: number;
  maxPoints?: number;
  benefits: Benefit[];
  isActive?: boolean;
  currentPoints?: number;
  icon?: string;
}

export function LoyaltyTierCard({
  tierName,
  color,
  minPoints,
  maxPoints,
  benefits,
  isActive = false,
  currentPoints = 0,
  icon
}: LoyaltyTierCardProps) {
  const progress = maxPoints ? Math.min((currentPoints / maxPoints) * 100, 100) : 0;

  return (
    <div className={`card-premium-lg ${isActive ? 'ring-2 ring-offset-2' : ''}`} style={{ ringColor: color }}>
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <p className="text-sm font-semibold text-gray-600 mb-2">TIER</p>
          <h3 className="text-3xl font-bold" style={{ color }}>{tierName}</h3>
        </div>
        <div className="text-4xl">{icon}</div>
      </div>

      {/* Points Info */}
      <div className="bg-gray-50 rounded-xl p-4 mb-6">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm font-semibold text-gray-700">Points Range</span>
          <span className="text-sm font-bold" style={{ color }}>{minPoints.toLocaleString()} - {maxPoints?.toLocaleString() || '∞'}</span>
        </div>
        {maxPoints && (
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="h-2 rounded-full transition-all duration-300"
              style={{ 
                width: `${progress}%`,
                backgroundColor: color 
              }}
            />
          </div>
        )}
      </div>

      {/* Benefits */}
      <div className="space-y-3 mb-6">
        <p className="text-sm font-semibold text-gray-900">Benefits</p>
        {benefits.map((benefit, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <Check size={18} style={{ color }} className="flex-shrink-0" />
            <span className="text-sm text-gray-700">{benefit.name}</span>
          </div>
        ))}
      </div>

      {/* CTA */}
      {isActive && (
        <div
          className="w-full py-3 rounded-lg font-semibold text-white text-center cursor-pointer hover:opacity-90 transition-smooth"
          style={{ backgroundColor: color }}
        >
          Current Tier
        </div>
      )}
    </div>
  );
}
