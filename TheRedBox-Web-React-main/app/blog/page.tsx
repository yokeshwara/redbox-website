'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { BreadcrumbHeader } from '@/components/breadcrumb-header';
import { Footer } from '@/components/footer';
import { Calendar, User, ArrowRight, Search } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: 'The Art of Indo-Chinese Cuisine: A Culinary Fusion',
    excerpt: 'Discover the fascinating history and techniques behind Indo-Chinese cooking, a unique blend of Indian spices and Chinese cooking methods.',
    content: 'Indo-Chinese cuisine represents a beautiful fusion of two great culinary traditions. Learn how this cuisine evolved in India and became beloved across Asia.',
    author: 'Chef Rajesh Kumar',
    date: '2024-03-15',
    category: 'Cuisine',
    image: '/placeholder.svg?height=400&width=600',
    featured: true,
    readTime: 5
  },
  {
    id: 2,
    title: 'Top 5 Must-Try Dishes at The Red Box',
    excerpt: 'Our culinary experts have handpicked the five signature dishes that best represent The Red Box experience.',
    content: 'From our legendary Hakka Noodles to the exquisite Chilli Chicken, explore the dishes that made us famous.',
    author: 'Priya Sharma',
    date: '2024-03-12',
    category: 'Menu',
    image: '/placeholder.svg?height=400&width=600',
    featured: true,
    readTime: 4
  },
  {
    id: 3,
    title: 'Behind the Scenes: A Day in Our Kitchen',
    excerpt: 'Take a peek into the bustling kitchen of The Red Box where culinary magic happens every single day.',
    content: 'Meet our talented team of chefs and discover the secrets behind our perfect dishes and exceptional food quality.',
    author: 'Vikram Patel',
    date: '2024-03-10',
    category: 'Restaurant Life',
    image: '/placeholder.svg?height=400&width=600',
    featured: false,
    readTime: 6
  },
  {
    id: 4,
    title: 'Healthy Eating: Indo-Chinese Made Light',
    excerpt: 'Enjoy your favorite Indo-Chinese flavors while staying fit. Learn about our healthier menu options.',
    content: 'Discover delicious lighter versions of classic Indo-Chinese dishes without compromising on taste.',
    author: 'Dr. Anjali Mishra',
    date: '2024-03-08',
    category: 'Health',
    image: '/placeholder.svg?height=400&width=600',
    featured: true,
    readTime: 5
  },
  {
    id: 5,
    title: 'Spice Guide: Understanding Indo-Chinese Flavors',
    excerpt: 'A complete guide to the spices used in Indo-Chinese cooking and how they create the perfect balance of flavors.',
    content: 'Learn about cumin, coriander, sichuan pepper, and other essential spices that make Indo-Chinese cuisine unique.',
    author: 'Chef Rajesh Kumar',
    date: '2024-03-05',
    category: 'Cooking Tips',
    image: '/placeholder.svg?height=400&width=600',
    featured: false,
    readTime: 7
  },
  {
    id: 6,
    title: 'The Red Box Expansion: New Locations Coming Soon',
    excerpt: 'Exciting news! We are expanding to bring The Red Box experience to more cities.',
    content: 'Join us as we expand our culinary journey to new locations and serve more food lovers across the country.',
    author: 'Management Team',
    date: '2024-03-01',
    category: 'News',
    image: '/placeholder.svg?height=400&width=600',
    featured: false,
    readTime: 3
  }
];

