'use client';

import Link from 'next/link';
import { Facebook, Instagram, MessageCircle } from 'lucide-react';
import type { CmsBanner } from '@/lib/cms-api';

interface HeroSectionProps {
  banner?: CmsBanner;
}

export function HeroSection({ banner }: HeroSectionProps) {
  const title = banner?.title || 'Always Fresh and Delicious';
  const subtitle = banner?.subtitle?.trim();
  const primaryButtonText = banner?.button_text?.trim() || 'View Our Menu';
  const primaryButtonLink = banner?.button_link?.trim() || '/menu';

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-12 bg-black">

      {/* Social Icons - Above Banner */}
      <div className="absolute top-24 left-1/2 transform -translate-x-1/2 z-20 flex gap-4">
        <a
          href="https://www.instagram.com/theredbox"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white hover:bg-red-700 transition"
          title="Instagram"
        >
          <Instagram size={20} />
        </a>
        <a
          href="https://www.facebook.com/theredbox"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white hover:bg-red-700 transition"
          title="Facebook"
        >
          <Facebook size={20} />
        </a>
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white hover:bg-red-700 transition"
          title="WhatsApp"
        >
          <MessageCircle size={20} />
        </a>
      </div>

      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover opacity-40"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Video%202026-02-21%20at%209.53.33%20PM-sF4N5EpnnXuPYG5GoqXt351q5n6owm.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-6 pt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center">

          {/* Left - Text Content */}
          <div className="text-white">

            {/* Label */}
            <div className="flex items-center gap-3 mb-6">
  <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>

  <span className="bg-gradient-to-r from-red-600 to-orange-500 text-white px-4 py-1.5 rounded-full text-xs md:text-sm font-bold tracking-widest uppercase shadow-md">
    Welcome to the Red Box
  </span>
</div>

            {/* Headline */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 leading-tight">
              {title}
            </h1>

            {subtitle && (
              <p className="max-w-xl text-base md:text-lg text-gray-200 mb-8">
                {subtitle}
              </p>
            )}

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link href={primaryButtonLink}>
                <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition flex items-center justify-center gap-2 w-full sm:w-auto">
                  {primaryButtonText}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </Link>
              <Link href="/our-story">
                <button className="bg-red-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-red-700 transition flex items-center justify-center gap-2 w-full sm:w-auto">
                  Explore Our Story
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </Link>
            </div>
          </div>

          {/* Right - Delivery Box */}
          <div className="flex justify-center md:justify-end">
            <div className="bg-gray-800/90 backdrop-blur border border-gray-700 text-white rounded-xl p-6 w-full max-w-sm">
              <h3 className="font-bold mb-4 text-lg">Order On</h3>

              <div className="space-y-4">
                <a
                  href="https://www.swiggy.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex justify-between items-center p-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition"
                >
                  <span className="text-gray-300">Order Via</span>
                  <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/swiggy-D0lgP35664EslPiiP7ZSiMRpgY7X9i.webp" alt="Swiggy" className="h-6 w-auto" />
                </a>

                <a
                  href="https://www.zomato.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex justify-between items-center p-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition"
                >
                  <span className="text-gray-300">Order Via</span>
                  <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/zomato-rUTYbdY0H98fUjbhUiM4m3vFsLICeZ.webp" alt="Zomato" className="h-6 w-auto" />
                </a>

                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex justify-between items-center p-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition"
                >
                  <span className="text-gray-300">Order Via</span>
                  <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/whatsapp-icon-ED4KcBbAwmJ60kLbOt5pDCVn4Ouzly.png" alt="WhatsApp" className="h-6 w-auto" />
                </a>

                {/* <div className="flex justify-between border-t border-gray-600 pt-3 mt-3">
                  <span className="text-gray-300">Delivery Time</span>
                  <span className="font-semibold">30 - 45 Minutes</span>
                </div> */}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
