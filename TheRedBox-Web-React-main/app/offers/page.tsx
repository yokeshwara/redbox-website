'use client';

import { Header } from '@/components/header';
import { BreadcrumbHeader } from '@/components/breadcrumb-header';
import { Footer } from '@/components/footer';
import { Gift, Clock, Users, Flame, Zap, TrendingUp } from 'lucide-react';
import { useState } from 'react';

const offers = [
  {
    id: 1,
    title: '50% Off on First Order',
    subtitle: 'New Users Only',
    description: 'Get 50% discount on your first order through our app. Maximum discount up to ₹500.',
    icon: <Gift size={40} />,
    code: 'FIRST50',
    validTill: 'Dec 31, 2024',
    discount: '50%',
    bgGradient: 'from-red-600 to-red-700',
    badges: ['New Users', 'App Only']
  },
  {
    id: 2,
    title: 'Lunch Combo Deal',
    subtitle: '12 PM - 3 PM',
    description: 'Special lunch combo with main dish, rice, and beverage at just ₹249.',
    icon: <Flame size={40} />,
    code: 'LUNCH249',
    validTill: 'Everyday',
    discount: 'Special Price',
    bgGradient: 'from-red-600 to-red-700',
    badges: ['Limited Time', 'Daily Deal']
  },
  {
    id: 3,
    title: 'Buy 2 Get 1 Free',
    subtitle: 'On Selected Items',
    description: 'Buy any 2 selected dishes and get one complementary dish absolutely free.',
    icon: <TrendingUp size={40} />,
    code: 'BUY2GET1',
    validTill: 'Dec 15, 2024',
    discount: '33% off*',
    bgGradient: 'from-red-600 to-red-700',
    badges: ['Limited Items', 'Dine In']
  },
  {
    id: 4,
    title: 'Friday Night Feast',
    subtitle: 'Happy Hour Special',
    description: 'Enjoy 30% off on all beverages and appetizers every Friday from 5 PM - 8 PM.',
    icon: <Zap size={40} />,
    code: 'FRIDAY30',
    validTill: 'Every Friday',
    discount: '30%',
    bgGradient: 'from-red-600 to-red-700',
    badges: ['Friday Only', 'Beverages & Appetizers']
  },
  {
    id: 5,
    title: 'Group Dining Discount',
    subtitle: '6+ People',
    description: 'Group of 6 or more people get 20% discount on total bill. Minimum order value ₹3000.',
    icon: <Users size={40} />,
    code: 'GROUP20',
    validTill: 'Ongoing',
    discount: '20%',
    bgGradient: 'from-red-600 to-red-700',
    badges: ['Group Deal', 'Minimum Order']
  },
  {
    id: 6,
    title: 'Birthday Month Special',
    subtitle: 'Celebrate with Us',
    description: 'Birthday month? Get 25% off on your celebration with complimentary dessert and cake.',
    icon: <Gift size={40} />,
    code: 'BIRTHDAY25',
    validTill: 'Monthly',
    discount: '25%',
    bgGradient: 'from-red-600 to-red-700',
    badges: ['ID Required', 'Complimentary Dessert']
  }
];

const loyaltyTiers = [
  {
    level: 'Silver',
    minSpend: '₹0',
    benefits: [
      '5% discount on all orders',
      'Free dessert on birthday',
      'Priority reservations',
      'Exclusive offers via email'
    ],
    color: 'from-gray-400 to-gray-600'
  },
  {
    level: 'Gold',
    minSpend: '₹10,000',
    benefits: [
      '10% discount on all orders',
      '₹500 birthday voucher',
      'Skip the queue option',
      'Exclusive menu preview'
    ],
    color: 'from-yellow-400 to-yellow-600'
  },
  {
    level: 'Platinum',
    minSpend: '₹25,000',
    benefits: [
      '15% discount on all orders',
      '₹1000 birthday voucher',
      'Free appetizer with any order',
      'Personal account manager'
    ],
    color: 'from-blue-400 to-blue-600'
  }
];

