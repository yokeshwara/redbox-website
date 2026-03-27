'use client';

import { CheckCircle } from 'lucide-react';
import { useEffect, useRef } from 'react';

export function AboutUsSection() {
  const sectionRef = useRef(null);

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

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="w-full py-20 md:py-32 bg-white" ref={sectionRef}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Centered Title */}
        <div data-animate className="text-center mb-20 opacity-0">
          <p className="text-red-600 text-sm font-semibold mb-4">ABOUT US</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black">
            The Red Box is your destination for authentic Indo-Chinese cuisine
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <div data-animate className="flex justify-center opacity-0">
            <div className="relative w-full max-w-md">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/about2-c2pwoeiGj1XkauVhlFaD6jhzvXTn5C.png"
                alt="Redbox branded packaging"
                className="w-full rounded-2xl object-cover"
              />
            </div>
          </div>

          {/* Right - Content */}
          <div data-animate className="opacity-0">
            <p className="text-black text-lg mb-8 leading-relaxed font-medium">
              Wok-tossed noodles, spicy fried rice, and mouthwatering starters—all made fresh to order. Our philosophy is simple: serve delicious food, fast, in a vibrant and welcoming atmosphere. Whether you're dining in, taking away, or ordering online. The Red Box promises a memorable experience every time.
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-red-600 mt-1 flex-shrink-0" />
                <span className="text-black font-medium">Authentic Indo-Chinese Recipes</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-red-600 mt-1 flex-shrink-0" />
                <span className="text-black font-medium">Fresh Ingredients, Cooked to Order</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-red-600 mt-1 flex-shrink-0" />
                <span className="text-black font-medium">Quick Service, Great Value</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-red-600 mt-1 flex-shrink-0" />
                <span className="text-black font-medium">Perfect for Takeaway & Delivery</span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-8 py-8 border-y border-red-600">
              <div className="text-center">
                <p className="text-3xl font-bold text-black">50+</p>
                <p className="text-black text-sm font-medium">Menu Items</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-black">20+</p>
                <p className="text-black text-sm font-medium">Locations Served</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-black">100K+</p>
                <p className="text-black text-sm font-medium">Happy Customers</p>
              </div>
            </div>

            {/* CTA Button */}
            <a href="/about">
              <button className="bg-red-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-red-700 transition flex items-center gap-2">
                Explore Our Story
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </a>
          </div>
        </div>
      </div>
    </section >
  );
}
