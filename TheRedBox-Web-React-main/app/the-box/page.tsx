'use client';

import { useEffect, useRef } from 'react';
import { Header } from '@/components/header';
import { BreadcrumbHeader } from '@/components/breadcrumb-header';
import { Footer } from '@/components/footer';
import { PackagingSection } from '@/components/sections/packaging';
import { Check, Award, Zap, Heart, RefreshCw, Leaf } from 'lucide-react';

export default function TheBoxPage() {
  const benefitsRef = useRef(null);
  const workRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('[data-animate]').forEach((el, idx) => {
            setTimeout(() => {
              el.classList.add('animate-fade-in-up');
            }, idx * 100);
          });
        }
      });
    }, { threshold: 0.1 });

    [benefitsRef.current, workRef.current].forEach(el => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="w-full bg-white">
      <Header />
      <BreadcrumbHeader title="THE BOX" subtitle="Eco-Friendly Packaging Excellence" />
      <PackagingSection />

      {/* Why THE BOX Section */}
      <div ref={benefitsRef} className="py-8 md:py-6 bg-gradient-to-b from-white to-red-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          {/* Header */}
          <div className="text-center mb-10 opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards' }}>
            <p className="text-red-600 text-sm font-semibold mb-4 uppercase">WHY CHOOSE THE BOX</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black">
              Premium Packaging Benefits
            </h2>
            <p className="text-gray-700 text-lg max-w-3xl mx-auto">
              Our innovative packaging design combines convenience, sustainability, and quality to deliver the perfect meal experience.
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: Check,
                title: 'Food Safety',
                description: 'FDA-certified, food-grade materials ensure your meal remains fresh and safe from packaging contamination.'
              },
              {
                icon: Zap,
                title: 'Heat Retention',
                description: 'Specially designed insulation keeps your food hot and fresh during delivery, maintaining optimal temperature.'
              },
              {
                icon: Heart,
                title: 'Customer Comfort',
                description: 'Lightweight, easy-to-carry design with resealable lids for convenient storage and later consumption.'
              },
              {
                icon: RefreshCw,
                title: '100% Recyclable',
                description: 'Made from sustainable, recyclable materials that reduce environmental impact without compromising quality.'
              },
              {
                icon: Award,
                title: 'Spill Prevention',
                description: 'Advanced sealing technology prevents spillage and leakage, protecting your delivery and dining experience.'
              },
              {
                icon: Leaf,
                title: 'Eco-Conscious',
                description: 'We are committed to reducing plastic waste and supporting a sustainable future through responsible packaging.'
              }
            ].map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={idx}
                  data-animate
                  className="bg-white border-2 border-red-600 rounded-3xl p-8 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 opacity-0 group"
                >
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-red-700 transition">
                      <Icon size={28} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                      <p className="text-gray-700">{benefit.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div ref={workRef} className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          {/* Header */}
          <div className="text-center mb-16 opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards' }}>
            <p className="text-red-600 text-sm font-semibold mb-4 uppercase">OUR PROCESS</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black">
              From Kitchen to Your Door
            </h2>
            <p className="text-gray-700 text-lg max-w-3xl mx-auto">
              Every step of our packaging process is designed to ensure quality, safety, and sustainability.
            </p>
          </div>

          {/* Process Steps */}
          <div className="grid md:grid-cols-4 gap-4 md:gap-6">
            {[
              {
                num: '01',
                title: 'Fresh Preparation',
                description: 'Freshly prepared food in our kitchens'
              },
              {
                num: '02',
                title: 'Careful Packing',
                description: 'Packed in premium food-grade containers'
              },
              {
                num: '03',
                title: 'Secure Sealing',
                description: 'Sealed with spill-proof technology'
              },
              {
                num: '04',
                title: 'Quick Delivery',
                description: 'Delivered hot and fresh to your door'
              }
            ].map((step, idx) => (
              <div
                key={idx}
                data-animate
                className="relative opacity-0"
              >
                <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-3xl p-8 text-white text-center hover:shadow-xl transition-all duration-300 h-full flex flex-col justify-between">
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center border-4 border-red-600">
                    <span className="font-bold text-red-600 text-lg">{step.num}</span>
                  </div>
                  <div className="pt-8">
                    <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                    <p className="text-red-100 text-sm">{step.description}</p>
                  </div>
                </div>
                {idx < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-red-600">
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sustainability Section */}
      <div className="py-24 bg-gradient-to-br from-green-50 to-emerald-50 border-t-4 border-red-600">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="text-center mb-8 opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards' }}>
            <p className="text-black text-sm font-semibold mb-4 uppercase">OUR COMMITMENT</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              Sustainability Matters
            </h2>
            <p className="text-gray-700 text-lg max-w-3xl mx-auto">
              We're dedicated to protecting our planet while delivering exceptional food experiences to our customers.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                stat: '100%',
                label: 'Recyclable Materials'
              },
              {
                stat: '0',
                label: 'Single-Use Plastics'
              },
              {
                stat: '50%',
                label: 'Less Waste by 2025'
              }
            ].map((item, idx) => (
              <div
                key={idx}
                data-animate
                className="bg-white rounded-3xl p-10 text-center border-2 border-green-600 opacity-0 hover:shadow-xl transition"
              >
                <div className="text-5xl mb-4">{idx === 0 ? '♻️' : idx === 1 ? '🚫' : '🌱'}</div>
                <p className="text-4xl font-bold text-green-600 mb-2">{item.stat}</p>
                <p className="text-gray-900 font-semibold">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