export default function OffersPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <main className="w-full bg-white">
      <Header />
      <BreadcrumbHeader
        title="Offers & Deals"
        subtitle="Great Taste at Even Better Prices"
      />

      {/* Banner Section */}
      <div className="relative h-64 sm:h-80 md:h-96 lg:h-[500px] overflow-hidden mb-12 md:mb-16">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/about2-czq0XKeGcBW6ybcpBd6eqgjTOW1Gqe.png"
          alt="Offers Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-red-900/60 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold mb-2 md:mb-4">Special Offers</h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200">Unbeatable deals on your favorites</p>
          </div>
        </div>
      </div>

      {/* Banner Section */}
      <div className="relative h-96 md:h-[500px] overflow-hidden mb-12 md:mb-16">
        <img
          src="https://images.unsplash.com/photo-1556910103-2b02b40a6c94?w=1200&h=500&fit=crop"
          alt="Offers Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-red-900/60 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Exclusive Deals</h1>
            <p className="text-lg md:text-xl text-gray-200">Save Big on Your Favorite Dishes</p>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-red-600 to-red-700 text-white mb-12 md:mb-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <Gift size={48} className="mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Exclusive Offers & Deals</h2>
          <p className="text-red-100 text-lg max-w-3xl mx-auto mb-8">
            Save big on your favorite Indo-Chinese cuisine. Special discounts, exclusive deals, and loyalty rewards await!
          </p>
          <button className="btn-premium-primary bg-white text-red-600 hover:bg-red-50">
            Browse Menu
          </button>
        </div>
      </section>

      {/* Active Offers */}
      <section className="py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="section-header mb-12">
            <p className="section-label">CURRENT DEALS</p>
            <h2 className="section-title">Limited Time Offers</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {offers.map((offer) => (
              <div key={offer.id} className="card-premium-lg overflow-hidden border-2 border-gray-200 hover-lift">
                {/* Offer Header */}
                <div className={`bg-gradient-to-r ${offer.bgGradient} text-white p-6 relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 opacity-10 text-white">
                    {offer.icon}
                  </div>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-white/80 mb-1">{offer.subtitle}</p>
                      <h3 className="text-2xl font-bold">{offer.title}</h3>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold">{offer.discount}</div>
                    </div>
                  </div>
                </div>

                {/* Offer Body */}
                <div className="p-6">
                  <p className="text-gray-700 text-sm mb-6">{offer.description}</p>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {offer.badges.map((badge, idx) => (
                      <span key={idx} className="bg-gray-100 text-gray-700 text-xs font-semibold px-3 py-1 rounded-full">
                        {badge}
                      </span>
                    ))}
                  </div>

                  {/* Code */}
                  <div className="bg-gray-50 rounded-lg p-4 mb-6">
                    <p className="text-xs text-gray-600 mb-2 uppercase">Use Code</p>
                    <div className="flex items-center justify-between">
                      <code className="font-bold text-lg text-gray-900">{offer.code}</code>
                      <button
                        onClick={() => handleCopyCode(offer.code)}
                        className="bg-red-600 text-white px-3 py-1 rounded text-xs font-semibold hover:bg-red-700 transition-smooth"
                      >
                        {copiedCode === offer.code ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                  </div>

                  {/* Valid Till */}
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
                    <Clock size={16} />
                    <span>Valid: {offer.validTill}</span>
                  </div>

                  {/* CTA Button */}
                  <button className="w-full py-3 rounded-full font-semibold bg-black text-white hover:bg-black transition">
                    Shop Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Loyalty Program */}
      <section className="py-12 md:py-16 px-4 md:px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="section-header mb-12 text-center">
            <p className="section-label">EARN REWARDS</p>
            <h2 className="section-title">Red Box Loyalty Program</h2>
            <p className="text-gray-700 mt-4 max-w-2xl mx-auto">
              Join our loyalty program and earn points on every purchase. Upgrade to higher tiers for exclusive benefits!
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {loyaltyTiers.map((tier, idx) => (
              <div key={idx} className={`card-premium-lg border-2 border-gray-200 relative ${idx === 1 ? 'ring-4 ring-yellow-400 md:scale-105' : ''}`}>
                {idx === 1 && (
                  <div className="absolute top-0 right-0 bg-yellow-400 text-yellow-900 px-4 py-2 rounded-bl-xl font-bold text-xs">
                    MOST POPULAR
                  </div>
                )}

                <div className={`bg-gradient-to-r ${tier.color} text-white p-6 rounded-t-xl mb-6`}>
                  <h3 className="text-2xl font-bold mb-2">{tier.level} Member</h3>
                  <p className="text-white/90">Spend {tier.minSpend}+</p>
                </div>

                <div className="space-y-3">
                  {tier.benefits.map((benefit, bidx) => (
                    <div key={bidx} className="flex items-start gap-3">
                      <Zap size={16} className="text-red-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>

                <button className="btn-premium-primary w-full mt-6">
                  Join Now
                </button>
              </div>
            ))}
          </div>

          {/* How It Works */}
          <div className="card-premium-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">How Loyalty Points Work</h3>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { step: 1, title: 'Earn', desc: '1 point per ₹10 spent' },
                { step: 2, title: 'Redeem', desc: '100 points = ₹100 credit' },
                { step: 3, title: 'Upgrade', desc: 'Reach tier milestones' },
                { step: 4, title: 'Enjoy', desc: 'Exclusive tier benefits' }
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                    {item.step}
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-2xl mx-auto">
          <div className="card-premium-lg bg-gradient-to-r from-red-50 to-red-100 border-2 border-red-200">
            <div className="text-center">
              <Gift size={48} className="mx-auto mb-4 text-red-600" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Subscribe to Our Newsletter</h3>
              <p className="text-gray-700 mb-6">
                Get exclusive offers, new menu items, and promotions delivered to your inbox!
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
          <Gift size={40} className="mx-auto mb-4 opacity-80" />
          <h2 className="text-3xl font-bold mb-4">Don't Miss Out on Amazing Deals!</h2>
          <p className="text-white/90 mb-8">
            Check back regularly for new offers and promotions. Enjoy premium Indo-Chinese cuisine at unbeatable prices.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-premium-primary bg-white text-red-600 hover:bg-white">
              Order Now
            </button>
            <button className="btn-premium-outline border-white text-white bg-white text-red-600">
              View Menu
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
