'use client';

import { ReactNode } from 'react';

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  variant?: 'default' | 'icon-large';
  href?: string;
}

export function FeatureCard({
  icon,
  title,
  description,
  variant = 'default',
  href
}: FeatureCardProps) {
  const content = (
    <div className="feature-item group">
      <div className={variant === 'icon-large' ? 'w-20 h-20 bg-red-50 rounded-3xl flex items-center justify-center text-4xl mb-6 group-hover:bg-red-600 group-hover:text-white transition-smooth shadow-elegant-md' : 'feature-icon'}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-700 text-sm leading-relaxed">{description}</p>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="card-premium hover-lift">
        {content}
      </a>
    );
  }

  return <div className="card-premium hover-lift">{content}</div>;
}
