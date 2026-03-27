'use client';

import { Header } from '@/components/header';
import { BreadcrumbHeader } from '@/components/breadcrumb-header';
import { Footer } from '@/components/footer';
import Link from 'next/link';
import { useEffect, useRef } from 'react';

export default function OurStoryPage() {
  const setupAnimationObserver = (ref) => {
    if (!ref.current) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('[data-animate]').forEach((el, idx) => {
            setTimeout(() => {
              el.classList.add('animate-fade-in-up');
            }, idx * 100);
          });
        }
      });
    }, { threshold: 0.1 });

    observer.observe(ref.current);
    return () => observer.disconnect();
  };

  const storyRef = useRef(null);
  const journeyRef = useRef(null);

  useEffect(() => {
    [storyRef, journeyRef].forEach((ref) => {
      setupAnimationObserver(ref);
    });
  }, []);

  return (
    <main className="w-full bg-white">
      <Header />
      <BreadcrumbHeader title="Journey of Redbox" subtitle="From Vision to Reality" />

      <section
        className="bg-gradient-to-b from-red-900 via-red-800 to-white px-3 pb-12 pt-16 md:px-4 md:pb-20 md:pt-24 lg:px-6 lg:pb-32 lg:pt-32"
        ref={storyRef}
      >
        <div className="mx-auto max-w-6xl text-center">
          <p data-animate className="mb-2 text-xs font-semibold uppercase tracking-wider text-red-200 opacity-0 md:mb-4 md:text-sm">
            OUR JOURNEY
          </p>
          <h1 data-animate className="mb-4 text-2xl font-bold text-balance text-white opacity-0 sm:text-3xl md:mb-6 md:text-5xl lg:text-6xl">
            The Journey of Redbox
          </h1>
          <p data-animate className="mx-auto max-w-2xl text-sm leading-relaxed text-red-100 opacity-0 md:text-base lg:text-lg">
            From a focused quick-service concept to a brand customers recognize for flavor, speed, and consistency, the Redbox journey is built one outlet and one loyal order at a time.
          </p>
          <div data-animate className="mt-6 opacity-0 md:mt-8">
            <div className="inline-block h-1 w-12 rounded-full bg-gradient-to-r from-red-300 to-red-500 md:w-16" />
          </div>
        </div>
      </section>

      <section className="relative w-full overflow-hidden bg-black py-20 text-white md:py-32" ref={journeyRef}>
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
                  <div data-animate className="rounded-2xl bg-white p-6 text-gray-900 opacity-0 md:p-8">
                    <h3 className="mb-3 text-2xl font-bold md:text-3xl">2010</h3>
                    <p className="text-sm text-gray-700 md:text-base">
                      Redbox began with a simple idea: serve bold Indo-Chinese flavors fast, fresh, and consistently. The first outlet introduced a focused menu built around wok-tossed noodles, fried rice, and signature starters.
                    </p>
                  </div>
                </div>
                <div className="absolute left-0 flex h-10 w-10 items-center justify-center rounded-full border-4 border-black bg-white md:left-1/2 md:h-12 md:w-12 md:-translate-x-1/2" style={{ top: '24px' }}>
                  <div className="h-6 w-6 rounded-full bg-red-600 md:h-8 md:w-8" />
                </div>
                <div className="md:w-1/2 md:pl-12" />
              </div>

              <div className="relative md:flex md:items-center">
                <div className="md:w-1/2 md:pr-12" />
                <div className="absolute left-0 flex h-10 w-10 items-center justify-center rounded-full border-4 border-black bg-white md:left-1/2 md:h-12 md:w-12 md:-translate-x-1/2" style={{ top: '24px' }}>
                  <div className="h-6 w-6 rounded-full bg-red-600 md:h-8 md:w-8" />
                </div>
                <div className="mb-6 pl-16 md:mb-0 md:w-1/2 md:pl-12">
                  <div data-animate className="rounded-2xl bg-white p-6 text-gray-900 opacity-0 md:p-8">
                    <h3 className="mb-3 text-2xl font-bold md:text-3xl">2015</h3>
                    <p className="text-sm text-gray-700 md:text-base">
                      As customer demand grew, Redbox expanded to more neighborhoods and strengthened its quick-service format. The brand refined its packaging, kitchen operations, and dine-in experience while keeping the food familiar and dependable.
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative md:flex md:items-center">
                <div className="mb-6 pl-16 md:mb-0 md:w-1/2 md:pl-0 md:pr-12 md:text-right">
                  <div data-animate className="rounded-2xl bg-white p-6 text-gray-900 opacity-0 md:p-8">
                    <h3 className="mb-3 text-2xl font-bold md:text-3xl">2022</h3>
                    <p className="text-sm text-gray-700 md:text-base">
                      Redbox accelerated its delivery-first journey with stronger digital ordering and platform partnerships, making it easier for customers to enjoy their favorite meals at home, at work, and on the go.
                    </p>
                  </div>
                </div>
                <div className="absolute left-0 flex h-10 w-10 items-center justify-center rounded-full border-4 border-black bg-white md:left-1/2 md:h-12 md:w-12 md:-translate-x-1/2" style={{ top: '24px' }}>
                  <div className="h-6 w-6 rounded-full bg-red-600 md:h-8 md:w-8" />
                </div>
                <div className="md:w-1/2 md:pl-12" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-3 py-12 md:px-4 md:py-20 lg:px-6 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-8 lg:gap-12">
            <div data-animate className="order-2 opacity-0 md:order-1">
              <h2 className="mb-4 text-2xl font-bold text-gray-900 md:mb-6 md:text-3xl lg:text-4xl">The Beginning</h2>
              <div className="space-y-3 text-sm leading-relaxed text-gray-700 md:space-y-4 md:text-base lg:text-lg">
                <p>
                  Redbox started with a clear promise: fast service should never come at the cost of flavor. From day one, the brand focused on freshly prepared Indo-Chinese dishes that customers could rely on for both quality and consistency.
                </p>
                <p>
                  What began as a compact quick-service concept soon built a loyal following through bold seasoning, recognizable packaging, and a menu designed for repeat cravings.
                </p>
                <p>
                  The iconic red box became more than packaging. It became a visible promise of freshness, speed, and satisfaction with every order.
                </p>
              </div>
            </div>
            <div data-animate className="order-1 overflow-hidden rounded-lg opacity-0 shadow-elegant-lg transition hover:shadow-elegant-xl md:order-2 md:rounded-xl lg:rounded-3xl">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/about2-c2pwoeiGj1XkauVhlFaD6jhzvXTn5C.png"
                alt="Redbox packaging"
                className="h-48 w-full object-cover transition duration-500 hover:scale-105 sm:h-64 md:h-72 lg:h-96"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-white to-red-50 px-3 py-12 md:px-4 md:py-20 lg:px-6 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-8 lg:gap-12">
            <div data-animate className="overflow-hidden rounded-lg opacity-0 shadow-elegant-lg transition hover:shadow-elegant-xl md:rounded-xl lg:rounded-3xl">
              <img
                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=600&fit=crop"
                alt="Redbox growth"
                className="h-48 w-full object-cover transition duration-500 hover:scale-105 sm:h-64 md:h-72 lg:h-96"
              />
            </div>
            <div data-animate className="order-1 opacity-0 md:order-2">
              <h2 className="mb-4 text-2xl font-bold text-gray-900 md:mb-6 md:text-3xl lg:text-4xl">From One to Many</h2>
              <div className="space-y-3 text-sm leading-relaxed text-gray-700 md:space-y-4 md:text-base lg:text-lg">
                <p>
                  As demand grew, Redbox expanded thoughtfully, carrying the same kitchen standards and brand identity into each new location.
                </p>
                <p>
                  Operations became sharper, service became faster, and the guest experience became more consistent, whether customers were dining in, taking away, or ordering for groups.
                </p>
                <p>
                  Each new outlet reflected the trust customers placed in the Redbox name and the discipline required to keep that trust intact.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-3 py-12 md:px-4 md:py-20 lg:px-6 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-8 lg:gap-12">
            <div data-animate className="order-2 opacity-0 md:order-1">
              <h2 className="mb-4 text-2xl font-bold text-gray-900 md:mb-6 md:text-3xl lg:text-4xl">The Digital Era</h2>
              <div className="space-y-3 text-sm leading-relaxed text-gray-700 md:space-y-4 md:text-base lg:text-lg">
                <p>
                  As customer behavior moved online, Redbox adapted by strengthening digital ordering and delivery access across the platforms people already used every day.
                </p>
                <p>
                  The goal stayed the same: make Redbox easy to enjoy without losing the freshness, speed, and presentation that customers expect in-store.
                </p>
                <p>
                  Today, Redbox continues to grow as a modern quick-service brand built on convenience, consistency, and familiar flavors that travel well across every channel.
                </p>
              </div>
            </div>
            <div data-animate className="order-1 overflow-hidden rounded-lg opacity-0 shadow-elegant-lg transition hover:shadow-elegant-xl md:order-2 md:rounded-xl lg:rounded-3xl">
              <img
                src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=600&h=600&fit=crop"
                alt="Digital platform"
                className="h-48 w-full object-cover transition duration-500 hover:scale-105 sm:h-64 md:h-72 lg:h-96"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-white to-red-50 px-3 py-12 md:px-4 md:py-20 lg:px-6 lg:py-32">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="mb-4 text-2xl font-bold text-gray-900 md:mb-6 md:text-3xl lg:text-4xl">Looking Ahead</h2>
          <p data-animate className="mx-auto mb-8 max-w-3xl text-sm leading-relaxed text-gray-700 opacity-0 md:text-base lg:text-lg">
            As Redbox grows, the commitment remains unchanged: honest flavors, disciplined operations, and a brand experience customers can trust whether they visit in person or order remotely.
          </p>
          <p data-animate className="text-lg font-bold text-red-600 opacity-0 md:text-xl">
            Every order adds to the Redbox story.
          </p>
        </div>
      </section>

      <section className="bg-gray-900 px-4 py-10 md:px-6 md:py-16">
        <div className="mx-auto max-w-6xl text-center text-white">
          <h2 className="mb-6 text-3xl font-bold md:text-4xl">Experience Redbox Today</h2>
          <p className="mx-auto mb-12 max-w-2xl text-lg text-gray-300">
            Be part of the journey. Discover the flavors that made Redbox a repeat favorite.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/menu" className="inline-block rounded-full bg-red-600 px-8 py-3 font-bold text-white transition hover:bg-red-700">
              Explore Menu
            </Link>
            <Link href="/" className="inline-block rounded-full border-2 border-white px-8 py-3 font-bold text-white transition hover:bg-white hover:text-gray-900">
              Back to Home
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
