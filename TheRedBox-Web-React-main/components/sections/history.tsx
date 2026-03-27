export function HistorySection() {
  return (
    <section className="relative w-full overflow-hidden bg-black py-20 text-white md:py-32">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "url(https://images.unsplash.com/photo-1579154204601-01d430d1d-something?w=2000&h=1000&fit=crop)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <p className="mb-4 text-sm font-semibold text-red-600">OUR HISTORY</p>
          <h2 className="mb-6 text-4xl font-bold md:text-5xl">Journey of Redbox</h2>
        </div>

        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-red-600 to-red-400 md:hidden" />
          <div className="absolute left-1/2 hidden h-full w-1 -translate-x-1/2 transform bg-gradient-to-b from-red-600 to-red-400 md:block" />

          <div className="relative space-y-12 md:space-y-24">
            <div className="relative md:flex md:items-center">
              <div className="mb-6 pl-16 md:mb-0 md:w-1/2 md:pl-0 md:pr-12 md:text-right">
                <div className="rounded-2xl bg-white p-6 text-gray-900 md:p-8">
                  <h3 className="mb-3 text-2xl font-bold md:text-3xl">2010</h3>
                  <p className="text-sm text-gray-700 md:text-base">
                    Redbox began with a simple idea: serve bold Indo-Chinese flavors fast, fresh, and consistently. The first outlet introduced a focused menu built around wok-tossed noodles, fried rice, and signature starters.
                  </p>
                </div>
              </div>
              <div className="absolute left-0 flex h-10 w-10 items-center justify-center rounded-full border-4 border-black bg-white md:left-1/2 md:h-12 md:w-12 md:-translate-x-1/2" style={{ top: "24px" }}>
                <div className="h-6 w-6 rounded-full bg-red-600 md:h-8 md:w-8" />
              </div>
              <div className="md:w-1/2 md:pl-12" />
            </div>

            <div className="relative md:flex md:items-center">
              <div className="md:w-1/2 md:pr-12" />
              <div className="absolute left-0 flex h-10 w-10 items-center justify-center rounded-full border-4 border-black bg-white md:left-1/2 md:h-12 md:w-12 md:-translate-x-1/2" style={{ top: "24px" }}>
                <div className="h-6 w-6 rounded-full bg-red-600 md:h-8 md:w-8" />
              </div>
              <div className="mb-6 pl-16 md:mb-0 md:w-1/2 md:pl-12">
                <div className="rounded-2xl bg-white p-6 text-gray-900 md:p-8">
                  <h3 className="mb-3 text-2xl font-bold md:text-3xl">2015</h3>
                  <p className="text-sm text-gray-700 md:text-base">
                    As customer demand grew, Redbox expanded to more neighborhoods and strengthened its quick-service format. The brand refined its packaging, kitchen operations, and dine-in experience while keeping the food familiar and dependable.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative md:flex md:items-center">
              <div className="mb-6 pl-16 md:mb-0 md:w-1/2 md:pl-0 md:pr-12 md:text-right">
                <div className="rounded-2xl bg-white p-6 text-gray-900 md:p-8">
                  <h3 className="mb-3 text-2xl font-bold md:text-3xl">2022</h3>
                  <p className="text-sm text-gray-700 md:text-base">
                    Redbox accelerated its delivery-first journey with stronger digital ordering and platform partnerships, making it easier for customers to enjoy their favorite meals at home, at work, and on the go.
                  </p>
                </div>
              </div>
              <div className="absolute left-0 flex h-10 w-10 items-center justify-center rounded-full border-4 border-black bg-white md:left-1/2 md:h-12 md:w-12 md:-translate-x-1/2" style={{ top: "24px" }}>
                <div className="h-6 w-6 rounded-full bg-red-600 md:h-8 md:w-8" />
              </div>
              <div className="md:w-1/2 md:pl-12" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
