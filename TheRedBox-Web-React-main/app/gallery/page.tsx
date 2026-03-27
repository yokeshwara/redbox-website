'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { BreadcrumbHeader } from '@/components/breadcrumb-header';
import { Footer } from '@/components/footer';
import { Image as ImageIcon, Lightbulb, Users, Utensils, Award } from 'lucide-react';

const galleryCategories = [
  { id: 'all', name: 'All' },
  { id: 'dishes', name: 'Dishes' },
  { id: 'ambiance', name: 'Ambiance' },
  { id: 'events', name: 'Events' },
  { id: 'team', name: 'Our Team' }
];

const galleryImages = [
  {
    id: 1,
    category: 'dishes',
    title: 'Hakka Noodles',
    description: 'Crispy noodles with fresh vegetables and Indo-Chinese spices',
    image: 'https://images.unsplash.com/photo-1606787620584-aac528f81e88?w=400&h=400&fit=crop',
    featured: true
  },
  {
    id: 2,
    category: 'dishes',
    title: 'Chicken Manchurian',
    description: 'Tender chicken in a tangy Indo-Chinese sauce',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=400&fit=crop',
    featured: true
  },
  {
    id: 3,
    category: 'ambiance',
    title: 'Modern Dining Space',
    description: 'Contemporary ambiance with warm lighting',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=400&fit=crop',
    featured: false
  },
  {
    id: 4,
    category: 'dishes',
    title: 'Schezwan Fried Rice',
    description: 'Spicy fried rice with chicken and vegetables',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=400&fit=crop',
    featured: true
  },
  {
    id: 5,
    category: 'events',
    title: 'Corporate Event',
    description: 'Professional catering for corporate gatherings',
    image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=400&h=400&fit=crop',
    featured: false
  },
  {
    id: 6,
    category: 'ambiance',
    title: 'Intimate Corner',
    description: 'Perfect for romantic dinners',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=400&fit=crop',
    featured: false
  },
  {
    id: 7,
    category: 'team',
    title: 'Expert Chefs',
    description: 'Our talented culinary team',
    image: 'https://images.unsplash.com/photo-1565958011504-cd529fc2db3d?w=400&h=400&fit=crop',
    featured: false
  },
  {
    id: 8,
    category: 'events',
    title: 'Birthday Celebration',
    description: 'Happy celebrations with family and friends',
    image: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400&h=400&fit=crop',
    featured: false
  },
  {
    id: 9,
    category: 'dishes',
    title: 'Gobi Manchurian',
    description: 'Crispy cauliflower in garlic sauce',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=400&fit=crop',
    featured: false
  },
  {
    id: 10,
    category: 'ambiance',
    title: 'Outdoor Seating',
    description: 'Comfortable outdoor dining area',
    image: 'https://images.unsplash.com/photo-1502800190997-cd271d66fd87?w=400&h=400&fit=crop',
    featured: false
  },
  {
    id: 11,
    category: 'events',
    title: 'Wedding Reception',
    description: 'Grand celebrations for special occasions',
    image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=400&h=400&fit=crop',
    featured: false
  },
  {
    id: 12,
    category: 'team',
    title: 'Friendly Staff',
    description: 'Dedicated service team ready to help',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    featured: false
  }
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxImage, setLightboxImage] = useState<number | null>(null);

  const filteredImages = activeCategory === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <main className="w-full bg-white">
      <Header />
      <BreadcrumbHeader
        title="Gallery"
        subtitle="A Visual Journey Through Our Culinary World"
      />

      {/* Banner Section */}
      <div className="relative h-96 md:h-[500px] overflow-hidden mb-12 md:mb-16">
        <img
          src="https://images.unsplash.com/photo-1504674900747-b8b7b52145c1?w=1200&h=500&fit=crop"
          alt="Gallery Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-red-900/60 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Visual Feast</h1>
            <p className="text-lg md:text-xl text-gray-200">Discover the Artistry Behind Every Dish</p>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-red-600 to-red-700 text-white mb-12 md:mb-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <ImageIcon size={48} className="mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Culinary Showcase</h2>
          <p className="text-red-100 text-lg max-w-3xl mx-auto">
            Explore stunning visuals of our delectable dishes, vibrant ambiance, and memorable celebrations at The Red Box.
          </p>
        </div>
      </section>

      {/* Featured Images */}
      <section className="py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="section-header mb-12">
            <p className="section-label">FEATURED</p>
            <h2 className="section-title">Fan Favorites</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {galleryImages.filter(img => img.featured).map((image) => (
              <div
                key={image.id}
                onClick={() => setLightboxImage(image.id)}
                className="relative overflow-hidden rounded-xl cursor-pointer group hover-lift"
              >
                <img
                  src={image.image}
                  alt={image.title}
                  className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors flex items-end p-6">
                  <div className="text-white">
                    <h3 className="text-xl font-bold mb-1">{image.title}</h3>
                    <p className="text-white/90 text-sm">{image.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories & Gallery */}
      <section className="py-12 md:py-16 px-4 md:px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="section-header mb-12">
            <p className="section-label">EXPLORE</p>
            <h2 className="section-title">Complete Gallery</h2>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {galleryCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-2 rounded-full font-semibold transition-smooth ${
                  activeCategory === cat.id
                    ? 'bg-red-600 text-white shadow-elegant-lg'
                    : 'bg-white text-gray-900 border-2 border-gray-200 hover:border-red-600'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredImages.map((image) => (
              <div
                key={image.id}
                onClick={() => setLightboxImage(image.id)}
                className="relative overflow-hidden rounded-lg cursor-pointer group hover-lift"
              >
                <img
                  src={image.image}
                  alt={image.title}
                  className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/60 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <ImageIcon size={32} className="text-white" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-3">
                  <div className="text-white">
                    <p className="font-bold text-sm">{image.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Count */}
      <section className="py-8 px-4 md:px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-600">
            Showing {filteredImages.length} of {galleryImages.length} images
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 md:py-16 px-4 md:px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="section-header mb-12">
            <p className="section-label">BY THE NUMBERS</p>
            <h2 className="section-title">Our Impact</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: <Utensils size={32} />, stat: '500+', label: 'Dishes Served Daily' },
              { icon: <Users size={32} />, stat: '10K+', label: 'Happy Customers' },
              { icon: <Award size={32} />, stat: '4.8★', label: 'Average Rating' },
              { icon: <Lightbulb size={32} />, stat: '5', label: 'Branch Locations' }
            ].map((item, idx) => (
              <div key={idx} className="card-premium text-center hover-lift">
                <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-red-600 mx-auto mb-4">
                  {item.icon}
                </div>
                <p className="text-3xl font-bold text-red-600 mb-2">{item.stat}</p>
                <p className="text-gray-700 font-medium">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            {/* Navigation */}
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-0 right-0 -mt-12 text-white text-2xl font-bold hover:text-red-600 transition-colors"
            >
              ✕
            </button>

            {/* Image */}
            {filteredImages.find(img => img.id === lightboxImage) && (
              <div className="space-y-4">
                <img
                  src={filteredImages.find(img => img.id === lightboxImage)!.image}
                  alt="Lightbox"
                  className="w-full rounded-lg"
                />
                <div className="bg-gray-900 rounded-lg p-6">
                  <h3 className="text-white text-2xl font-bold mb-2">
                    {filteredImages.find(img => img.id === lightboxImage)!.title}
                  </h3>
                  <p className="text-gray-300">
                    {filteredImages.find(img => img.id === lightboxImage)!.description}
                  </p>
                </div>
              </div>
            )}

            {/* Navigation Arrows */}
            <div className="flex justify-between mt-4">
              <button
                onClick={() => {
                  const idx = filteredImages.findIndex(img => img.id === lightboxImage);
                  if (idx > 0) setLightboxImage(filteredImages[idx - 1].id);
                }}
                className="text-white text-4xl font-bold hover:text-red-600 transition-colors"
              >
                ‹
              </button>
              <button
                onClick={() => {
                  const idx = filteredImages.findIndex(img => img.id === lightboxImage);
                  if (idx < filteredImages.length - 1) setLightboxImage(filteredImages[idx + 1].id);
                }}
                className="text-white text-4xl font-bold hover:text-red-600 transition-colors"
              >
                ›
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="cta-section mt-12 md:mt-16">
        <div className="max-w-3xl mx-auto text-center cta-content">
          <h2 className="text-3xl font-bold mb-4">See It. Taste It. Love It.</h2>
          <p className="text-white/90 mb-8">
            Browse our stunning collection of culinary creations and stunning venues. Experience The Red Box difference!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-premium-primary bg-white text-red-600 hover:bg-white">
              Reserve Table
            </button>
            <button className="btn-premium-outline border-white text-white bg-white text-red-600">
              Order Online
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
