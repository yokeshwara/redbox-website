'use client';

import { useEffect, useRef } from 'react';
import { Fish, Star, Check, Clock } from 'lucide-react';

export function WhyChooseUsSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('[data-animate]').forEach((el, idx) => {
            setTimeout(() => {
              el.classList.add('animate-fade-in-up');
            }, idx * 150);
          });
        }
      });
    }, { threshold: 0.1 });

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="w-full py-12 md:py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Title */}
        <div data-animate className="text-center mb-12 opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards' }}>
          <p className="text-red-600 text-sm font-semibold mb-4">WHY CHOOSE US</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Embark on a flavorful journey through our signature seafood creations, inspired by coastal traditions and today's culinary artistry
          </h2>
        </div>

        {/* CTA Button */}
        <div data-animate className="flex justify-center mb-12 opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards' }}>
          <button className="bg-black text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-800 transition flex items-center gap-2">
            Read More
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-4 gap-6">
          {/* Card 1 - Premium Seafood */}
          <div data-animate className="bg-blue-100 rounded-3xl p-8 text-center opacity-0 hover:shadow-lg transition-shadow" style={{ animation: 'slideInUp 0.8s ease-out forwards' }}>
            <div className="mb-6 flex justify-center">
              <div className="w-14 h-14 bg-red-600 rounded-full flex items-center justify-center">
                <Fish size={28} className="text-white" />
              </div>
            </div>
            <p className="text-4xl font-bold text-gray-900 mb-3">50+</p>
            <p className="text-gray-700 font-semibold">Premium Seafood Dishes</p>
          </div>

          {/* Card 2 - Rating */}
          <div data-animate className="bg-white rounded-3xl p-8 text-center border border-gray-200 opacity-0 hover:shadow-lg transition-shadow" style={{ animation: 'slideInUp 0.8s ease-out forwards' }}>
            <div className="mb-6 flex justify-center">
              <div className="w-14 h-14 bg-yellow-400 rounded-full flex items-center justify-center">
                <Star size={28} className="text-white" />
              </div>
            </div>
            <p className="text-4xl font-bold text-gray-900 mb-3">4.9/5</p>
            <p className="text-gray-700 font-semibold">Customer Rating</p>
          </div>

          {/* Card 3 - Quality Assured */}
          <div data-animate className="bg-red-600 rounded-3xl p-8 text-center text-white opacity-0 hover:shadow-lg transition-shadow" style={{ animation: 'slideInUp 0.8s ease-out forwards' }}>
            <div className="mb-6 flex justify-center">
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center">
                <Check size={28} className="text-red-600" />
              </div>
            </div>
            <p className="text-4xl font-bold mb-3">100%</p>
            <p className="text-gray-100 font-semibold">Quality Assured</p>
          </div>

          {/* Card 4 - Availability */}
          <div data-animate className="bg-white rounded-3xl p-8 text-center border border-gray-200 opacity-0 hover:shadow-lg transition-shadow" style={{ animation: 'slideInUp 0.8s ease-out forwards' }}>
            <div className="mb-6 flex justify-center">
              <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center">
                <Clock size={28} className="text-white" />
              </div>
            </div>
            <p className="text-4xl font-bold text-gray-900 mb-3">24/7</p>
            <p className="text-gray-700 font-semibold">Always Available</p>
          </div>
        </div>
      </div>
    </section>
  );
}
