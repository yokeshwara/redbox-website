'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Instagram, Facebook, Phone, Mail } from 'lucide-react';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Top Contact Bar */}
      <div className="bg-gray-900 text-white px-4 md:px-6 py-2.5 text-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          {/* Contact Info */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <Phone size={16} className="text-red-600" />
              <a href="tel:+918939444411" className="hover:text-red-400 transition">
                Phone: +91 89394 44411
              </a>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <Mail size={16} className="text-red-600" />
              <a href="mailto:contact@theredbox.in" className="hover:text-red-400 transition">
                Email: contact@theredbox.in
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">

<a
 href="https://instagram.com/redbox"
 target="_blank"
 className="bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-2 rounded-full flex items-center justify-center text-white hover:scale-110 transition"
>
 <Instagram size={16}/>
</a>

<a
 href="https://facebook.com/redbox"
 target="_blank"
 className="bg-blue-600 hover:bg-blue-700 p-2 rounded-full flex items-center justify-center text-white hover:scale-110 transition"
>
 <Facebook size={16}/>
</a>

<a
 href="https://wa.me/919876543210"
 target="_blank"
 className="bg-green-500 hover:bg-green-600 p-2 rounded-full flex items-center justify-center text-white hover:scale-110 transition"
>
 <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
 <path d="M20.52 3.48A11.94 11.94 0 0012.05 0C5.49 0 .15 5.34.15 11.9c0 2.1.55 4.16 1.59 5.98L0 24l6.3-1.65a11.9 11.9 0 005.75 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.44-8.43z"/>
 </svg>
</a>

</div>
        </div>
      </div>

      {/* Main Header - Fixed at Top */}
      <header className="sticky top-0 left-0 right-0 z-50 px-4 md:px-6 py-2 md:py-3 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 md:py-5 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/red-box-logo-cz7etR7lC130MrzfRW4DJabu3TDU1e.jpeg"
              alt="THE RED BOX"
              className="h-12 md:h-14 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center justify-center flex-1 space-x-8 text-[15px]">
            {[
              { name: 'Home', href: '/' },
              { name: 'About Us', href: '/about' },
              { name: 'The Box', href: '/the-box' },
              { name: 'Branches', href: '/branches' },
              { name: 'Events', href: '/events-catering' },
              { name: 'Careers', href: '/careers' },
              { name: 'Contact', href: '/contact' }
            ].map((item) => (
              <Link key={item.name} href={item.href} className="relative text-gray-900 font-semibold hover:text-red-600 transition group">
              {item.name}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-red-600 transition-all group-hover:w-full"></span>
            </Link>
            ))}
          </nav>

          <Link
            href="/franchise"
            className="hidden lg:inline-flex items-center gap-3 rounded-full bg-red-600 px-8 py-4 text-sm font-bold text-white transition hover:bg-red-700"
          >
            <span>Become A Franchise</span>
            <span aria-hidden="true">→</span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden mt-2 bg-white rounded-2xl shadow-lg mx-4 px-6 py-4 flex flex-col gap-3">
            {[
              { name: 'Home', href: '/' },
              { name: 'The Box', href: '/the-box' },
              { name: 'Branches', href: '/branches' },
              { name: 'Events & Catering', href: '/events-catering' },
              { name: 'Careers', href: '/careers' },
              { name: 'About', href: '/about' },
              { name: 'Contact', href: '/contact' },
              { name: 'Become A Franchise', href: '/franchise' }
            ].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-900 font-medium hover:text-red-600 transition py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
