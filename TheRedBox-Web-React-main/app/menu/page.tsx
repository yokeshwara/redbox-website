'use client';

import { useState, useRef, useEffect } from 'react';
import { Header } from '@/components/header';
import { BreadcrumbHeader } from '@/components/breadcrumb-header';
import { Footer } from '@/components/footer';
import { MenuFilter } from '@/components/menu-filter';
import { MenuShowcaseSection } from '@/components/sections/menu-showcase';
import { MenuItemCard } from '@/components/menu-item-card';
import { fetchMenuItems } from '@/lib/menu-api';
import type { MenuItem } from '@/lib/menu-api';
import { Flame, Star, TrendingUp, Loader } from 'lucide-react';

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<string[]>(['All']);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const sectionRef = useRef(null);
  const featuredRef = useRef(null);

  // Fetch menu items whenever filters change
  useEffect(() => {
    const loadMenuItems = async () => {
      try {
        setIsLoading(true);
        setError(null);
        console.log('[v0] Loading menu with filters:', { selectedCategory, selectedType, searchTerm });
        
        const items = await fetchMenuItems(
          selectedCategory === 'All' ? undefined : selectedCategory,
          selectedType === 'All' ? undefined : selectedType,
          searchTerm || undefined
        );
        
        console.log('[v0] Menu items loaded:', items.length, 'items');
        console.log('[v0] Sample item:', items[0]);
        setMenuItems(items);

        // Extract unique categories from items on first load (when categories is just ['All'])
        if (items.length > 0 && categories.length === 1 && selectedCategory === 'All') {
          const uniqueCategories = Array.from(new Set(items.map(item => item.category)));
          console.log('[v0] Extracted categories:', uniqueCategories);
          setCategories(['All', ...uniqueCategories.sort()]);
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to load menu items';
        console.error('[v0] Error loading menu:', errorMessage);
        setError(errorMessage);
      } finally {
        setIsLoading(false);
      }
    };

    loadMenuItems();
  }, [selectedCategory, selectedType, searchTerm]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('[data-menu-card]').forEach((el, idx) => {
            setTimeout(() => {
              el.classList.add('animate-fade-in-up');
            }, idx * 80);
          });
        }
      });
    }, { threshold: 0.1 });

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    const featuredObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('[data-featured]').forEach((el, idx) => {
            setTimeout(() => {
              el.classList.add('animate-fade-in-up');
            }, idx * 100);
          });
        }
      });
    }, { threshold: 0.1 });

    if (featuredRef.current) {
      featuredObserver.observe(featuredRef.current);
    }

    return () => {
      observer.disconnect();
      featuredObserver.disconnect();
    };
  }, []);

  return (
    <main className="w-full bg-white">
      <Header />
      <BreadcrumbHeader title="Our Menu" subtitle="Explore Our Premium Selection" />
      
      {/* Banner Section */}
      <div className="relative h-96 md:h-[500px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&h=500&fit=crop"
          alt="Menu Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-red-900/60 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Culinary Excellence</h1>
            <p className="text-lg md:text-xl text-gray-200">Authentic Indo-Chinese Flavors Crafted with Premium Ingredients</p>
          </div>
        </div>
      </div>
      
      <MenuShowcaseSection />
      
      {/* Premium Hero Section */}
      <div className="py-16 md:py-24 px-4 md:px-6 bg-gradient-to-r from-red-900 to-red-800">
        <div className="max-w-7xl mx-auto text-center text-white opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards' }}>
          <p className="text-red-300 text-sm font-semibold mb-4 uppercase tracking-wider">PREMIUM SELECTION</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Handcrafted with Passion</h2>
          <p className="text-red-100 text-lg max-w-2xl mx-auto">Every dish is prepared with the finest ingredients and authentic techniques</p>
        </div>
      </div>

      {/* Featured Dishes Section */}
      <div ref={featuredRef} className="py-24 bg-gradient-to-b from-red-50 to-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          {/* Section Header */}
          <div className="text-center mb-16 opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards' }}>
            <p className="text-red-600 text-sm font-semibold mb-4 uppercase tracking-wider">OUR FAVORITES</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black">
              Featured Signature Dishes
            </h2>
            <p className="text-gray-700 text-lg max-w-3xl mx-auto">
              Handpicked selections that showcase the best of our culinary expertise, crafted with premium ingredients daily.
            </p>
          </div>

          {/* Featured Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Signature Chilli Chicken',
                description: 'Tender chicken pieces coated in our signature spicy red sauce with fresh green peppers and onions',
                price: '₹180',
                badge: 'Most Popular',
                icon: '🌶️',
                specialty: 'Customer Favorite'
              },
              {
                name: 'Premium Paneer Hakka',
                description: 'Crispy paneer cubes tossed with fresh vegetables in our aromatic Indo-Chinese sauce with perfect seasoning',
                price: '₹165',
                badge: 'Chef Special',
                icon: '🧀',
                specialty: 'Vegetarian Delight'
              },
              {
                name: 'Hakka Noodles Deluxe',
                description: 'Perfectly stir-fried noodles with a medley of fresh vegetables and signature spices for ultimate satisfaction',
                price: '₹155',
                badge: 'Top Rated',
                icon: '🍜',
                specialty: 'Best Seller'
              }
            ].map((dish, idx) => (
              <div
                key={idx}
                data-featured
                className="bg-white border-2 border-red-600 rounded-3xl overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 opacity-0 group relative"
              >
                {/* Badge */}
                <div className="absolute top-4 right-4 z-20">
                  <span className="bg-red-600 text-white px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1">
                    <TrendingUp size={14} />
                    {dish.badge}
                  </span>
                </div>

                {/* Specialty Label */}
                <div className="absolute top-4 left-4 z-20">
                  <span className="bg-black text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {dish.specialty}
                  </span>
                </div>

                {/* Content */}
                <div className="p-8">
                  <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">
                    {dish.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{dish.name}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed text-sm">{dish.description}</p>
                  
                  <div className="flex items-center justify-between pt-6 border-t-2 border-red-600">
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Starting from</p>
                      <span className="text-3xl font-bold text-red-600">{dish.price}</span>
                    </div>
                    <button className="bg-red-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-red-700 transition text-sm">
                      Order Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-24 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-16 opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards' }}>
          <p className="text-red-600 text-sm font-semibold mb-4">OUR MENU</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-black">
            Explore Our Indo-Chinese Menu
          </h1>
          <p className="text-black text-lg max-w-3xl mx-auto mb-8 leading-relaxed">
            Our menu includes a wide assortment of soups, starters, momos, mains, and desserts including combo options that serve rice/noodles with gravy. This menu is priced between ₹85 to ₹220 and specially curated to manage large orders in a short span of time.
          </p>
          <p className="text-black text-lg max-w-3xl mx-auto leading-relaxed font-medium">
            Our food is prepared using fresh meat and vegetables procured every day. Every order is crafted to ensure that the food you get is as fresh and tasty as possible.
          </p>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className="md:col-span-1">
            <MenuFilter
              categories={categories}
              onCategoryChange={setSelectedCategory}
              onTypeChange={setSelectedType}
              onSearchChange={setSearchTerm}
              selectedCategory={selectedCategory}
              selectedType={selectedType}
              selectedSearch={searchTerm}
              isLoading={isLoading}
            />
          </div>

          {/* Menu Items Grid */}
          <div ref={sectionRef} className="md:col-span-3">
            {error && (
              <div className="col-span-full bg-red-50 border-2 border-red-200 rounded-xl p-6 text-center mb-6">
                <p className="text-red-700 font-semibold mb-2">Failed to load menu items</p>
                <p className="text-red-600 text-sm">{error}</p>
                <p className="text-red-600 text-sm mt-2">Please check your API configuration and Bearer token.</p>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {isLoading ? (
                // Loading skeleton cards
                Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={`skeleton-${idx}`}
                    data-menu-card
                    className="bg-white border-2 border-red-600 rounded-2xl overflow-hidden opacity-0 animate-fade-in-up relative"
                  >
                    <div className="h-64 bg-gradient-to-b from-gray-200 to-gray-100 animate-pulse" />
                    <div className="p-5 space-y-3">
                      <div className="h-6 bg-gray-200 rounded animate-pulse" />
                      <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse" />
                      <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse" />
                      <div className="pt-4 border-t border-gray-200">
                        <div className="h-8 bg-gray-200 rounded w-1/3 animate-pulse" />
                      </div>
                    </div>
                  </div>
                ))
              ) : menuItems.length > 0 ? (
                menuItems.map((item, idx) => (
                  <div
                    key={item.id}
                    data-menu-card
                    className="opacity-0 animate-fade-in-up"
                    style={{ animationDelay: `${idx * 50}ms` }}
                  >
                    <MenuItemCard
                      id={item.id}
                      name={item.name}
                      description={item.description}
                      price={item.price}
                      images={item.images || []}
                      videos={item.videos || []}
                      category={item.category}
                      foodType={item.food_type}
                      spiceLevel={item.spicy}
                      rating={item.rating}
                      reviews={item.reviews}
                    />
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-12">
                  <p className="text-gray-600 text-lg font-semibold mb-2">No items found</p>
                  <p className="text-gray-500">Try a different filter or search term.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      </div>
      <Footer />
    </main>
  );
}
