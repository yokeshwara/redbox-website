'use client';

import { useEffect, useRef } from 'react';

export function GallerySection() {
  const sectionRef = useRef(null);

  const galleryItems = [
    { image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/gallery-2-gR9sq0RXVR8QPZFEWgCkdbwAmTOA5Z.jpg', alt: 'Scallops on pan' },
    { image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/gallery-3-pUECcbS3USfjSTMfJemX34ezsOqS4n.jpg', alt: 'Fine dining fish' },
    { image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/gallery-4-7xc24K3siqeLA7Nf6KnR1MB990Td2z.jpg', alt: 'Grilled shrimp' },
    { image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/gallery-5-OKcDPrPg2TONossWA6aQ5FJljk3deo.jpg', alt: 'Artistic lobster' },
    { image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/gallery-6-kL29ke0YsVXDUL6tjjTvz09kSdscqa.jpg', alt: 'Seared scallops' },
    { image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/gallery-7-rBaCGdSdH4jXZrLUYTqZc7LwmlSM6A.jpg', alt: 'Seafood platter' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('[data-gallery-item]').forEach((el, idx) => {
            setTimeout(() => {
              el.classList.add('animate-fade-in-up');
            }, idx * 100);
          });
        }
      });
    }, { threshold: 0.1 });

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="w-full py-20 md:py-32 bg-white rounded-b-3xl">
      <div className="max-w-6xl mx-auto px-6">
        {/* Title */}
        {/* <div className="text-center mb-16 opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards' }}>
          <p className="text-red-600 text-sm font-semibold mb-4">RED BOX GALLERY</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            Explore Our Dishes & Dining Moments
          </h2>
        </div> */}

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {galleryItems.map((item, idx) => (
            <div key={idx} data-gallery-item className="rounded-2xl overflow-hidden h-72 group cursor-pointer opacity-0" style={{ animation: `slideInUp 0.8s ease-out forwards ${idx * 100}ms` }}>
              <img 
                src={item.image} 
                alt={item.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
