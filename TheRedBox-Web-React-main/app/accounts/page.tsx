'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { BreadcrumbHeader } from '@/components/breadcrumb-header';
import { Footer } from '@/components/footer';
import { User, Heart, Zap, History, LogOut, Settings, Star, Award } from 'lucide-react';

type Tab = 'profile' | 'reservations' | 'loyalty' | 'favorites' | 'settings';

export default function AccountsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return (
      <main className="w-full bg-white">
        <Header />
        <BreadcrumbHeader
          title="My Account"
          subtitle="Manage Your Redbox Experience"
        />

        <div className="py-12 md:py-24 px-4 md:px-6">
          <div className="max-w-md mx-auto">
            <div className="card-premium-lg text-center">
              <User size={48} className="text-red-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Welcome Back</h2>
              <p className="text-gray-600 mb-8">
                Sign in to your account to view reservations, track loyalty points, and more
              </p>

              <div className="space-y-4 mb-8">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Email Address</label>
                  <input
                    type="email"
                    placeholder="your.email@example.com"
                    className="input-premium w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="input-premium w-full"
                  />
                </div>
              </div>

              <button
                onClick={() => setIsLoggedIn(true)}
                className="btn-premium-primary w-full mb-4"
              >
                Sign In
              </button>
              <p className="text-gray-600">
                Don't have an account? <button className="text-red-600 font-semibold hover:underline">Sign up</button>
              </p>
            </div>
          </div>
        </div>

        <Footer />
      </main>
    );
  }

  return (
    <main className="w-full bg-white">
      <Header />
      <BreadcrumbHeader
        title="My Account"
        subtitle="Manage Your Redbox Experience"
      />

      <div className="py-12 md:py-24 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Sidebar Navigation */}
            <div className="md:col-span-1">
              <div className="card-premium sticky top-24">
                <div className="mb-8 pb-8 border-b border-gray-200">
                  <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center text-white font-bold text-2xl mb-4">
                    RK
                  </div>
                  <p className="font-bold text-gray-900 mb-1">Rajesh Kumar</p>
                  <p className="text-sm text-gray-600">Premium Member</p>
                </div>

                <div className="space-y-2">
                  <button
                    onClick={() => setActiveTab('profile')}
                    className={`w-full text-left px-4 py-3 rounded-lg font-semibold transition-all flex items-center gap-3 ${
                      activeTab === 'profile'
                        ? 'bg-red-100 text-red-600'
                        : 'text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <User size={18} />
                    Profile
                  </button>
                  <button
                    onClick={() => setActiveTab('reservations')}
                    className={`w-full text-left px-4 py-3 rounded-lg font-semibold transition-all flex items-center gap-3 ${
                      activeTab === 'reservations'
                        ? 'bg-red-100 text-red-600'
                        : 'text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <History size={18} />
                    Reservations
                  </button>
                  <button
                    onClick={() => setActiveTab('loyalty')}
                    className={`w-full text-left px-4 py-3 rounded-lg font-semibold transition-all flex items-center gap-3 ${
                      activeTab === 'loyalty'
                        ? 'bg-red-100 text-red-600'
                        : 'text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <Award size={18} />
                    Loyalty Program
                  </button>
                  <button
                    onClick={() => setActiveTab('favorites')}
                    className={`w-full text-left px-4 py-3 rounded-lg font-semibold transition-all flex items-center gap-3 ${
                      activeTab === 'favorites'
                        ? 'bg-red-100 text-red-600'
                        : 'text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <Heart size={18} />
                    Favorites
                  </button>
                  <button
                    onClick={() => setActiveTab('settings')}
                    className={`w-full text-left px-4 py-3 rounded-lg font-semibold transition-all flex items-center gap-3 ${
                      activeTab === 'settings'
                        ? 'bg-red-100 text-red-600'
                        : 'text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <Settings size={18} />
                    Settings
                  </button>

                  <div className="pt-4 border-t border-gray-200 mt-4">
                    <button
                      onClick={() => setIsLoggedIn(false)}
                      className="w-full text-left px-4 py-3 rounded-lg text-gray-900 hover:bg-gray-100 font-semibold transition-all flex items-center gap-3"
                    >
                      <LogOut size={18} />
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="md:col-span-3">
              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <div className="space-y-6 animate-fade-in-up">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">My Profile</h2>

                  <div className="card-premium-lg">
                    <h3 className="text-lg font-bold text-gray-900 mb-6">Personal Information</h3>
                    <div className="grid md:grid-cols-2 gap-6 mb-8">
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">Full Name</label>
                        <input type="text" value="Rajesh Kumar" className="input-premium w-full" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">Email</label>
                        <input type="email" value="rajesh@example.com" className="input-premium w-full" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">Phone</label>
                        <input type="tel" value="+91 98765 43210" className="input-premium w-full" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">Member Since</label>
                        <input type="text" value="March 2024" disabled className="input-premium w-full bg-gray-100" />
                      </div>
                    </div>
                    <button className="btn-premium-primary">Save Changes</button>
                  </div>
                </div>
              )}

              {/* Reservations Tab */}
              {activeTab === 'reservations' && (
                <div className="space-y-6 animate-fade-in-up">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">My Reservations</h2>

                  <div className="card-premium">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-bold text-gray-900 mb-2">Chennai - Marina Drive</h3>
                        <p className="text-sm text-gray-600 mb-3">March 15, 2024 at 7:30 PM</p>
                        <p className="text-sm font-semibold text-gray-900">4 guests</p>
                      </div>
                      <span className="badge-premium-green">Confirmed</span>
                    </div>
                  </div>

                  <div className="card-premium">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-bold text-gray-900 mb-2">Bangalore - Koramangala</h3>
                        <p className="text-sm text-gray-600 mb-3">March 22, 2024 at 1:00 PM</p>
                        <p className="text-sm font-semibold text-gray-900">2 guests</p>
                      </div>
                      <span className="badge-premium bg-blue-100 text-blue-700">Upcoming</span>
                    </div>
                  </div>

                  <a href="/reservation" className="btn-premium-primary inline-block">
                    Make New Reservation
                  </a>
                </div>
              )}

              {/* Loyalty Tab */}
              {activeTab === 'loyalty' && (
                <div className="space-y-6 animate-fade-in-up">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Loyalty Program</h2>

                  <div className="card-premium-lg bg-gradient-to-r from-red-50 to-red-100 border-2 border-red-200">
                    <div className="flex justify-between items-start mb-8">
                      <div>
                        <p className="text-red-600 font-semibold text-sm uppercase mb-2">Current Points</p>
                        <p className="text-5xl font-bold text-red-600">1,250</p>
                      </div>
                      <Award size={48} className="text-red-600" />
                    </div>
                    <div className="w-full bg-red-200 rounded-full h-3 mb-4">
                      <div className="bg-red-600 h-3 rounded-full" style={{ width: '65%' }} />
                    </div>
                    <p className="text-sm text-gray-700">
                      <span className="font-bold">650 points</span> until next tier (Gold Member)
                    </p>
                  </div>

                  <div className="card-premium">
                    <h3 className="font-bold text-gray-900 mb-4">Tier Benefits</h3>
                    <div className="space-y-3">
                      {[
                        { tier: 'Silver', discount: '5%', icon: '●' },
                        { tier: 'Gold', discount: '10%', icon: '◆' },
                        { tier: 'Platinum', discount: '15%', icon: '★' }
                      ].map((item) => (
                        <div key={item.tier} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span>{item.icon} {item.tier} Member</span>
                          <span className="font-semibold text-red-600">{item.discount} discount</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Favorites Tab */}
              {activeTab === 'favorites' && (
                <div className="space-y-6 animate-fade-in-up">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Favorite Dishes</h2>

                  <div className="grid md:grid-cols-2 gap-6">
                    {['Chilli Chicken', 'Paneer Hakka', 'Hakka Noodles', 'Fried Rice'].map((dish) => (
                      <div key={dish} className="card-premium">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-bold text-gray-900 mb-2">{dish}</h3>
                            <div className="flex text-yellow-400 mb-2">
                              {[...Array(5)].map((_, i) => (
                                <span key={i}>★</span>
                              ))}
                            </div>
                            <p className="text-sm text-gray-600">Ordered 3 times</p>
                          </div>
                          <Heart size={20} className="text-red-600 fill-red-600" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Settings Tab */}
              {activeTab === 'settings' && (
                <div className="space-y-6 animate-fade-in-up">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Settings</h2>

                  <div className="card-premium-lg">
                    <h3 className="font-bold text-gray-900 mb-6">Notifications</h3>
                    <div className="space-y-4">
                      {[
                        { label: 'Email Notifications', desc: 'Receive updates via email' },
                        { label: 'SMS Alerts', desc: 'Get reservation reminders' },
                        { label: 'Promotional Offers', desc: 'Special deals and discounts' }
                      ].map((item) => (
                        <div key={item.label} className="flex justify-between items-center">
                          <div>
                            <p className="font-semibold text-gray-900">{item.label}</p>
                            <p className="text-sm text-gray-600">{item.desc}</p>
                          </div>
                          <input type="checkbox" className="w-6 h-6" defaultChecked />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="card-premium">
                    <h3 className="font-bold text-gray-900 mb-4">Account</h3>
                    <button className="btn-premium-outline w-full mb-3">Change Password</button>
                    <button className="btn-premium-outline w-full text-red-600 border-red-600">Delete Account</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