const categories = ['All', 'Cuisine', 'Menu', 'Restaurant Life', 'Health', 'Cooking Tips', 'News'];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = blogPosts.filter(post => {
    const categoryMatch = selectedCategory === 'All' || post.category === selectedCategory;
    const searchMatch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return categoryMatch && searchMatch;
  });

  const featuredPosts = blogPosts.filter(post => post.featured);

  return (
    <main className="w-full bg-white">
      <Header />
      <BreadcrumbHeader
        title="Blog"
        subtitle="Food Stories, Tips & Culinary Insights"
      />

      {/* Banner Section */}
      <div className="relative h-64 sm:h-80 md:h-96 lg:h-[500px] overflow-hidden">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/about4-RRE6euU9KVg6S1IK1NwBhAQcvMj27U.jpg"
          alt="Blog Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-red-900/60 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold mb-2 md:mb-4">Culinary Stories</h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200">Discover recipes, cooking tips & food culture</p>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-red-600 to-red-700 text-white mb-12 md:mb-16 mt-12 md:mt-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Food Stories & Culinary Insights</h2>
          <p className="text-red-100 text-lg max-w-3xl mx-auto">
            Discover fascinating stories about food, culinary tips, health benefits, and behind-the-scenes tales from The Red Box kitchen.
          </p>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="py-8 md:py-12 px-4 md:px-6 bg-gray-50 mt-12 md:mt-16">
        <div className="max-w-7xl mx-auto">
          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full input-premium pl-12"
              />
              <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-smooth ${
                  selectedCategory === cat
                    ? 'bg-red-600 text-white shadow-elegant-md'
                    : 'bg-white text-gray-900 border border-gray-300 hover:border-red-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {selectedCategory === 'All' && (
        <section className="py-12 md:py-16 px-4 md:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="section-header mb-12">
              <p className="section-label">FEATURED</p>
              <h2 className="section-title">Most Read Articles</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {featuredPosts.slice(0, 3).map((post) => (
                <article key={post.id} className="card-premium-lg overflow-hidden hover-lift">
                  <div className="aspect-video overflow-hidden bg-gray-200 relative">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                    <div className="absolute top-3 right-3 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                      {post.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">{post.title}</h3>
                    <p className="text-gray-700 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                    <div className="flex items-center justify-between text-xs text-gray-600 mb-4">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Calendar size={14} />
                          {new Date(post.date).toLocaleDateString()}
                        </div>
                        <span>{post.readTime} min read</span>
                      </div>
                    </div>
                    <button className="text-red-600 font-semibold text-sm flex items-center gap-2 hover:gap-3 transition-all">
                      Read More <ArrowRight size={16} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Posts */}
      <section className="py-12 md:py-16 px-4 md:px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="section-header mb-12">
            <p className="section-label">ARTICLES</p>
            <h2 className="section-title">{selectedCategory === 'All' ? 'Latest Posts' : selectedCategory}</h2>
          </div>

          <div className="space-y-6">
            {filteredPosts.map((post) => (
              <article key={post.id} className="card-premium bg-white hover-lift">
                <div className="grid md:grid-cols-4 gap-6">
                  {/* Image */}
                  <div className="aspect-video overflow-hidden rounded-lg bg-gray-200 md:col-span-1">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                  </div>

                  {/* Content */}
                  <div className="md:col-span-3 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-xs font-bold text-red-600 uppercase">{post.category}</span>
                        <span className="text-xs text-gray-600">{post.readTime} min read</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{post.title}</h3>
                      <p className="text-gray-700 text-sm mb-4">{post.excerpt}</p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-xs text-gray-600">
                        <div className="flex items-center gap-1">
                          <User size={14} />
                          {post.author}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar size={14} />
                          {new Date(post.date).toLocaleDateString()}
                        </div>
                      </div>
                      <button className="text-red-600 font-semibold text-sm flex items-center gap-2 hover:gap-3 transition-all">
                        Read <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg mb-4">No articles found matching your search.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="btn-premium-outline"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-2xl mx-auto">
          <div className="card-premium-lg bg-gradient-to-r from-red-50 to-red-100 border-2 border-red-200">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Subscribe to Our Blog</h3>
              <p className="text-gray-700 mb-6">
                Get the latest articles, recipes, and culinary tips delivered to your inbox!
              </p>

              <form className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 input-premium"
                  required
                />
                <button type="submit" className="btn-premium-primary whitespace-nowrap">
                  Subscribe
                </button>
              </form>

              <p className="text-xs text-gray-600 mt-4">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section mt-12 md:mt-16">
        <div className="max-w-3xl mx-auto text-center cta-content">
          <h2 className="text-3xl font-bold mb-4">Hungry for More?</h2>
          <p className="text-white/90 mb-8">
            Don't just read about great food. Come experience it at The Red Box!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-premium-primary bg-white text-red-600 hover:bg-white">
              Make a Reservation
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
