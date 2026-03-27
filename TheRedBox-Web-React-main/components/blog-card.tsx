'use client';

import Link from 'next/link';
import { Calendar, User, ArrowRight } from 'lucide-react';

interface BlogCardProps {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  date: Date;
  category: string;
  slug: string;
  readTime?: number;
}

export function BlogCard({
  id,
  title,
  excerpt,
  image,
  author,
  date,
  category,
  slug,
  readTime = 5
}: BlogCardProps) {
  const formattedDate = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(date);

  return (
    <Link href={`/blog/${slug}`}>
      <div className="card-premium-lg hover-scale cursor-pointer">
        {/* Image Container */}
        <div className="relative h-56 mb-4 rounded-xl overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />

          {/* Category Badge */}
          <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full font-semibold text-xs">
            {category}
          </div>

          {/* Read Time */}
          <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
            <span className="text-xs font-semibold text-gray-900">
              {readTime} min read
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-3">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 hover:text-red-600 transition-colors">
              {title}
            </h3>
            <p className="text-sm text-gray-600 line-clamp-2">
              {excerpt}
            </p>
          </div>

          {/* Meta Information */}
          <div className="space-y-2 py-3 border-t border-gray-200 text-xs text-gray-600">
            <div className="flex items-center gap-2">
              <User size={14} className="text-red-600" />
              <span>{author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={14} className="text-red-600" />
              <span>{formattedDate}</span>
            </div>
          </div>

          {/* Read More Button */}
          <div className="flex items-center gap-2 text-red-600 font-semibold hover:gap-3 transition-all group">
            Read Article
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  );
}
