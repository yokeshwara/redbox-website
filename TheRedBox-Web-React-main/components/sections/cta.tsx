import Link from 'next/link';
import { Utensils, Sparkles, Users, MapPin } from 'lucide-react';

export function CTASection() {
  const stats = [
    {
      icon: Utensils,
      number: '50+',
      label: 'Indo-Chinese Dishes on Our Menu',
    },
    {
      icon: Sparkles,
      number: '99%',
      label: 'Customer Satisfaction Rate',
    },
    {
      icon: Users,
      number: '100K+',
      label: 'Happy Customers Served',
    },
    {
      icon: MapPin,
      number: '20+',
      label: 'Locations Across India',
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'url(/placeholder.svg?height=1080&width=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Main Content */}
        <div className="text-center mb-16">
          <span className="text-red-600 text-sm font-semibold flex items-center gap-2 justify-center mb-4">
            <span className="w-2 h-2 bg-red-600 rounded-full" />
            GET IN TOUCH WITH THE RED BOX!
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Order, Reserve, or Ask Us Anything
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
            Have a question, want to reserve a table, or need help with your order? Our team is here to make your Red Box experience perfect. Reach out now!
          </p>

          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <Link
              href="#contact"
              className="bg-red-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-red-700 transition flex items-center gap-2 justify-center whitespace-nowrap"
            >
              Contact The Red Box
              <span>→</span>
            </Link>
            <Link
              href="#reserve"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-gray-900 transition flex items-center gap-2 justify-center whitespace-nowrap"
            >
              Reserve Your Table
              <span>→</span>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mt-16">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="text-center p-6 md:p-8 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition"
              >
                <Icon className="w-12 h-12 text-red-600 mx-auto mb-4" />
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  {stat.number}
                </div>
                <p className="text-gray-300 text-sm md:text-base">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
