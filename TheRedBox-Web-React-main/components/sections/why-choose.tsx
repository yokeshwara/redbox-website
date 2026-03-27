import Link from 'next/link';

export function WhyChooseUsSection() {
  const features = [
    {
      title: 'Delicious Indo-Chinese Food',
      icon: '🍜',
      value: '50+',
    },
    {
      title: 'Warm Ambience',
      icon: '🌟',
      value: '4.9',
    },
    {
      title: 'Impeccable Service',
      icon: '👥',
      value: '99%',
    },
    {
      title: 'Takeaway & Delivery',
      icon: '🚚',
      value: '24x7',
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-red-600 text-sm font-semibold flex items-center gap-2 justify-center mb-4">
            <span className="w-2 h-2 bg-red-600 rounded-full" />
            WHY CHOOSE US
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Embark on a flavorful journey through our signature seafood creations, inspired by coastal traditions
            and today's culinary artistry
          </h2>
          <Link
            href="#menu"
            className="inline-flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-red-700 transition"
          >
            Read More
            <span>→</span>
          </Link>
        </div>

        {/* Feature Cards - Circular Layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mt-16">
          {features.map((feature, index) => (
            <div key={feature.title} className="flex flex-col items-center">
              {/* Circle Card */}
              <div
                className={`w-40 h-40 md:w-48 md:h-48 rounded-full flex flex-col items-center justify-center transition transform hover:scale-105 ${
                  index === 2
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}
              >
                <span className="text-4xl mb-2">{feature.icon}</span>
                <p className="text-center font-semibold text-sm px-4">{feature.title}</p>
              </div>
              {/* Value Below Circle */}
              <div className="mt-6 text-center">
                <div
                  className={`text-4xl md:text-5xl font-bold ${
                    index === 2 ? 'text-gray-900' : 'text-red-600'
                  }`}
                >
                  {feature.value}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
