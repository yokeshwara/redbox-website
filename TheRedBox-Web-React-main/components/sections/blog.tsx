export function BlogSection() {
  const blogPosts = [
    {
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/menu3-WEITLztu3fltignFMLgBxkXn2RCiTF.jpeg',
      title: '5 Secrets to Cooking the Perfect Chilli Chicken',
    },
    {
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/menu6-m7TJ7NFdAfqRnpiBuohsTOllcXAjl5.jpeg',
      title: 'From Wok to Plate How We Prepare Our Hakka Noodles',
    },
    {
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/menu5-MiUA3mPSlV67gudbCyjeTFUPGR01Yr.jpeg',
      title: 'Hosting Events at Our Place - A Guide to Private Dining',
    },
  ];

  return (
    <section className="w-full py-20 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Title */}
        <div className="text-center mb-16">
          <p className="text-red-600 text-sm font-semibold mb-4">OUR BLOG</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            Your monthly dose of flavor, freshness & foodie fun
          </h2>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post, idx) => (
            <div key={idx} className="group cursor-pointer">
              {/* Image */}
              <div className="rounded-2xl overflow-hidden h-64 mb-6 group-hover:shadow-lg transition">
                <img 
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-red-600 transition">
                {post.title}
              </h3>

              {/* Read More */}
              <button className="text-red-600 font-semibold flex items-center gap-2 hover:text-red-700 transition">
                Read More
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
