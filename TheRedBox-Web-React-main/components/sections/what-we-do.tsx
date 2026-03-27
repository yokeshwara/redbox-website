export function WhatWeDoSection() {
  return (
    <section className="w-full py-20 md:py-32 bg-white rounded-t-3xl">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left - Content */}
          <div>
            <p className="text-red-600 text-sm font-semibold mb-4">WHAT WE DO</p>
            <h2 className="text-3xl md:text-5xl font-bold mb-8 text-gray-900">
              Honoring coastal traditions with modern culinary creativity
            </h2>
            
            <p className="text-gray-600 text-base md:text-lg mb-8 leading-relaxed">
              Every plate tells a story of dedication — to quality, to flavor, and to the ocean's bounty. From hand-selecting the finest local seafood to creating chef-driven menus, we're committed to delivering an unforgettable culinary journey.
            </p>

            {/* CTA */}
            <button className="bg-red-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-red-700 transition flex items-center gap-2">
              Contact Us Now
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>

          {/* Right - Cards Grid */}
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {/* Card 1 - Light Blue */}
            <div className="bg-blue-50 rounded-2xl p-4 md:p-6">
              <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">98%</p>
              <p className="text-gray-700 text-xs md:text-sm">Customer Satisfaction Rate with our premium service quality and taste excellence.</p>
            </div>

            {/* Card 2 - Image */}
            <div className="rounded-2xl overflow-hidden h-full min-h-52">
              <img 
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&h=300&fit=crop"
                alt="Seafood dish"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Card 3 - Image */}
            <div className="rounded-2xl overflow-hidden h-full min-h-52">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop"
                alt="Food preparation"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Card 4 - Black */}
            <div className="bg-black rounded-2xl p-4 md:p-6 text-white">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>
              <p className="text-2xl md:text-3xl font-bold mb-2">10k+</p>
              <p className="text-gray-300 text-xs md:text-sm">Loyal customers served with authentic Indo-Chinese cuisine and exceptional dining experiences.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
