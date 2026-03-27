'use client';

export function TimelineSection() {
  const timelineEvents = [
    {
      year: '2010',
      title: 'The Beginning',
      description:
        'The Red Box opens its first outlet, introducing Indo-Chinese fast food to the city. Signature dishes like Hakka Noodles and Chilli Chicken become instant favorites.',
      image: '/placeholder.svg?height=100&width=100',
    },
    {
      year: '2015',
      title: 'Expansion to Multiple Locations',
      description:
        'Expansion to multiple locations. Menu grows to include Chef\'s Signature Platter, Red Box Grilled Chicken, and Classic Margherita Pizza, delighting foodies everywhere.',
      image: '/placeholder.svg?height=100&width=100',
    },
    {
      year: '2022',
      title: 'Online Revolution',
      description:
        'The Red Box launches online ordering and delivery, making favorites like Deluxe Dessert Selection and Indo-Chinese combos available at home.',
      image: '/placeholder.svg?height=100&width=100',
    },
  ];

  return (
    <section id="story" className="py-20 md:py-32 bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-red-600 text-sm font-semibold flex items-center gap-2 justify-center mb-4">
            <span className="w-2 h-2 bg-red-600 rounded-full" />
            OUR HISTORY
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Honoring our deep-rooted passion for seafood since day one
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-red-600 to-red-600 transform -translate-x-1/2" />

          <div className="space-y-12 md:space-y-24">
            {timelineEvents.map((event, index) => (
              <div key={event.year} className="relative">
                <div className={`grid md:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'md:text-right' : ''}`}>
                  {/* Content */}
                  <div className={index % 2 === 1 ? 'md:col-start-2' : ''}>
                    <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8">
                      <h3 className="text-3xl font-bold text-white mb-2">{event.year}</h3>
                      <h4 className="text-xl font-semibold text-red-400 mb-3">{event.title}</h4>
                      <p className="text-gray-300 leading-relaxed">{event.description}</p>
                    </div>
                  </div>

                  {/* Timeline Dot */}
                  <div className="hidden md:flex justify-center">
                    <div className="relative">
                      <div
                        className="w-24 h-24 rounded-full bg-cover bg-center border-4 border-red-600"
                        style={{
                          backgroundImage: `url('${event.image}')`,
                        }}
                      />
                      <div className="absolute -top-2 -right-2 w-4 h-4 bg-red-600 rounded-full border-2 border-gray-900" />
                    </div>
                  </div>

                  {/* Mobile Image */}
                  <div className="md:hidden">
                    <div
                      className="w-32 h-32 rounded-full bg-cover bg-center border-4 border-red-600 mx-auto"
                      style={{
                        backgroundImage: `url('${event.image}')`,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
