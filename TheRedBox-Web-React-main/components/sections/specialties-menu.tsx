'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { CmsFeaturedDish } from '@/lib/cms-api';

interface SpecialtiesMenuSectionProps {
  dishes?: CmsFeaturedDish[];
}

function getCategoryLabel(category?: string) {
  switch (category) {
    case 'starter':
      return 'Starters';
    case 'main_course':
      return 'Main Courses';
    case 'dessert':
      return 'Desserts';
    case 'beverage':
      return 'Beverages';
    default:
      return 'Specialties';
  }
}

export function SpecialtiesMenuSection({ dishes = [] }: SpecialtiesMenuSectionProps) {
  const sectionRef = useRef(null);
  const [activeTab, setActiveTab] = useState<string>('');

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('[data-animate]').forEach((el, idx) => {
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

  const fallbackMenuItems = [
    { name: 'Veg Hakka Noodles', type: 'Veg', description: 'Stir-fried noodles with vegetables.', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/menu6-m7TJ7NFdAfqRnpiBuohsTOllcXAjl5.jpeg' },
    { name: 'Chilli Paneer', type: 'Veg', description: 'Paneer cubes tossed in chilli sauce.', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/menu2-SLnOt7g1iVsWikkUwe9O6ZePaVhDKo.jpeg' },
    { name: 'Chilli Chicken', type: 'Non-Veg', description: 'Tender chicken in spicy chilli sauce.', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/menu3-WEITLztu3fltignFMLgBxkXn2RCiTF.jpeg' },
    { name: 'Chicken Chilli Fries', type: 'Non-Veg', description: 'Crispy fries with spicy chicken and peppers.', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/menu4-zgKxLL0jgfLnIQzEfl19NMszRU4kqG.jpeg' },
    { name: 'Chicken Biryani', type: 'Non-Veg', description: 'Aromatic rice with tender chicken pieces.', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/menu5-MiUA3mPSlV67gudbCyjeTFUPGR01Yr.jpeg' },
    { name: 'Paneer Fries', type: 'Veg', description: 'Crispy fried paneer with spicy red sauce.', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/menu%201-2UQi7wTN0lA5KjiVUYeawgExaMA9RX.jpeg' },
  ];

  const menuTabs = useMemo(
    () =>
      dishes.length > 0
        ? Array.from(new Set(dishes.map((dish) => getCategoryLabel(dish.category))))
        : ['Starters', 'Main Courses', 'Desserts', 'Beverages'],
    [dishes]
  );

  useEffect(() => {
    if (menuTabs.length > 0 && !menuTabs.includes(activeTab)) {
      setActiveTab(menuTabs[0]);
    }
  }, [menuTabs, activeTab]);

  const menuItems = useMemo(() => {
    if (dishes.length > 0) {
      return dishes
        .filter((dish) => !activeTab || getCategoryLabel(dish.category) === activeTab)
        .map((dish) => ({
          name: dish.name,
          type: getCategoryLabel(dish.category),
          description: dish.description || 'Redbox specialty from our featured menu.',
          image:
            dish.image_url ||
            'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/menu6-m7TJ7NFdAfqRnpiBuohsTOllcXAjl5.jpeg',
        }));
    }

    return fallbackMenuItems;
  }, [activeTab, dishes]);

  return (
    <section className="w-full py-20 md:py-32 bg-black text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dragon2-D2Yh2xXxMx3L8ja0qiI6ScSmodJYbY.png"
                alt="dragon icon"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
          <p className="text-red-600 text-sm font-semibold mb-4">OUR SPECIALTIES</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Indo-Chinese Favorites & Fast Food Classics
          </h2>
          <div className="flex justify-center gap-2 mb-8">
            <div className="w-12 h-1 bg-red-600 rounded-full"></div>
            <div className="w-2 h-2 bg-red-600 rounded-full mt-0.5"></div>
            <div className="w-12 h-1 bg-red-600 rounded-full"></div>
          </div>

          <div className="flex flex-wrap justify-center gap-4 md:gap-8 mt-12">
            {menuTabs.map((tab, index) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center gap-2 text-sm md:text-lg font-medium pb-2 border-b-2 transition whitespace-nowrap ${
                  activeTab === tab || (!activeTab && index === 0)
                    ? 'text-red-600 border-red-600'
                    : 'text-gray-400 border-transparent hover:text-white'
                }`}
              >
                <span className="text-xl">•</span>
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8" ref={sectionRef}>
          {menuItems.map((item, idx) => (
            <div
              key={`${activeTab || 'all'}-${item.name}-${idx}`}
              data-animate
              className="flex gap-6 pb-8 border-b-2 border-red-600 last:border-b-0 hover:pl-2 transition-all duration-300"
            >
              <div className="w-20 h-20 rounded-full flex-shrink-0 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1">
                <div className="flex items-start justify-between mb-2 gap-4">
                  <h3 className="text-lg font-bold text-white">{item.name}</h3>
                  <span className="text-xs text-gray-400 whitespace-nowrap">{item.type}</span>
                </div>
                <p className="text-gray-300 text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* <div className="mt-16 text-center">
          <p className="text-gray-300 text-lg mb-6">
            Explore the full Red Box menu and enjoy fast delivery or takeaway!
          </p>
          <a
            href="/menu"
            className="inline-block bg-red-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-red-700 transition"
          >
            See Full Menu
          </a>
        </div> */}
      </div>
    </section>
  );
}
