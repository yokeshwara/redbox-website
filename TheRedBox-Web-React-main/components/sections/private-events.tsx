export function PrivateEventsSection() {
  return (
    <section className="w-full py-20 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <div>
            <p className="text-red-600 text-sm font-semibold mb-4">PRIVATE EVENTS AT THE RED BOX</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-gray-900">
              Celebrate with Indo-Chinese Flavour
            </h2>
            
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Host your next party, corporate event, or family gathering at The Red Box. Enjoy a vibrant atmosphere, customizable menus, and attentive service for every occasion.
            </p>

            {/* Event Types */}
            <div className="space-y-4 mb-8">
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center text-white flex-shrink-0">
                  <span className="text-lg">−</span>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Corporate Events & Team Parties</h3>
                  <p className="text-gray-600">Impress your colleagues with a fun, flavorful Red Box experience. Custom menus and group packages available.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center text-white flex-shrink-0">
                  <span className="text-lg">+</span>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Birthday Parties & Family Celebrations</h3>
                  <p className="text-gray-600">Make your special day unforgettable with customized menus and a festive atmosphere.</p>
                </div>
              </div>

            </div>

            {/* CTA Button */}
            <button className="bg-red-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-red-700 transition flex items-center gap-2">
              Book An Event
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>

          {/* Right - Image with Overlay Stats */}
          <div className="relative rounded-2xl overflow-hidden h-96">
            <img 
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/menu5-MiUA3mPSlV67gudbCyjeTFUPGR01Yr.jpeg?w=400&h=500&fit=crop"
              alt="Private event with Chicken Biryani"
              className="w-full h-full object-cover"
            />
            
            {/* Overlay with stats */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-8">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-3xl font-bold text-white">98%</p>
                  <p className="text-gray-300 text-sm">Satisfaction Rate</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">358+</p>
                  <p className="text-gray-300 text-sm">The Events Is Held</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
