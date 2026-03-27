'use client';

import { useRef, useEffect, useState } from 'react';
import { Header } from '@/components/header';
import { BreadcrumbHeader } from '@/components/breadcrumb-header';
import { Footer } from '@/components/footer';
import { ContactForm } from '@/components/contact-form';
import { OrderOnlineSection } from '@/components/order-online-section';
import { branches as defaultBranches, Branch } from '@/lib/branches-data';
import { fetchBranches } from '@/lib/branches-api';
// import { BranchLocationsMap } from '@/components/branch-locations-map';
import { BranchLocationsGoogleMap } from '@/components/branch-locations-google-map';
import { Phone, Mail, Clock, MapPin, MessageSquare, Send, Zap, Heart, Headphones } from 'lucide-react';

export default function ContactPage() {
  const sectionRef = useRef(null);
  const [branches, setBranches] = useState<Branch[]>(defaultBranches);
  const [selectedBranchId, setSelectedBranchId] = useState<string>(defaultBranches[0]?.id || '');
  const [mapFocusedBranchId, setMapFocusedBranchId] = useState<string | undefined>(undefined);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('[data-contact-item]').forEach((el, idx) => {
            setTimeout(() => {
              el.classList.add('animate-fade-in-up');
            }, idx * 100);
          });
        }
      });
    }, { threshold: 0.1 });

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const loadBranches = async () => {
      const apiBranches = await fetchBranches();
      if (apiBranches.length > 0) {
        setBranches(apiBranches);
        setSelectedBranchId(apiBranches[0].id);
        setMapFocusedBranchId(undefined);
      }
    };

    loadBranches();
  }, []);

  const mainBranch = branches.find((branch) => branch.id === selectedBranchId) || branches[0];

  return (
    <main className="w-full bg-white">
      <Header />
      <BreadcrumbHeader title="Contact Us" subtitle="Get In Touch With The Red Box" />
      <div className="pt-24 pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          {/* Hero Image Section */}
          <div className="mb-16 opacity-0 rounded-3xl overflow-hidden shadow-elegant-xl h-96 md:h-[450px]" style={{ animation: 'slideInUp 0.8s ease-out forwards' }}>
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=450&fit=crop"
              alt="Contact Us"
              className="w-full h-full object-cover hover:scale-105 transition duration-500"
            />
          </div>

          {/* Header */}
          <div className="text-center mb-16 opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards', animationDelay: '0.05s' }}>
            <p className="text-red-600 text-sm font-semibold mb-4 uppercase tracking-wider">GET IN TOUCH</p>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900">
              We'd Love to<br className="hidden md:block" /> Hear From You
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Have questions or feedback? Reach out to us anytime. Our team is here to help.
            </p>
          </div>

          {/* Support Type Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-20 opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards', animationDelay: '0.05s' }}>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-600 rounded-3xl p-8 text-center hover:shadow-lg transition">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                  <Headphones size={28} className="text-white" />
                </div>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Customer Support</h3>
              <p className="text-sm text-gray-700">Dedicated team available 24/7 to help you</p>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-600 rounded-3xl p-8 text-center hover:shadow-lg transition">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center">
                  <Zap size={28} className="text-white" />
                </div>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Fast Response</h3>
              <p className="text-sm text-gray-700">We reply to all inquiries within 24 hours</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-600 rounded-3xl p-8 text-center hover:shadow-lg transition">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center">
                  <Heart size={28} className="text-white" />
                </div>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">We Care</h3>
              <p className="text-sm text-gray-700">Your satisfaction is our top priority</p>
            </div>
          </div>



          {/* Contact Info & Form Grid */}
          <div className="grid md:grid-cols-2 gap-12 mb-20 opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards', animationDelay: '0.15s' }}>
            {/* Left - Contact Information */}
            <div className="space-y-8">
              <div>
                <p className="text-red-600 text-sm font-semibold mb-2 uppercase">MAIN LOCATION</p>
                <h3 className="text-2xl font-bold text-gray-900">{mainBranch.name}</h3>
              </div>

              {/* Contact Info Cards */}
              <div ref={sectionRef} className="space-y-4">
                <div data-contact-item className="flex gap-4 opacity-0">
                  <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <MapPin size={24} className="text-red-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-semibold uppercase mb-1">Address</p>
                    <p className="text-gray-900 font-semibold">{mainBranch.address}</p>
                    <p className="text-sm text-gray-600">{mainBranch.city}</p>
                  </div>
                </div>

                <div data-contact-item className="flex gap-4 opacity-0">
                  <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Phone size={24} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-semibold uppercase mb-1">Phone</p>
                    <a href={`tel:${mainBranch.phone}`} className="text-gray-900 font-semibold hover:text-red-600 transition">
                      {mainBranch.phone}
                    </a>
                    <p className="text-xs text-gray-600">Call anytime, 7 days a week</p>
                  </div>
                </div>

                <div data-contact-item className="flex gap-4 opacity-0">
                  <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Mail size={24} className="text-purple-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-semibold uppercase mb-1">Email</p>
                    <a href={`mailto:${mainBranch.email}`} className="text-gray-900 font-semibold hover:text-red-600 transition">
                      {mainBranch.email}
                    </a>
                    <p className="text-xs text-gray-600">We respond within 24 hours</p>
                  </div>
                </div>

                <div data-contact-item className="flex gap-4 opacity-0">
                  <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Clock size={24} className="text-amber-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-semibold uppercase mb-1">Hours</p>
                    <p className="text-gray-900 font-semibold">{mainBranch.hours}</p>
                    <p className="text-xs text-gray-600">Open 7 days a week</p>
                  </div>
                </div>
              </div>

              {/* Support Card */}
              <div className="bg-gradient-to-br from-red-900 to-red-800 rounded-2xl p-6 border border-red-700 space-y-4">
                <div className="flex gap-3 items-start">
                  <MessageSquare size={20} className="text-red-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-white mb-2">Quick Support</p>
                    <p className="text-sm text-red-100">
                      For urgent matters, call us directly. For other inquiries, use our contact form and we'll get back to you promptly.
                    </p>
                  </div>
                </div>
              </div>

              {/* Order Online Card */}
              <OrderOnlineSection />
            </div>

            {/* Right - Contact Form */}
            <div className="opacity-0 bg-gradient-to-br from-white to-red-50 rounded-3xl p-8 border-2 border-red-200 shadow-elegant-lg" style={{ animation: 'slideInUp 0.8s ease-out forwards', animationDelay: '0.15s' }}>
              <ContactForm />
            </div>
          </div>

          {/* Map Section */}
          <div className="mb-20 opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards', animationDelay: '0.2s' }}>
            <div className="mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Find Us On The Map</h2>
              <p className="text-gray-600">Located in the heart of the city with easy access from all directions</p>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-elegant-xl border-2 border-red-200 hover:shadow-elegant-xl transition">
              {/* <BranchLocationsMap
                branches={branches}
                selectedBranchId={mapFocusedBranchId}
                onSelectBranch={(branchId) => {
                  setSelectedBranchId(branchId);
                  setMapFocusedBranchId(branchId);
                }}
                heightClassName="h-[500px]"
              /> */}

              <BranchLocationsGoogleMap
                branches={branches}
                selectedBranchId={mapFocusedBranchId}
                onSelectBranch={(branchId) => {
                  setSelectedBranchId(branchId);
                  setMapFocusedBranchId(branchId);
                }}
                heightClassName="h-[500px]"
                initialView="india"
              />

            </div>
          </div>

          {/* All Branches */}
          <div className="opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards', animationDelay: '0.3s' }}>
            <div className="mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Visit Our Other Branches</h2>
              <p className="text-gray-600">Explore our other premium locations across India</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {branches.slice(1).map((branch) => (
                <a
                  key={branch.id}
                  href="#"
                  onClick={(event) => {
                    event.preventDefault();
                    setSelectedBranchId(branch.id);
                    setMapFocusedBranchId(branch.id);
                  }}
                  className="group bg-red-600 border-2 border-red-500 rounded-2xl p-6 hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-sm text-gray-900 font-bold uppercase tracking-wider mb-1">{branch.city}</p>
                      <p className="font-bold text-gray-900 text-lg">{branch.name}</p>
                    </div>
                    <Send size={20} className="text-red-600 group-hover:translate-x-1 transition-transform" />
                  </div>
                  <p className="text-sm text-gray-900 mb-4">{branch.address}</p>
                  <div className="pt-4 border-t border-red-500">
                    <p className="text-xs text-gray-900 font-semibold group-hover:underline">View on Maps →</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-20 bg-gradient-to-br from-red-900 to-red-800 rounded-3xl p-8 md:p-16 text-center text-white opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards', animationDelay: '0.4s' }}>
            <MapPin size={48} className="mx-auto mb-6 text-red-300" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Didn't Find What You're Looking For?</h2>
            <p className="text-red-100 text-lg mb-8 max-w-2xl mx-auto">
              Have a special request or need help with something specific? Our team is ready to assist you with any inquiry.
            </p>
            <button className="bg-white text-red-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition text-lg inline-block">
              Contact Us Directly
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
