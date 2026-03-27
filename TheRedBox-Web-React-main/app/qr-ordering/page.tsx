'use client';

import { Header } from '@/components/header';
import { BreadcrumbHeader } from '@/components/breadcrumb-header';
import { Footer } from '@/components/footer';
import { QrCode, Smartphone, Zap, Users, Clock, Wallet } from 'lucide-react';
import { useState } from 'react';

const features = [
  {
    icon: <QrCode size={32} />,
    title: 'Scan QR Code',
    description: 'Simply scan the unique QR code at your table to access our menu instantly'
  },
  {
    icon: <Smartphone size={32} />,
    title: 'Browse & Order',
    description: 'Browse our menu, customize dishes, and place orders directly from your phone'
  },
  {
    icon: <Zap size={32} />,
    title: 'Instant Service',
    description: 'Your order goes directly to the kitchen. No waiting for servers to write orders'
  },
  {
    icon: <Users size={32} />,
    title: 'Multiple Payments',
    description: 'Pay separately or split the bill easily among friends and family'
  },
  {
    icon: <Clock size={32} />,
    title: 'Real-time Updates',
    description: 'Track your order status in real-time and know when each dish is ready'
  },
  {
    icon: <Wallet size={32} />,
    title: 'Digital Wallet',
    description: 'Pay securely through multiple payment methods - Card, UPI, Digital Wallet'
  }
];

const steps = [
  {
    number: 1,
    title: 'Locate QR Code',
    description: 'Look for the QR code displayed at your table or ask your server'
  },
  {
    number: 2,
    title: 'Scan & Connect',
    description: 'Scan the QR with your smartphone camera or QR code reader app'
  },
  {
    number: 3,
    title: 'View Menu',
    description: 'Browse our full menu with photos, descriptions, and prices'
  },
  {
    number: 4,
    title: 'Customize & Order',
    description: 'Customize your dishes, add special requests, and confirm your order'
  },
  {
    number: 5,
    title: 'Track & Enjoy',
    description: 'Receive real-time updates and enjoy your food as it arrives hot and fresh'
  }
];

