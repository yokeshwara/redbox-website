'use client';

import { useEffect, useRef } from 'react';
import { Flame } from 'lucide-react';

export function MenuShowcaseSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('[data-showcase-item]').forEach((el, idx) => {
            setTimeout(() => {
              el.classList.add('animate-fade-in-up');
            }, idx * 150);
          });
        }
      });
    }, { threshold: 0.1 });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const categories = [
    {
      name: 'Soups',
      icon: '🍲',
      items: ['Hot & Sour Soup', 'Manchow Soup', 'Chicken Noodle Soup'],
      color: 'from-red-600 to-red-500'
    },
    {
      name: 'Starters',
      icon: '🍤',
      items: ['Paneer Hakka', 'Chilli Paneer', 'Spring Rolls'],
      color: 'from-orange-600 to-red-500'
    },
    {
      name: 'Momos',
      icon: '🥟',
      items: ['Veg Momos', 'Chicken Momos', 'Fried Momos'],
      color: 'from-red-500 to-orange-500'
    },
    {
      name: 'Mains',
      icon: '🍜',
      items: ['Chicken Fried Rice', 'Hakka Noodles', 'Paneer Fried Rice'],
      color: 'from-red-600 to-orange-600'
    },
    {
      name: 'Desserts',
      icon: '🍰',
      items: ['Chocolate Lava Cake', 'Mango Sorbet', 'Gulab Jamun'],
      color: 'from-amber-600 to-red-500'
    }
  ];

  return (
    <section className="w-full py-24 bg-gradient-to-b from-white via-white to-red-50 relative overflow-visible">
      {/* Enhanced Decorative dragon elements background with better visibility */}
      <div className="absolute top-12 right-8 opacity-20 w-80 h-80 pointer-events-none hover:opacity-30 transition-opacity duration-300">
        <img 
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dragon-isEfluOFU9edmNYzV3eRHtnIItve80.png"
          alt="decorative dragon"
          className="w-full h-full object-contain"
        />
      </div>
      <div className="absolute -bottom-8 -left-8 opacity-20 w-96 h-96 pointer-events-none hover:opacity-30 transition-opacity duration-300">
        <img 
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dragon2-D2Yh2xXxMx3L8ja0qiI6ScSmodJYbY.png"
          alt="decorative dragon"
          className="w-full h-full object-contain"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        {/* Header with Dragon */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6 hover:scale-110 transition-transform duration-300">
            <div className="w-28 h-28 drop-shadow-lg">
              <img 
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dragon-isEfluOFU9edmNYzV3eRHtnIItve80.png"
                alt="dragon icon"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black">
            Our Culinary Collection
          </h2>
          
          <div className="flex justify-center gap-2 mb-6">
            <div className="w-12 h-1 bg-red-600 rounded-full"></div>
            <div className="w-2 h-2 bg-red-600 rounded-full mt-0.5"></div>
            <div className="w-12 h-1 bg-red-600 rounded-full"></div>
          </div>

          <p className="text-black text-lg max-w-2xl mx-auto font-medium">
            Crafted with fresh ingredients and traditional Indo-Chinese recipes
          </p>
        </div>

        {/* Category Grid */}
        <div ref={containerRef} className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mb-16">
          {categories.map((category, idx) => (
            <div
              key={idx}
              data-showcase-item
              className="group relative opacity-0 hover:scale-105 transition-transform duration-300"
            >
              {/* Card */}
              <div className="bg-white border-2 border-red-600 rounded-2xl p-6 h-full relative overflow-hidden hover:shadow-2xl transition-all">
                {/* Dragon corner accent */}
                <div className="absolute top-2 right-2 opacity-20 group-hover:opacity-35 transition-opacity w-16 h-16">
                  <img 
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dragon2-D2Yh2xXxMx3L8ja0qiI6ScSmodJYbY.png"
                    alt="dragon accent"
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <div className="text-4xl mb-3">{category.icon}</div>
                  <h3 className="text-xl font-bold text-red-600 mb-4">{category.name}</h3>
                  <div className="space-y-2">
                    {category.items.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-black text-sm">
                        <span className="w-1 h-1 bg-red-600 rounded-full"></span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white border-2 border-red-600 rounded-2xl p-6 hover:shadow-lg transition-all">
            <div className="flex items-center gap-3 mb-3">
              <Flame className="w-6 h-6 text-red-600" />
              <h4 className="text-lg font-bold text-black">Fresh Daily</h4>
            </div>
            <p className="text-black text-sm">Fresh meat and vegetables procured every day for maximum freshness</p>
          </div>

          <div className="bg-white border-2 border-red-600 rounded-2xl p-6 hover:shadow-lg transition-all">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">⚡</span>
              <h4 className="text-lg font-bold text-black">Quick Service</h4>
            </div>
            <p className="text-black text-sm">Recipes designed to manage large orders in a short span of time</p>
          </div>

          <div className="bg-white border-2 border-red-600 rounded-2xl p-6 hover:shadow-lg transition-all">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">💰</span>
              <h4 className="text-lg font-bold text-black">Affordable</h4>
            </div>
            <p className="text-black text-sm">Premium quality at unbeatable prices from ₹85 to ₹220</p>
          </div>
        </div>

        {/* Bottom Dragon Decoration */}
        <div className="flex justify-center opacity-25 w-36 h-36 mx-auto hover:opacity-40 transition-opacity duration-300">
          <img 
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dragon-isEfluOFU9edmNYzV3eRHtnIItve80.png"
            alt="dragon decoration"
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </section>
  );
}
