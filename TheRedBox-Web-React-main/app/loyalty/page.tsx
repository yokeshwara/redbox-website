'use client';

import { Header } from '@/components/header';
import { BreadcrumbHeader } from '@/components/breadcrumb-header';
import { Footer } from '@/components/footer';
import { LoyaltyTierCard } from '@/components/loyalty-tier-card';
import { Gift, TrendingUp, Award, Calendar, MapPin } from 'lucide-react';

const loyaltyTiers = [
  {
    tierName: 'Silver',
    color: '#C0C0C0',
    minPoints: 0,
    maxPoints: 500,
    benefits: [
      { name: '1 point per rupee spent' },
      { name: '5% discount on birthday month' },
      { name: 'Free item every 100 points' },
      { name: 'Early access to new dishes' }
    ],
    icon: '⭐',
    isActive: true,
    currentPoints: 250
  },
  {
    tierName: 'Gold',
    color: '#FFD700',
    minPoints: 501,
    maxPoints: 1500,
    benefits: [
      { name: '1.5 points per rupee spent' },
      { name: '10% discount on birthday month' },
      { name: 'Free item every 75 points' },
      { name: 'Priority reservations' },
      { name: 'Exclusive Gold member offers' }
    ],
    icon: '✨',
    currentPoints: 0
  },
  {
    tierName: 'Platinum',
    color: '#E5E4E2',
    minPoints: 1501,
    benefits: [
      { name: '2 points per rupee spent' },
      { name: '15% discount on birthday month' },
      { name: 'Free item every 50 points' },
      { name: 'VIP table reservations' },
      { name: 'Personal concierge service' },
      { name: 'Exclusive dining events' },
      { name: 'Special Platinum member gifts' }
    ],
    icon: '👑',
    currentPoints: 0
  }
];

const recentRewards = [
  { id: 1, title: 'Free Appetizer', points: 100, date: '2026-02-28', status: 'Redeemed' },
  { id: 2, title: '₹200 Off', points: 150, date: '2026-02-25', status: 'Redeemed' },
  { id: 3, title: 'Free Dessert', points: 80, date: '2026-02-20', status: 'Available' }
];

export default function LoyaltyPage() {
  return (
    <main className="w-full bg-white">
      <Header />
      <BreadcrumbHeader 
        title="Loyalty Program" 
        subtitle="Earn Points, Unlock Rewards"
      />

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-red-600 to-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">The Red Box Rewards Program</h2>
          <p className="text-red-100 text-lg max-w-3xl mx-auto">
            Earn points on every order and unlock exclusive benefits, special discounts, and VIP experiences
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-6">
            <div className="card-premium text-center">
              <TrendingUp size={32} className="text-red-600 mx-auto mb-3" />
              <p className="text-2xl font-bold text-gray-900 mb-1">250</p>
              <p className="text-sm text-gray-600">Points Available</p>
            </div>
            <div className="card-premium text-center">
              <Award size={32} className="text-red-600 mx-auto mb-3" />
              <p className="text-2xl font-bold text-gray-900 mb-1">Silver</p>
              <p className="text-sm text-gray-600">Current Tier</p>
            </div>
            <div className="card-premium text-center">
              <Gift size={32} className="text-red-600 mx-auto mb-3" />
              <p className="text-2xl font-bold text-gray-900 mb-1">3</p>
              <p className="text-sm text-gray-600">Rewards Available</p>
            </div>
            <div className="card-premium text-center">
              <Calendar size={32} className="text-red-600 mx-auto mb-3" />
              <p className="text-2xl font-bold text-gray-900 mb-1">18</p>
              <p className="text-sm text-gray-600">Days to Birthday</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 md:py-16 px-4 md:px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="section-header mb-12">
            <p className="section-label">HOW TO EARN</p>
            <h2 className="section-title">Simple Ways to Earn Points</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: '🍽️',
                title: 'Dine In',
                description: 'Earn 1 point per rupee on every in-restaurant order'
              },
              {
                icon: '📦',
                title: 'Takeaway',
                description: 'Get points on takeaway orders at any of our branches'
              },
              {
                icon: '🚚',
                title: 'Online Delivery',
                description: 'Earn points when you order through our delivery partners'
              },
              {
                icon: '🎉',
                title: 'Bonus Points',
                description: 'Get extra points on birthdays and special occasions'
              }
            ].map((item, idx) => (
              <div key={idx} className="card-premium text-center">
                <p className="text-4xl mb-4">{item.icon}</p>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Loyalty Tiers */}
      <section className="py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="section-header mb-12">
            <p className="section-label">EXCLUSIVE BENEFITS</p>
            <h2 className="section-title">Loyalty Tiers</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {loyaltyTiers.map((tier) => (
              <LoyaltyTierCard key={tier.tierName} {...tier} />
            ))}
          </div>
        </div>
      </section>

      {/* Rewards Available */}
      <section className="py-12 md:py-16 px-4 md:px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="section-header mb-12">
            <p className="section-label">YOUR REWARDS</p>
            <h2 className="section-title">Available & Redeemed</h2>
          </div>

          <div className="space-y-4">
            {recentRewards.map((reward) => (
              <div key={reward.id} className="card-premium flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-1">{reward.title}</h3>
                  <p className="text-sm text-gray-600">{reward.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-red-600 mb-1">{reward.points} pts</p>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    reward.status === 'Redeemed'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-blue-100 text-blue-700'
                  }`}>
                    {reward.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="section-header mb-12">
            <p className="section-label">FAQS</p>
            <h2 className="section-title">Loyalty Program Questions</h2>
          </div>

          <div className="space-y-3">
            {[
              {
                q: 'Do my points expire?',
                a: 'Points are valid for 2 years from the date of earning. Inactive accounts may forfeit points after 12 months.'
              },
              {
                q: 'Can I transfer points to someone else?',
                a: 'Points are non-transferable and are linked to your account. However, you can use your points to purchase gift cards.'
              },
              {
                q: 'How do I check my points balance?',
                a: 'You can check your balance anytime by visiting our app, website account section, or asking our staff in-restaurant.'
              },
              {
                q: 'Do birthday points work for dine-in only?',
                a: 'Birthday discounts apply to all ordering methods - dine-in, takeaway, and online delivery.'
              }
            ].map((faq, idx) => (
              <details key={idx} className="card-premium group cursor-pointer">
                <summary className="flex items-center justify-between font-bold text-gray-900 hover:text-red-600 transition">
                  {faq.q}
                  <span className="text-red-600 transition group-open:rotate-180">▼</span>
                </summary>
                <p className="text-gray-700 mt-4 pt-4 border-t border-gray-200">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 px-4 md:px-6 bg-red-600 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Earn Rewards?</h2>
          <p className="text-red-100 mb-8">Join our loyalty program and start earning points on your next order</p>
          <button className="btn-premium-primary bg-white text-red-600 hover:bg-red-50">
            Sign In to Your Account
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
