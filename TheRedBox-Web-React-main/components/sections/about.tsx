import Link from 'next/link';
import { CheckCircle } from 'lucide-react';

export function AboutSection() {
  const features = [
    'Authentic Indo-Chinese Recipes',
    'Fresh Ingredients, Cooked to Order',
    'Quick Service, Great Value',
    'Perfect for Takeaway & Delivery',
  ];

  const stats = [
    { number: '50+', label: 'Menu Items' },
    { number: '20+', label: 'Locations Served' },
    { number: '100K+', label: 'Happy Customers' },
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <div className="relative">
            <div
              className="rounded-2xl h-96 md:h-full bg-cover bg-center"
              style={{
                backgroundImage: 'url(/placeholder.svg?height=500&width=400)',
              }}
            />
            {/* Decorative Circle */}
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-red-600 rounded-full opacity-20" />
          </div>

          {/* Right - Content */}
          <div>
            <div className="mb-6">
              <span className="text-red-600 text-sm font-semibold flex items-center gap-2">
                <span className="w-2 h-2 bg-red-600 rounded-full" />
                WHAT WE OFFER
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Signature Indo-Chinese Creations
            </h2>

            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Step into The Red Box for a culinary journey through wok-tossed noodles, spicy fried rice, and mouthwatering starters—all made fresh to order. Our philosophy is simple: serve delicious food, fast, in a vibrant and welcoming atmosphere. Whether you're dining in, taking away, or ordering online, The Red Box promises a memorable experience every time.
            </p>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {features.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700 font-medium">{feature}</span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 bg-gray-50 rounded-xl p-8 mb-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-red-600 mb-2">
                    {stat.number}
                  </div>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>

            <Link
              href="#story"
              className="inline-flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-red-700 transition"
            >
              Discover Our Story
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
