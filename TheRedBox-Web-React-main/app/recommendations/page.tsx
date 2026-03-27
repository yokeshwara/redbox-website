'use client';

import { Header } from '@/components/header';
import { BreadcrumbHeader } from '@/components/breadcrumb-header';
import { Footer } from '@/components/footer';
import { MenuItemCard } from '@/components/menu-item-card';
import { Sparkles, Flame, Heart, TrendingUp, Filter } from 'lucide-react';
import { useState } from 'react';

const mockRecommendations = [
  {
    id: '1',
    name: 'Spicy Garlic Chilli Chicken',
    description: 'Tender chicken in fiery garlic sauce with fresh peppers',
    price: 220,
    image: '/placeholder.svg?height=300&width=300',
    category: 'Main Course',
    isChefRecommended: true,
    isPopular: true,
    rating: 4.8,
    reviews: 142,
    spiceLevel: 4,
    vegetarian: false
  },
  {
    id: '2',
    name: 'Hakka Noodles with Veggies',
    description: 'Crispy noodles tossed with colorful vegetables in our signature sauce',
    price: 180,
    image: '/placeholder.svg?height=300&width=300',
    category: 'Noodles',
    isPopular: true,
    rating: 4.7,
    reviews: 98,
    spiceLevel: 3,
    vegetarian: true
  },
  {
    id: '3',
    name: 'Paneer Schezwan Dry',
    description: 'Crispy paneer cubes with Schezwan peppers and onions',
    price: 210,
    image: '/placeholder.svg?height=300&width=300',
    category: 'Appetizers',
    isChefRecommended: true,
    rating: 4.6,
    reviews: 76,
    vegetarian: true,
    allergens: ['Dairy']
  },
  {
    id: '4',
    name: 'Lemon Coriander Chicken',
    description: 'Succulent chicken with fresh lemon and aromatic coriander',
    price: 200,
    image: '/placeholder.svg?height=300&width=300',
    category: 'Main Course',
    isPopular: true,
    rating: 4.5,
    reviews: 88,
    spiceLevel: 2,
    vegetarian: false
  },
  {
    id: '5',
    name: 'Mushroom Fried Rice',
    description: 'Fluffy rice with tender mushrooms and aromatic spices',
    price: 170,
    image: '/placeholder.svg?height=300&width=300',
    category: 'Rice',
    rating: 4.4,
    reviews: 64,
    spiceLevel: 2,
    vegetarian: true
  },
  {
    id: '6',
    name: 'Fish Chilli Dry',
    description: 'Crispy fish pieces in bold chilli sauce with peppers',
    price: 280,
    image: '/placeholder.svg?height=300&width=300',
    category: 'Seafood',
    rating: 4.7,
    reviews: 52,
    spiceLevel: 5,
    vegetarian: false,
    allergens: ['Fish']
  }
];

type RecommendationType = 'personalized' | 'trending' | 'high-rated' | 'new';

