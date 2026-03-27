'use client';

import { useRef, useEffect, useState } from 'react';
import { Header } from '@/components/header';
import { BreadcrumbHeader } from '@/components/breadcrumb-header';
import { Footer } from '@/components/footer';
import { branches as defaultBranches, Branch } from '@/lib/branches-data';
import { fetchBranches } from '@/lib/branches-api';
import { BranchCard } from '@/components/branch-card';
import { BranchLocationsMap } from '@/components/branch-locations-map';
import { MapPin, Phone, Mail, Clock, Star, Utensils, Award, Users, ChevronDown } from 'lucide-react';

export default function BranchesPage() {
  const sectionRef = useRef(null);
  const [branches, setBranches] = useState<Branch[]>(defaultBranches);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedBranchId, setSelectedBranchId] = useState<string>(defaultBranches[0]?.id || '');
  
  const selectedBranch = branches.find(b => b.id === selectedBranchId) || branches[0] || defaultBranches[0];

  // Initialize with default branches and fetch from API
  useEffect(() => {
    // Initialize with default branches immediately
    setBranches(defaultBranches);
    setSelectedBranchId(defaultBranches[0]?.id || '');
    
    const loadBranches = async () => {
      try {
        console.log('[v0] Starting to fetch branches from API...');
        const apiBranches = await fetchBranches();
        console.log('[v0] API branches received:', apiBranches.length, 'branches');
        
        // Use API branches if available, otherwise keep default data
        if (apiBranches.length > 0) {
          console.log('[v0] Using API branches:', apiBranches.length, 'branches');
          setBranches(apiBranches);
          setSelectedBranchId(apiBranches[0].id);
        } else {
          console.log('[v0] Using default branches');
        }
        setError(null);
        console.log('[v0] Branches state updated successfully');
      } catch (err) {
        console.error('[v0] Error loading branches:', err);
        console.log('[v0] Keeping default branches');
        setError('Using cached data');
      } finally {
        setLoading(false);
        console.log('[v0] Loading state set to false');
      }
    };

    loadBranches();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('[data-branch-card]').forEach((el, idx) => {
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

  return (
    <main className="w-full bg-white">
      <Header />
      <BreadcrumbHeader title="Our Branches" subtitle="Find Your Nearest Red Box Location" />
      
      {/* Banner Section */}
      <div className="relative h-96 md:h-[500px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&h=500&fit=crop"
          alt="Our Branches Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Our Premium Locations</h1>
            <p className="text-lg md:text-xl text-gray-200">Experience authentic Indo-Chinese cuisine across India</p>
          </div>
        </div>
      </div>

      <div className="pt-24 pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          {/* Header */}
          <div className="text-center mb-16 opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards' }}>
            <p className="text-red-600 text-sm font-semibold mb-4 uppercase tracking-wider">OUR LOCATIONS</p>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900">
              Find Your Nearest<br className="hidden md:block" /> Red Box
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Visit us at any of our premium locations across India for an unforgettable dining experience
            </p>
          </div>

          {/* Statistics Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-12 md:mb-20 opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards', animationDelay: '0.05s' }}>
            <div className="bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-600 rounded-2xl md:rounded-3xl p-4 md:p-8 text-center hover:shadow-lg transition">
              <div className="flex justify-center mb-2 md:mb-4">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-red-600 rounded-full flex items-center justify-center">
                  <Utensils size={20} className="md:w-7 md:h-7 text-white" />
                </div>
              </div>
              <p className="text-2xl md:text-4xl font-bold text-gray-900 mb-1 md:mb-2">12+</p>
              <p className="text-xs md:text-base text-gray-700 font-semibold">Premium Locations</p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 border-2 border-orange-600 rounded-2xl md:rounded-3xl p-4 md:p-8 text-center hover:shadow-lg transition">
              <div className="flex justify-center mb-2 md:mb-4">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-orange-600 rounded-full flex items-center justify-center">
                  <Users size={20} className="md:w-7 md:h-7 text-white" />
                </div>
              </div>
              <p className="text-2xl md:text-4xl font-bold text-gray-900 mb-1 md:mb-2">50K+</p>
              <p className="text-xs md:text-base text-gray-700 font-semibold">Happy Customers</p>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-amber-100 border-2 border-amber-600 rounded-2xl md:rounded-3xl p-4 md:p-8 text-center hover:shadow-lg transition">
              <div className="flex justify-center mb-2 md:mb-4">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-amber-600 rounded-full flex items-center justify-center">
                  <Award size={20} className="md:w-7 md:h-7 text-white" />
                </div>
              </div>
              <p className="text-2xl md:text-4xl font-bold text-gray-900 mb-1 md:mb-2">15+</p>
              <p className="text-xs md:text-base text-gray-700 font-semibold">Awards Won</p>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-pink-100 border-2 border-pink-600 rounded-2xl md:rounded-3xl p-4 md:p-8 text-center hover:shadow-lg transition">
              <div className="flex justify-center mb-2 md:mb-4">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-pink-600 rounded-full flex items-center justify-center">
                  <Star size={20} className="md:w-7 md:h-7 text-white" />
                </div>
              </div>
              <p className="text-2xl md:text-4xl font-bold text-gray-900 mb-1 md:mb-2">4.8/5</p>
              <p className="text-xs md:text-base text-gray-700 font-semibold">Average Rating</p>
            </div>
          </div>

          {/* Location Dropdown Selector */}
          <div className="mb-8 flex justify-center opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards', animationDelay: '0.05s' }}>
            <div className="relative w-full md:w-96">
              <select
                value={selectedBranchId}
                onChange={(e) => setSelectedBranchId(e.target.value)}
                className="w-full px-4 py-3 pr-10 bg-white border-2 border-red-600 rounded-full appearance-none cursor-pointer font-semibold text-gray-900 hover:border-red-700 focus:outline-none focus:border-red-700"
              >
                {branches.map((branch) => (
                  <option key={branch.id} value={branch.id}>
                    {branch.name} - {branch.city}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-red-600" size={20} />
            </div>
          </div>

          {/* Map Section with Rich UI */}
          <div className="mb-12 md:mb-20 opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards', animationDelay: '0.1s' }}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {/* Left Info Section */}
              <div className="space-y-4 md:space-y-6">
                <div>
                  <p className="text-red-600 text-sm font-semibold mb-2 uppercase">SELECTED LOCATION</p>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{selectedBranch.name}</h3>
                </div>

                {/* Contact Info */}
                <div className="space-y-3 md:space-y-4">
                  <div className="flex gap-2 md:gap-3">
                    <div className="w-9 h-9 md:w-10 md:h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin size={16} className="md:w-5 md:h-5 text-red-600" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-gray-600 font-semibold uppercase mb-1">Address</p>
                      <p className="text-sm md:text-base text-gray-900 font-medium truncate">{selectedBranch.address}</p>
                      <p className="text-xs md:text-sm text-gray-600">{selectedBranch.city}</p>
                    </div>
                  </div>

                  <div className="flex gap-2 md:gap-3">
                    <div className="w-9 h-9 md:w-10 md:h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone size={16} className="md:w-5 md:h-5 text-red-600" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-gray-600 font-semibold uppercase mb-1">Phone</p>
                      <a href={`tel:${selectedBranch.phone}`} className="text-sm md:text-base text-gray-900 font-medium hover:text-red-600 transition break-all">
                        {selectedBranch.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-2 md:gap-3">
                    <div className="w-9 h-9 md:w-10 md:h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail size={16} className="md:w-5 md:h-5 text-red-600" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-gray-600 font-semibold uppercase mb-1">Email</p>
                      <a href={`mailto:${selectedBranch.email}`} className="text-xs md:text-sm text-gray-900 font-medium hover:text-red-600 transition break-all">
                        {selectedBranch.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-2 md:gap-3">
                    <div className="w-9 h-9 md:w-10 md:h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock size={16} className="md:w-5 md:h-5 text-red-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 font-semibold uppercase mb-1">Hours</p>
                      <p className="text-sm md:text-base text-gray-900 font-medium">{selectedBranch.hours}</p>
                    </div>
                  </div>
                </div>

                {/* Delivery Partners Section */}
                <div className="mt-6 pt-6 border-t border-gray-300">
                  <p className="text-sm font-semibold text-gray-600 uppercase mb-4">Food Delivery Partners</p>
                  <div className="space-y-2">
                    {selectedBranch.deliveryApps.includes('Swiggy') && (
                      <a
                        href={selectedBranch.deliveryLinks.swiggy}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-3 bg-orange-50 border border-orange-300 rounded-lg hover:bg-orange-100 transition group"
                      >
                        <span className="text-sm font-semibold text-gray-900">Swiggy</span>
                        <img 
                          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/swiggy-D0lgP35664EslPiiP7ZSiMRpgY7X9i.webp"
                          alt="Swiggy"
                          className="h-6 w-auto group-hover:scale-110 transition"
                        />
                      </a>
                    )}
                    {selectedBranch.deliveryApps.includes('Zomato') && (
                      <a
                        href={selectedBranch.deliveryLinks.zomato}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-3 bg-red-50 border border-red-300 rounded-lg hover:bg-red-100 transition group"
                      >
                        <span className="text-sm font-semibold text-gray-900">Zomato</span>
                        <img 
                          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/zomato-rUTYbdY0H98fUjbhUiM4m3vFsLICeZ.webp"
                          alt="Zomato"
                          className="h-6 w-auto group-hover:scale-110 transition"
                        />
                      </a>
                    )}
                    {selectedBranch.deliveryApps.includes('WhatsApp') && (
                      <a
                        href={selectedBranch.deliveryLinks.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-3 bg-green-50 border border-green-300 rounded-lg hover:bg-green-100 transition group"
                      >
                        <span className="text-sm font-semibold text-gray-900">WhatsApp</span>
                        <img 
                          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/whatsapp-icon-ED4KcBbAwmJ60kLbOt5pDCVn4Ouzly.png"
                          alt="WhatsApp"
                          className="h-6 w-auto group-hover:scale-110 transition"
                        />
                      </a>
                    )}
                  </div>
                </div>

                {/* Button */}
                <a
                  href={selectedBranch.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block mt-4 bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition text-center"
                >
                  Get Directions
                </a>
              </div>

              {/* Map */}
              <div className="relative overflow-hidden rounded-xl shadow-lg md:col-span-2 md:rounded-2xl md:shadow-2xl">
                <BranchLocationsMap
                  branches={branches}
                  selectedBranchId={selectedBranch.id}
                  onSelectBranch={setSelectedBranchId}
                  heightClassName="h-[320px] md:h-[520px]"
                />
              </div>
            </div>
          </div>

          {/* Branches Grid */}
          <div ref={sectionRef} className="mb-12 md:mb-20">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-6 md:mb-10">All Our Locations</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {branches.map((branch) => (
                <div
                  key={branch.id}
                  data-branch-card
                  className="opacity-100"
                >
                  <BranchCard branch={branch} />
                </div>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 md:mt-20 bg-gradient-to-br from-red-900 to-red-800 rounded-2xl md:rounded-3xl p-6 md:p-16 text-center text-white opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards', animationDelay: '0.2s' }}>
            <MapPin size={36} className="md:w-12 md:h-12 mx-auto mb-4 md:mb-6" />
            <h2 className="text-2xl md:text-4xl font-bold mb-3 md:mb-4">Can't Find Your Location?</h2>
            <p className="text-sm md:text-lg text-red-100 mb-6 md:mb-8 max-w-2xl mx-auto">
              We're expanding rapidly! Let us know which city you'd like us to open in next.
            </p>
            <button className="bg-white text-red-600 px-6 md:px-8 py-2 md:py-3 rounded-full font-bold hover:bg-gray-100 transition text-sm md:text-lg inline-block">
              Suggest a Location
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
