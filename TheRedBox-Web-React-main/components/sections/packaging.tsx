'use client';

import { useEffect, useRef } from 'react';
import { Box, Droplet, Leaf } from 'lucide-react';

export function PackagingSection() {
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

  const packagingFeatures = [
    {
      icon: Box,
      title: 'Food-Grade Box',
      description: 'Eco-friendly paper box laminated to food standards, convenient to carry in bags, resealable for later consumption, and reduces spillage.'
    },
    {
      icon: Droplet,
      title: 'Spill-Proof Cups',
      description: 'Our soups are delivered in spill-proof paper cups that securely maintain heat and prevent leakage during delivery.'
    },
    {
      icon: Leaf,
      title: 'Eco-Friendly',
      description: 'Sustainable packaging made from recyclable materials, designed for convenience without compromising the environment.'
    }
  ];

  return (
    <section className="w-full py-12 md:py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16" data-animate>
          <p className="text-red-600 text-sm font-semibold mb-4">THE BOX</p>
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
            Red Box Packaging
          </h2>
          <p className="text-lg text-black max-w-3xl mx-auto leading-relaxed">
            Packaging is the make-or-break deal when it comes to take-away food. Our foods are delivered in a box, making it convenient to carry in a bag, reseal for later consumption, and reduces spillage which suits anyone's busy lifestyle.
          </p>
        </div>

        {/* Image Section */}
        <div className="mb-20" data-animate>
          <img 
            src="/images/packaging.png" 
            alt="The Red Box Packaging - Eco-friendly food-grade boxes and spill-proof cups" 
            className="w-full h-auto rounded-2xl shadow-2xl"
          />
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8" ref={sectionRef}>
          {packagingFeatures.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                data-animate
                className="group bg-white border-2 border-red-600 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 opacity-0"
              >
                {/* Icon */}
                <div className="mb-6">
                  <div className="inline-flex p-4 bg-red-600 rounded-xl group-hover:bg-red-700 transition">
                    <Icon size={32} className="text-white" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-black mb-4">{feature.title}</h3>
                <p className="text-black leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Message */}
        <div 
          data-animate 
          className="mt-16 bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-12 text-center opacity-0"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Convenience Meets Quality
          </h3>
          <p className="text-red-50 text-lg max-w-2xl mx-auto">
            Every meal from The Red Box is thoughtfully packaged to ensure your food arrives fresh, hot, and ready to enjoy.
          </p>
        </div>
      </div>
    </section>
  );
}
