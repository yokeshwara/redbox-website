'use client';

import { Header } from '@/components/header';
import { BreadcrumbHeader } from '@/components/breadcrumb-header';
import { Footer } from '@/components/footer';
import Link from 'next/link';
import { Flame, Package, Zap, Shield, Users, Target, Eye, Award } from 'lucide-react';
import { useEffect, useRef } from 'react';

export default function AboutPage() {
  const setupAnimationObserver = (ref) => {
    if (!ref.current) return;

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

    observer.observe(ref.current);
    return () => observer.disconnect();
  };
  const values = [
    { icon: Flame, title: 'Signature Flavors', desc: 'Crafted recipes balancing authentic taste with modern preferences' },
    { icon: Package, title: 'Smart Packaging', desc: 'Our iconic red box designed to retain heat and enhance convenience' },
    { icon: Zap, title: 'Delivery-First Model', desc: 'Built specifically for takeaway and online delivery efficiency' },
    { icon: Shield, title: 'Hygiene & Quality', desc: 'Strict protocols from sourcing to final dispatch' }
  ];

  const visionPoints = [
    'Consistent taste across locations',
    'Speed without compromise',
    'Hygiene you can trust',
    'Value that satisfies'
  ];

  const commitments = [
    'Delivering fresh, hot meals every time',
    'Maintaining consistency across locations',
    'Innovating with new flavors',
    'Creating business opportunities through franchising',
    'Building a brand customers trust and love'
  ];

  const highlights = [
    { number: '2010', label: 'Founded' },
    { number: '2015', label: 'Expansion Started' },
    { number: '10K+', label: 'Happy Customers' },
    { number: '50+', label: 'Signature Dishes' }
  ];

  const heroRef = useRef(null);
  const whoWeAreRef = useRef(null);
  const ourStoryRef = useRef(null);
  const visionRef = useRef(null);
  const diffRef = useRef(null);
  const menuRef = useRef(null);
  const growthRef = useRef(null);
  const commitmentRef = useRef(null);

  useEffect(() => {
    [heroRef, whoWeAreRef, ourStoryRef, visionRef, diffRef, menuRef, growthRef, commitmentRef].forEach(ref => {
      setupAnimationObserver(ref);
    });
  }, []);

  return (
    <main className="w-full bg-white">
      <Header />
      <BreadcrumbHeader title="About The Red Box" subtitle="Our Story, Mission & Values" />

      {/* Hero Section */}
      <section className="pt-16 md:pt-24 lg:pt-32 pb-12 md:pb-20 lg:pb-32 px-3 md:px-4 lg:px-6 bg-gradient-to-b from-red-900 via-red-800 to-white" ref={heroRef}>
        <div className="max-w-6xl mx-auto text-center">
          <p data-animate className="text-xs md:text-sm text-red-200 font-semibold mb-2 md:mb-4 opacity-0 uppercase tracking-wider">ABOUT THE RED BOX</p>
          <h1 data-animate className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 text-white opacity-0 text-balance">
            The Red Box – Passion in a Box
          </h1>
          <p data-animate className="text-sm md:text-base lg:text-lg text-red-100 max-w-2xl mx-auto opacity-0 leading-relaxed">
            A fast-growing Indo-Chinese quick-service brand built for today's fast-paced lifestyle, delivering bold flavors and fresh ingredients in our signature red boxes
          </p>
          <div data-animate className="mt-6 md:mt-8 opacity-0">
            <div className="inline-block h-1 w-12 md:w-16 bg-gradient-to-r from-red-300 to-red-500 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-12 md:py-20 lg:py-32 px-3 md:px-4 lg:px-6 bg-white" ref={whoWeAreRef}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center">
            <div data-animate className="opacity-0 order-2 md:order-1">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 md:mb-6 text-gray-900">Who We Are</h2>
              <div className="space-y-3 md:space-y-4 text-sm md:text-base lg:text-lg text-gray-700 leading-relaxed">
                <p>
                  The Red Box is a fast-growing Indo-Chinese quick-service brand built for today's fast-paced lifestyle. We specialize in bold flavors, fresh ingredients, and meals packed conveniently in our signature red boxes.
                </p>
                <p className="font-semibold text-base md:text-lg lg:text-xl text-red-600">
                  We are not just a takeaway brand. We are an experience delivered in a box.
                </p>
                <p>
                  Our mission is to make great food quick, accessible, and consistent for everyone who craves authentic Indo-Chinese cuisine without the wait.
                </p>
              </div>
            </div>
            <div data-animate className="rounded-lg md:rounded-xl lg:rounded-3xl overflow-hidden shadow-elegant-lg opacity-0 hover:shadow-elegant-xl transition order-1 md:order-2">
              <img
                src="/images/about-1.jpg"
                alt="Red Box Packaging and Food"
                className="w-full h-48 sm:h-64 md:h-72 lg:h-96 object-cover hover:scale-105 transition duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-12 md:py-20 lg:py-32 px-3 md:px-4 lg:px-6 bg-gradient-to-b from-white to-red-50" ref={ourStoryRef}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center">
            <div data-animate className="rounded-lg md:rounded-xl lg:rounded-3xl overflow-hidden shadow-elegant-lg order-2 md:order-1 opacity-0 hover:shadow-elegant-xl transition">
              <img
                src="/images/about-4.jpg"
                alt="Signature Noodles"
                className="w-full h-48 sm:h-64 md:h-72 lg:h-96 object-cover hover:scale-105 transition duration-500"
              />
            </div>
            <div data-animate className="order-1 md:order-2 opacity-0">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 md:mb-6 text-gray-900">Our Story</h2>
              <div className="space-y-3 md:space-y-4 text-sm md:text-base lg:text-lg text-gray-700 leading-relaxed">
                <p>
                  The Red Box was born from a simple idea — great food should be quick, accessible, and consistent.
                </p>
                <p>
                  Inspired by the success of our flagship restaurant brand, The Chinese Story, we identified a growing demand for high-quality Indo-Chinese food in a faster, more convenient format.
                </p>
                <p>
                  That vision led to the launch of The Red Box — a delivery-first and takeaway-centric concept designed for urban food lovers. What started as a single idea has now grown into a multi-city brand serving thousands of happy customers.
                </p>
                <p className="font-semibold text-red-600 text-sm md:text-base">
                  Our commitment: Bold Taste. Quick Service. Pure Satisfaction.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Values Grid */}
      <section className="py-20 md:py-32 px-4 md:px-6 bg-white" ref={visionRef}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards' }}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Our Vision & Values</h2>
            <p className="text-gray-600 text-lg">What drives us forward every single day</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Vision */}
            <div data-animate className="bg-gradient-to-br from-red-600 to-red-700 rounded-2xl p-8 border border-red-500 opacity-0">
              <div className="flex items-center gap-3 mb-4">
                <Eye size={32} className="text-white" />
                <h3 className="text-2xl font-bold text-white">Our Vision</h3>
              </div>
              <p className="text-red-50 mb-6">
                To become India's most loved Indo-Chinese takeaway brand by delivering:
              </p>
              <ul className="space-y-3">
                {visionPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-white font-bold mt-1">✓</span>
                    <span className="text-red-50">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Mission */}
            <div data-animate className="bg-gradient-to-br from-red-900 to-red-800 rounded-2xl p-8 border border-red-700 text-white opacity-0">
              <div className="flex items-center gap-3 mb-4">
                <Target size={32} className="text-red-300" />
                <h3 className="text-2xl font-bold">Our Mission</h3>
              </div>
              <p className="text-red-100">
                We aim to redefine how people enjoy Indo-Chinese cuisine — making it smarter, faster, and more accessible.
              </p>
              <p className="text-red-100 mt-6 font-semibold">
                Every box carries our promise: Quality. Speed. Trust.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-12 md:py-16 px-4 md:px-6 bg-white" ref={diffRef}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards' }}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">What Makes Us Different</h2>
            <p className="text-gray-600 text-lg">The Red Box advantage that sets us apart</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, idx) => (
              <div key={idx} data-animate className="bg-white rounded-2xl p-8 border-2 border-red-600 hover:shadow-lg transition opacity-0">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <value.icon size={40} className="text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-red-600 mb-2">{value.title}</h3>
                    <p className="text-gray-700">{value.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Philosophy */}
      <section className="py-12 md:py-20 lg:py-32 px-3 md:px-4 lg:px-6 bg-white" ref={menuRef}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center">
            <div data-animate className="opacity-0 order-2 md:order-1">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 md:mb-6 text-gray-900">Our Menu Philosophy</h2>
              <p className="text-sm md:text-base lg:text-lg text-gray-700 leading-relaxed mb-4 md:mb-6">
                At The Red Box, every dish is created with one purpose — maximum flavor in every bite.
              </p>
              <div className="space-y-2 md:space-y-3">
                <p className="text-sm md:text-base text-gray-700">
                  <span className="font-bold text-red-600">Our Specialties:</span>
                </p>
                <ul className="space-y-1 md:space-y-2 ml-4">
                  <li className="text-xs md:text-sm lg:text-base text-gray-700">• Classic Hakka Noodles</li>
                  <li className="text-xs md:text-sm lg:text-base text-gray-700">• Flavor-packed Fried Rice</li>
                  <li className="text-xs md:text-sm lg:text-base text-gray-700">• Spicy Chilli Chicken & Paneer</li>
                  <li className="text-xs md:text-sm lg:text-base text-gray-700">• Manchurian specialties</li>
                  <li className="text-xs md:text-sm lg:text-base text-gray-700">• Signature combo meals</li>
                </ul>
              </div>
              <p className="text-sm md:text-base lg:text-lg text-gray-700 mt-4 md:mt-6">
                We focus on dishes that travel well, taste amazing, and satisfy cravings instantly.
              </p>
            </div>
            <div data-animate className="rounded-lg md:rounded-xl lg:rounded-3xl overflow-hidden shadow-elegant-lg opacity-0 hover:shadow-elegant-xl transition order-1 md:order-2">
              <img
                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=600&fit=crop"
                alt="Signature Dishes"
                className="w-full h-48 sm:h-64 md:h-72 lg:h-96 object-cover hover:scale-105 transition duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Growth Journey */}
      <section className="py-20 md:py-32 px-4 md:px-6 bg-gradient-to-b from-white to-red-50" ref={growthRef}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards' }}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Our Growth Journey</h2>
            <p className="text-gray-600 text-lg">From 2010 to today, a remarkable expansion</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12 items-center">
            <div data-animate className="rounded-3xl overflow-hidden shadow-elegant-lg opacity-0 hover:shadow-elegant-xl transition bg-black">
              <img
                src="images/about-4.png"
                alt="Red Box Products"
                className="w-full h-96 object-cover hover:scale-105 transition duration-500"
              />
            </div>
            <div className="space-y-6">
              <div data-animate className="bg-red-600 rounded-2xl p-6 border-2 border-red-500 opacity-0">
                <h3 className="text-xl font-bold text-white mb-2">2010 - The Beginning</h3>
                <p className="text-red-50">
                  The Red Box opens its first outlet, introducing Indo-Chinese fast food to the city.
                </p>
              </div>
              <div data-animate className="bg-red-600 rounded-2xl p-6 border-2 border-red-500 opacity-0">
                <h3 className="text-xl font-bold text-white mb-2">2015 - Multi-City Expansion</h3>
                <p className="text-red-50">
                  Expansion to multiple locations with an enhanced menu featuring signature dishes.
                </p>
              </div>
              <div data-animate className="bg-red-600 rounded-2xl p-6 border-2 border-red-500 opacity-0">
                <h3 className="text-xl font-bold text-white mb-2">2022 - Digital Revolution</h3>
                <p className="text-red-50">
                  Launch of online ordering and delivery, bringing favorites to homes across the city.
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {highlights.map((highlight, idx) => (
              <div key={idx} data-animate className="text-center p-8 bg-gradient-to-br from-red-900 to-red-800 rounded-2xl border border-red-700 opacity-0">
                <p className="text-4xl font-bold text-red-400 mb-2">{highlight.number}</p>
                <p className="text-white font-semibold">{highlight.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="py-12 md:py-16 px-4 md:px-6 bg-white mt-12 md:mt-16" ref={commitmentRef}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards' }}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Our Commitment</h2>
            <p className="text-gray-600 text-lg">What you can expect from us every single time</p>
          </div>

          <div data-animate className="bg-gradient-to-r from-red-900 to-red-800 rounded-2xl p-12 text-white mb-8 opacity-0">
            <h3 className="text-2xl font-bold mb-8 text-center">We are committed to:</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
              {commitments.map((commitment, idx) => (
                <div key={idx} className="text-center">
                  <div className="flex justify-center mb-4">
                    <Award size={32} className="text-red-200" />
                  </div>
                  <p className="text-red-100 font-semibold text-sm">{commitment}</p>
                </div>
              ))}
            </div>
          </div>

          <div data-animate className="bg-red-600 rounded-2xl p-12 border-2 border-red-500 text-center opacity-0">
            <p className="text-2xl md:text-3xl font-bold text-white mb-4">
              Our Promise
            </p>
            <p className="text-xl text-red-50 mb-2">
              When you order from The Red Box, you're not just ordering food —
            </p>
            <p className="text-lg text-red-50 mb-6">
              you're choosing flavor, speed, and reliability.
            </p>
            <p className="text-2xl font-bold text-white">
              Bold Taste. Quick Service. Pure Satisfaction.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-10 md:py-38 px-4 md:px-6 bg-gray-900 mt--20 mb-20">
        <div className="max-w-6xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Experience The Red Box</h2>
          <p className="text-gray-300 text-lg mb-12 max-w-2xl mx-auto">
            Join thousands of food lovers who trust us for authentic Indo-Chinese cuisine delivered fast and fresh.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/" className="inline-block bg-red-600 text-white px-8 py-3 rounded-full font-bold hover:bg-red-700 transition">
              Order Now
            </Link>
            <Link href="/" className="inline-block border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-gray-900 transition">
              Explore Menu
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
