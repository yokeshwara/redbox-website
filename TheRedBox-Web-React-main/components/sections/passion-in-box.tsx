'use client';

import { Truck, MapPin, Clock, Utensils, Flame } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export function PassionInBoxSection() {
  const sectionRef = useRef(null);
  const [counters, setCounters] = useState({
    states: 0,
    outlets: 0,
    ingredients: 0,
    delivery: 0,
  });

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('[data-animate]').forEach((el, idx) => {
            setTimeout(() => {
              el.classList.add('animate-fade-in-up');
            }, idx * 100);
          });
          
          // Start counter animation
          animateCounters();
        }
      });
    }, { threshold: 0.1 });

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const animateCounters = () => {
    const duration = 2000; // 2 seconds
    const frameRate = 60;
    const frames = (duration / 1000) * frameRate;
    const increment = 1 / frames;
    let progress = 0;

    const interval = setInterval(() => {
      progress += increment;
      if (progress >= 1) {
        progress = 1;
        clearInterval(interval);
      }

      setCounters({
        states: Math.floor(progress * 5),
        outlets: Math.floor(progress * 20),
        ingredients: Math.floor(progress * 100),
        delivery: Math.floor(progress * 45),
      });
    }, 1000 / frameRate);
  };

  return (
    <section ref={sectionRef} className="w-full py-12 md:py-20 bg-gradient-to-b from-white via-red-50 to-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-100 rounded-full opacity-20 -mr-48 -mt-48 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-red-100 rounded-full opacity-20 -ml-40 -mb-40 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div data-animate className="text-center mb-16 opacity-0">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4 leading-tight">
            Passion in a Box
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto font-medium">
            The Red Box offers you what you need in this fast paced world and busy schedule
          </p>
        </div>

        {/* Main content grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Left - Image/Visual */}
          <div data-animate className="opacity-0 flex justify-center md:justify-start">
            <div className="relative">
              {/* Red Box Visual */}
              <div className="bg-red-600 rounded-3xl p-12 text-white shadow-2xl">
                <div className="text-center">
                  <div className="mb-6 flex justify-center">
                    <Flame size={56} className="text-white" />
                  </div>
                  <h3 className="text-3xl font-bold mb-4">Fresh & Tasty</h3>
                  <p className="text-red-100 text-lg">Indo-Chinese cuisine on-the-go</p>
                  <div className="mt-8 pt-8 border-t border-red-400">
                    <p className="text-sm text-red-100 mb-2">Made Fresh. Served Hot.</p>
                    <p className="text-2xl font-bold">Always Ready for You</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div data-animate className="opacity-0">
            <div className="space-y-6">
              {/* Feature 1 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
                    <Utensils className="h-6 w-6 text-red-600" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-black mb-2">Tasty Indo-Chinese Fresh Food</h3>
                  <p className="text-gray-700">Authentic recipes crafted with the freshest ingredients and cooked to perfection for every order.</p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
                    <MapPin className="h-6 w-6 text-red-600" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-black mb-2">Multiple Locations Across South India</h3>
                  <p className="text-gray-700">Strategically spread across prime locations in Chennai, Bangalore, Vizag, Pondicherry and Coimbatore.</p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
                    <Truck className="h-6 w-6 text-red-600" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-black mb-2">Easy Ordering & Delivery</h3>
                  <p className="text-gray-700">Pick it up from any of our outlets or order from the comfort of your home for quick delivery to your doorstep.</p>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
                    <Clock className="h-6 w-6 text-red-600" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-black mb-2">Perfect for Your Busy Schedule</h3>
                  <p className="text-gray-700">Designed for the fast-paced modern lifestyle—delicious meals ready whenever you need them.</p>
                </div>
              </div>
            </div>


          </div>
        </div>

        {/* Key metrics */}
        <div data-animate className="opacity-0 grid md:grid-cols-3 gap-8 pt-12 border-t-2 border-red-200">
          <div className="text-center">
            <p className="text-4xl font-bold text-red-600 mb-2">150K+</p>
            <p className="text-gray-700 font-medium">Total Orders</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-red-600 mb-2">₹5Cr+</p>
            <p className="text-gray-700 font-medium">Revenue Generated</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-red-600 mb-2">98%</p>
            <p className="text-gray-700 font-medium">Customer Satisfaction</p>
          </div>
        </div>
      </div>
    </section>
  );
}