export default function QROrderingPage() {
  const [selectedTab, setSelectedTab] = useState<'customers' | 'restaurants'>('customers');

  return (
    <main className="w-full bg-white">
      <Header />
      <BreadcrumbHeader
        title="QR Table Ordering"
        subtitle="Contactless Dining at Its Best"
      />

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-red-600 to-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <QrCode size={40} />
            <h2 className="text-3xl md:text-4xl font-bold">Scan. Order. Enjoy.</h2>
            <QrCode size={40} />
          </div>
          <p className="text-red-100 text-lg max-w-3xl mx-auto mb-8">
            Experience the future of dining with our revolutionary QR code table ordering system. No servers, no wait times, just great food and seamless service.
          </p>
          <button className="btn-premium-primary bg-white text-red-600 hover:bg-red-50">
            Download Menu
          </button>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="section-header mb-12">
            <p className="section-label">WHY QR ORDERING</p>
            <h2 className="section-title">Revolutionary Dining Experience</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="card-premium text-center hover-lift">
                <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-red-600 mx-auto mb-4 group-hover:bg-red-600 group-hover:text-white transition-smooth">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-700 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 md:py-16 px-4 md:px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="section-header mb-12">
            <p className="section-label">SIMPLE & EASY</p>
            <h2 className="section-title">How QR Ordering Works</h2>
          </div>

          <div className="grid md:grid-cols-5 gap-4 md:gap-2">
            {steps.map((step) => (
              <div key={step.number} className="relative">
                {/* Connecting Line */}
                {step.number < steps.length && (
                  <div className="hidden md:block absolute top-12 left-1/2 w-full h-1 bg-gradient-to-r from-red-600 to-red-400" />
                )}

                {/* Step Card */}
                <div className="card-premium text-center relative z-10">
                  <div className="w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                    {step.number}
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Tab */}
      <section className="py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="section-header mb-12">
            <p className="section-label">COMPARE EXPERIENCES</p>
            <h2 className="section-title">Traditional vs QR Ordering</h2>
          </div>

          {/* Tab Buttons */}
          <div className="flex justify-center gap-4 mb-12">
            <button
              onClick={() => setSelectedTab('customers')}
              className={`px-8 py-3 rounded-full font-semibold transition-smooth ${
                selectedTab === 'customers'
                  ? 'bg-red-600 text-white shadow-elegant-lg'
                  : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
              }`}
            >
              For Customers
            </button>
            <button
              onClick={() => setSelectedTab('restaurants')}
              className={`px-8 py-3 rounded-full font-semibold transition-smooth ${
                selectedTab === 'restaurants'
                  ? 'bg-red-600 text-white shadow-elegant-lg'
                  : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
              }`}
            >
              For Restaurant
            </button>
          </div>

          {/* Comparison Content */}
          {selectedTab === 'customers' && (
            <div className="grid md:grid-cols-2 gap-8">
              <div className="card-premium-lg border-2 border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-6 pb-4 border-b-2 border-gray-200">Traditional Ordering</h3>
                <ul className="space-y-3">
                  {['Wait for server to arrive', 'Browse physical menu', 'Ask server questions', 'Wait to place order', 'Manual payment process', 'Server memory on preferences'].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-red-600 font-bold text-lg leading-none">✗</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-premium-lg border-2 border-red-600 ring-2 ring-offset-2 ring-red-600">
                <h3 className="text-xl font-bold text-red-600 mb-6 pb-4 border-b-2 border-red-600">QR Code Ordering</h3>
                <ul className="space-y-3">
                  {['Instant menu access', 'See photos & descriptions', 'Know prices upfront', 'Order instantly', 'Multiple payment options', 'Order history & favorites'].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-green-600 font-bold text-lg leading-none">✓</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {selectedTab === 'restaurants' && (
            <div className="grid md:grid-cols-2 gap-8">
              <div className="card-premium-lg border-2 border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-6 pb-4 border-b-2 border-gray-200">Traditional System</h3>
                <ul className="space-y-3">
                  {['High labor costs', 'Order writing errors', 'Slow service', 'Customer complaints', 'Limited analytics', 'Difficult scalability'].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-red-600 font-bold text-lg leading-none">✗</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-premium-lg border-2 border-red-600 ring-2 ring-offset-2 ring-red-600">
                <h3 className="text-xl font-bold text-red-600 mb-6 pb-4 border-b-2 border-red-600">QR Code System</h3>
                <ul className="space-y-3">
                  {['Reduced staffing costs', 'Accurate orders', 'Faster service', 'Happy customers', 'Real-time insights', 'Easy to expand'].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-green-600 font-bold text-lg leading-none">✓</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Sample QR Code */}
      <section className="py-12 md:py-16 px-4 md:px-6 bg-gray-50">
        <div className="max-w-3xl mx-auto text-center">
          <div className="section-header mb-12">
            <p className="section-label">TRY IT NOW</p>
            <h2 className="section-title">Scan Our Sample QR Code</h2>
            <p className="text-gray-700 mt-4">
              Try the QR ordering experience with a sample code. Point your phone camera at the QR code below.
            </p>
          </div>

          <div className="card-premium-lg flex flex-col items-center">
            <div className="w-48 h-48 bg-gray-200 rounded-lg flex items-center justify-center mb-6">
              <QrCode size={64} className="text-gray-400" />
            </div>
            <p className="text-gray-600 mb-6">Scan with your phone camera to try QR ordering</p>
            <button className="btn-premium-primary">
              Download Sample QR Code
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="max-w-3xl mx-auto text-center cta-content">
          <h2 className="text-3xl font-bold mb-4">Ready for the Future of Dining?</h2>
          <p className="text-white/90 mb-8">
            Experience contactless ordering at The Red Box. Fast, convenient, and always available at your table.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-premium-primary bg-white text-red-600 hover:bg-gray-100">
              Reserve Table Now
            </button>
            <button className="btn-premium-outline border-white text-white hover:bg-white hover:bg-opacity-10">
              Learn More
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