export default function RecommendationsPage() {
  const [selectedType, setSelectedType] = useState<RecommendationType>('personalized');
  const [filterVegetarian, setFilterVegetarian] = useState(false);

  const filteredItems = mockRecommendations.filter(item => 
    !filterVegetarian || item.vegetarian
  );

  const typeDescriptions = {
    personalized: 'Based on your order history and preferences',
    trending: 'Most ordered items in your area this week',
    'high-rated': 'Highest rated dishes by our customers',
    new: 'Recently added premium dishes'
  };

  return (
    <main className="w-full bg-white">
      <Header />
      <BreadcrumbHeader 
        title="AI Food Recommendations" 
        subtitle="Personalized Dishes Just For You"
      />

      {/* Hero Section with AI Theme */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-red-600 via-red-500 to-red-700">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center text-white">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles size={24} />
            <p className="text-sm font-semibold uppercase tracking-wider">AI-Powered</p>
            <Sparkles size={24} />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Discover Your Next Favorite Dish</h2>
          <p className="text-red-100 text-lg max-w-3xl mx-auto">
            Our AI learns your preferences and recommends delicious dishes tailored just for you. Powered by your taste and order history.
          </p>
        </div>
      </section>

      {/* Recommendation Types */}
      <section className="py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3 mb-8 justify-center">
            {(['personalized', 'trending', 'high-rated', 'new'] as RecommendationType[]).map(type => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-6 py-3 rounded-full font-semibold transition-smooth flex items-center gap-2 ${
                  selectedType === type
                    ? 'bg-red-600 text-white shadow-elegant-lg'
                    : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
                }`}
              >
                {type === 'personalized' && <Sparkles size={18} />}
                {type === 'trending' && <TrendingUp size={18} />}
                {type === 'high-rated' && <Heart size={18} />}
                {type === 'new' && <Flame size={18} />}
                <span className="capitalize">{type}</span>
              </button>
            ))}
          </div>

          <p className="text-center text-gray-700 mb-12">
            {typeDescriptions[selectedType]}
          </p>

          {/* Filters */}
          <div className="flex justify-center gap-4 mb-12">
            <button
              onClick={() => setFilterVegetarian(!filterVegetarian)}
              className={`px-6 py-2 rounded-full font-semibold transition-smooth flex items-center gap-2 ${
                filterVegetarian
                  ? 'bg-green-100 text-green-700 border-2 border-green-600'
                  : 'bg-gray-100 text-gray-700 border-2 border-gray-300'
              }`}
            >
              <Filter size={18} />
              Vegetarian Only
            </button>
          </div>

          {/* Recommendations Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <MenuItemCard key={item.id} {...item} />
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No vegetarian recommendations available</p>
            </div>
          )}
        </div>
      </section>

      {/* How AI Works */}
      <section className="py-12 md:py-16 px-4 md:px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="section-header mb-12">
            <p className="section-label">AI INTELLIGENCE</p>
            <h2 className="section-title">How Our Recommendations Work</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: '📊',
                title: 'Analyze Patterns',
                description: 'We study your order history and dietary preferences'
              },
              {
                icon: '👥',
                title: 'Compare Tastes',
                description: 'We find similar customers with matching preferences'
              },
              {
                icon: '⭐',
                title: 'Rate & Review',
                description: 'We consider ratings and reviews from the community'
              },
              {
                icon: '🎯',
                title: 'Recommend',
                description: 'We suggest dishes you will likely love'
              }
            ].map((step, idx) => (
              <div key={idx} className="card-premium text-center hover-lift">
                <p className="text-4xl mb-4">{step.icon}</p>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="section-header mb-12">
            <p className="section-label">YOUR BENEFITS</p>
            <h2 className="section-title">Why You'll Love AI Recommendations</h2>
          </div>

          <div className="space-y-4">
            {[
              'Discover new favorite dishes tailored to your taste preferences',
              'Save time by not browsing through the entire menu',
              'Get personalized health and dietary recommendations',
              'Unlock exclusive AI-exclusive combo suggestions',
              'Earn bonus points on recommended dishes',
              'Share recommendations with friends and family'
            ].map((benefit, idx) => (
              <div key={idx} className="card-premium flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-red-600 font-bold">✓</span>
                </div>
                <p className="text-gray-900 font-medium">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="max-w-3xl mx-auto text-center cta-content">
          <Sparkles size={40} className="mx-auto mb-4 opacity-80" />
          <h2 className="text-3xl font-bold mb-4">Start Getting Smarter Recommendations</h2>
          <p className="text-white/90 mb-8">
            Sign in to your account to unlock personalized AI recommendations. The more you order, the better we get at knowing your taste!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-premium-primary bg-white text-red-600 hover:bg-gray-100">
              Sign In Now
            </button>
            <button className="btn-premium-outline border-white text-white hover:bg-white hover:bg-opacity-10">
              Browse All Menu
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
