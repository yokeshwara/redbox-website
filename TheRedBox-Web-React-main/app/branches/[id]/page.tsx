import { Header } from '@/components/header';
import { BreadcrumbHeader } from '@/components/breadcrumb-header';
import { Footer } from '@/components/footer';
import { branches as defaultBranches } from '@/lib/branches-data';
import { fetchBranches } from '@/lib/branches-api';
import { resolveAssetUrl } from '@/lib/branch-utils';
import { MapPin, Phone, Mail, Clock, MapIcon, Star, Users, Utensils, Wifi, Award, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface BranchDetailsPageProps {
  params: Promise<{ id: string }>;
}

export default async function BranchDetailsPage({ params }: BranchDetailsPageProps) {
  const { id } = await params;
  const apiBranches = await fetchBranches();
  const availableBranches = apiBranches.length > 0 ? apiBranches : defaultBranches;
  const branch = availableBranches.find((b) => b.id === id);

  if (!branch) {
    notFound();
  }

  const iconForFacility = (label: string) => {
    const normalized = label.toLowerCase();
    if (normalized.includes('wifi')) return Wifi;
    if (normalized.includes('seat') || normalized.includes('dine')) return Users;
    if (normalized.includes('food') || normalized.includes('delivery') || normalized.includes('takeaway')) return Utensils;
    if (normalized.includes('time') || normalized.includes('hour')) return Clock;
    return Award;
  };

  const amenities = branch.facilities && branch.facilities.length > 0
    ? branch.facilities.map((facility) => ({
        icon: iconForFacility(facility.name),
        iconUrl: resolveAssetUrl(facility.icon_url || facility.icon),
        label: facility.name,
        available: true,
      }))
    : [];

  const reviews = branch.reviewsData && branch.reviewsData.length > 0
    ? branch.reviewsData.map((review) => ({
        author: review.customer_name,
        rating: review.rating,
        text: review.review_text,
        date: review.created_at ? new Date(review.created_at).toLocaleDateString('en-IN') : 'Recently',
      }))
    : [];

  const roundedRating = Math.round(branch.overallRating || 0);
  const totalReviews = branch.reviewsCount ?? reviews.length;

  return (
    <main className="w-full bg-white">
      <Header />
      <BreadcrumbHeader title={branch.name} subtitle={branch.city} />

      <div className="pt-6 md:pt-8 pb-12 md:pb-20">
        <div className="relative w-full h-56 md:h-96 lg:h-[500px] overflow-hidden bg-gray-200">
          <img
            src={branch.locationImage}
            alt={branch.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>

          <div className="absolute bottom-0 left-0 right-0 px-3 md:px-4 lg:px-6 pb-4 md:pb-6">
            <div className="max-w-7xl mx-auto">
              <div className="bg-white rounded-lg md:rounded-2xl shadow-lg md:shadow-2xl p-4 md:p-6 lg:p-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
                  <div>
                    <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-1 md:mb-2">{branch.name}</h1>
                    <div className="flex items-center gap-2 mb-2 md:mb-4">
                      <div className="flex gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} size={12} className={`md:w-4 md:h-4 ${i < roundedRating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                        ))}
                      </div>
                      <span className="text-xs md:text-sm text-gray-600">
                        {branch.overallRating ? `(${totalReviews} ratings)` : 'Rating not available'}
                      </span>
                    </div>
                    <p className="text-xs md:text-base text-gray-600">
                      {(branch.cuisineType || 'Cuisine not disclosed')} {'•'} {(branch.restaurantType || 'Type not disclosed')} {'•'} Mode not disclosed
                    </p>
                  </div>

                  <div className="border-l border-gray-200 pl-3 md:pl-6 lg:pl-8">
                    <p className="text-xs text-gray-500 uppercase font-semibold mb-1 md:mb-2">Delivery Time</p>
                    <p className="text-lg md:text-2xl font-bold text-gray-900 mb-2 md:mb-4">{branch.deliveryTime || 'Not available'}</p>
                    <p className="text-xs text-gray-500">Available On:</p>
                    <div className="flex flex-wrap gap-1 md:gap-2 mt-1 md:mt-2">
                      {branch.deliveryApps.length > 0 ? branch.deliveryApps.map((app) => (
                        <a
                          key={app}
                          href={
                            app === 'Swiggy'
                              ? branch.deliveryLinks.swiggy
                              : app === 'Zomato'
                                ? branch.deliveryLinks.zomato
                                : branch.deliveryLinks.whatsapp
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-800 md:px-3 md:py-1"
                        >
                          {app}
                        </a>
                      )) : (
                        <span className="text-xs md:text-sm text-gray-500">Not available</span>
                      )}
                    </div>
                  </div>

                  <div className="border-l border-gray-200 pl-3 md:pl-6 lg:pl-8">
                    <p className="text-xs text-gray-500 uppercase font-semibold mb-2 md:mb-4">Get in Touch</p>
                    <div className="space-y-2 md:space-y-3">
                      <a href={`tel:${branch.phone}`} className="flex items-center gap-2 md:gap-3 text-xs md:text-base text-gray-900 hover:text-red-600 transition">
                        <Phone size={16} className="md:w-4.5 md:h-4.5 text-red-600 flex-shrink-0" />
                        <span>{branch.phone}</span>
                      </a>
                      <a href={`mailto:${branch.email}`} className="flex items-center gap-2 md:gap-3 text-xs md:text-base text-gray-900 hover:text-red-600 transition break-all">
                        <Mail size={16} className="md:w-4.5 md:h-4.5 text-red-600 flex-shrink-0" />
                        <span>{branch.email}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-3 md:px-4 lg:px-6 mt-6 md:mt-8">
          <div className="flex flex-col sm:flex-row gap-2 md:gap-4 mb-8 md:mb-12">
            <a
              href={branch.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1 md:gap-2 bg-blue-600 text-white px-3 md:px-6 py-2 md:py-3 rounded-lg hover:bg-blue-700 transition font-semibold text-sm md:text-base"
            >
              <MapIcon size={16} className="md:w-5 md:h-5" />
              <span className="hidden sm:inline">View on Maps</span>
              <span className="sm:hidden">Maps</span>
            </a>
            <a
              href={`tel:${branch.phone}`}
              className="flex-1 flex items-center justify-center gap-1 md:gap-2 bg-red-600 text-white px-3 md:px-6 py-2 md:py-3 rounded-lg hover:bg-red-700 transition font-semibold text-sm md:text-base"
            >
              <Phone size={16} className="md:w-5 md:h-5" />
              <span className="hidden sm:inline">Call Now</span>
              <span className="sm:hidden">Call</span>
            </a>
            <Link
              href="/menu"
              className="flex-1 flex items-center justify-center gap-1 md:gap-2 bg-gray-200 text-gray-900 px-3 md:px-6 py-2 md:py-3 rounded-lg hover:bg-gray-300 transition font-semibold text-sm md:text-base"
            >
              <Utensils size={16} className="md:w-5 md:h-5" />
              <span className="hidden sm:inline">Browse Menu</span>
              <span className="sm:hidden">Menu</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12">
            <div className="md:col-span-2 space-y-8 md:space-y-12">
              <section>
                <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">Location & Hours</h2>
                <div className="bg-gray-50 rounded-lg md:rounded-2xl p-4 md:p-8">
                  <div className="space-y-4 md:space-y-6">
                    <div className="flex gap-3 md:gap-4">
                      <MapPin size={20} className="md:w-6 md:h-6 text-red-600 flex-shrink-0 mt-1" />
                      <div className="min-w-0">
                        <p className="text-xs md:text-sm text-gray-600 font-semibold uppercase mb-1">Address</p>
                        <p className="text-sm md:text-lg text-gray-900 font-medium break-words">{branch.address}</p>
                        <p className="text-xs md:text-base text-gray-600 mt-1 md:mt-2">{branch.city}</p>
                      </div>
                    </div>

                    <div className="border-t border-gray-200 pt-4 md:pt-6">
                      <div className="flex gap-3 md:gap-4">
                        <Clock size={20} className="md:w-6 md:h-6 text-red-600 flex-shrink-0 mt-1" />
                        <div>
                          <p className="text-xs md:text-sm text-gray-600 font-semibold uppercase mb-1">Opening Hours</p>
                          <p className="text-sm md:text-lg text-gray-900 font-medium">{branch.hours || 'Not disclosed'}</p>
                          {branch.hours ? (
                            <p className="text-xs md:text-sm text-green-600 font-semibold mt-1 md:mt-2">Open Now</p>
                          ) : (
                            <p className="text-xs md:text-sm text-gray-500 font-semibold mt-1 md:mt-2">Operating hours not disclosed</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">Gallery</h2>
                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-4">
                  {branch.images && branch.images.length > 0 ? (
                    branch.images.map((img, idx) => (
                      <div key={idx} className="relative overflow-hidden rounded-lg md:rounded-xl aspect-square hover:shadow-lg transition bg-gray-200">
                        <img
                          src={img}
                          alt={`${branch.name} - Image ${idx + 1}`}
                          className="w-full h-full object-cover hover:scale-105 transition duration-300"
                        />
                      </div>
                    ))
                  ) : (
                    <div className="col-span-full text-center py-12">
                      <p className="text-gray-500">No gallery images available</p>
                    </div>
                  )}
                </div>
              </section>

              <section>
                <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">Amenities</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
                  {amenities.length > 0 ? amenities.map((amenity, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-lg md:rounded-xl p-3 md:p-6 text-center hover:shadow-md transition">
                      <div className="flex justify-center mb-2 md:mb-3">
                        {amenity.iconUrl ? (
                          <img
                            src={amenity.iconUrl}
                            alt={amenity.label}
                            className="h-6 w-6 object-contain md:h-8 md:w-8"
                          />
                        ) : (
                          <amenity.icon size={24} className={`md:w-8 md:h-8 ${amenity.available ? 'text-red-600' : 'text-gray-400'}`} />
                        )}
                      </div>
                      <p className={`text-xs md:text-base font-medium ${amenity.available ? 'text-gray-900' : 'text-gray-500'}`}>
                        {amenity.label}
                      </p>
                    </div>
                  )) : (
                    <div className="col-span-full rounded-lg border border-gray-200 bg-gray-50 p-6 text-center text-sm text-gray-500">
                      Facilities not available
                    </div>
                  )}
                </div>
              </section>

              <section>
                <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">Customer Reviews</h2>
                <div className="space-y-3 md:space-y-4">
                  {reviews.length > 0 ? reviews.map((review, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-lg md:rounded-xl p-4 md:p-6 border border-gray-200 hover:shadow-md transition">
                      <div className="flex items-start justify-between mb-2 md:mb-3">
                        <div className="min-w-0">
                          <p className="text-sm md:text-base font-semibold text-gray-900 truncate">{review.author}</p>
                          <p className="text-xs md:text-sm text-gray-600">{review.date}</p>
                        </div>
                        <div className="flex gap-0.5 md:gap-1 flex-shrink-0">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              size={12}
                              className={`md:w-4 md:h-4 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs md:text-base text-gray-700">{review.text}</p>
                    </div>
                  )) : (
                    <div className="rounded-lg border border-gray-200 bg-gray-50 p-6 text-center text-sm text-gray-500">
                      Reviews not available
                    </div>
                  )}
                </div>
              </section>

              <section>
                <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6">About This Location</h2>
                <div className="bg-blue-50 border border-blue-200 rounded-lg md:rounded-xl p-4 md:p-6 flex gap-3 md:gap-4">
                  <AlertCircle size={20} className="md:w-6 md:h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-sm md:text-base font-semibold text-blue-900 mb-1 md:mb-2">Quality Assurance</h3>
                    <p className="text-xs md:text-sm text-blue-800">
                      All our branches maintain the same high standards of quality, hygiene, and food safety. Every dish is prepared fresh with premium ingredients and delivered hot to ensure maximum satisfaction.
                    </p>
                  </div>
                </div>
              </section>
            </div>

            <div className="space-y-4 md:space-y-6">
              <div className="bg-red-50 border-2 border-red-200 rounded-lg md:rounded-2xl p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3 md:mb-4">Ready to Order?</h3>
                <div className="space-y-2 md:space-y-3 mb-4 md:mb-6">
                  <div className="flex items-start gap-2 md:gap-3">
                    <Utensils size={16} className="md:w-5 md:h-5 text-red-600 flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-xs md:text-sm text-gray-600">50+ Items Available</p>
                      <p className="text-sm md:text-base font-semibold text-gray-900">Premium Menu</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 md:gap-3">
                    <Clock size={16} className="md:w-5 md:h-5 text-red-600 flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-xs md:text-sm text-gray-600">Delivery Time</p>
                      <p className="text-sm md:text-base font-semibold text-gray-900">{branch.deliveryTime || 'Not available'}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 md:gap-3">
                    <Award size={16} className="md:w-5 md:h-5 text-red-600 flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-xs md:text-sm text-gray-600">Rating</p>
                      <p className="text-sm md:text-base font-semibold text-gray-900">
                        {branch.overallRating ? `${branch.overallRating.toFixed(1)}/5 (${totalReviews} reviews)` : 'Not available'}
                      </p>
                    </div>
                  </div>
                </div>
                {/* <Link
                  href="/menu"
                  className="w-full block text-center bg-red-600 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg hover:bg-red-700 transition font-semibold mb-2 text-sm md:text-base"
                >
                  View Full Menu
                </Link> */}
                <Link
                  href="/branches"
                  className="w-full block text-center bg-gray-200 text-gray-900 px-4 md:px-6 py-2 md:py-3 rounded-lg hover:bg-gray-300 transition font-semibold text-sm md:text-base"
                >
                  View All Branches
                </Link>
              </div>

              <div className="bg-gray-50 rounded-lg md:rounded-2xl p-4 md:p-6 border border-gray-200">
                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3 md:mb-4">Operating Information</h3>
                <div className="space-y-2 md:space-y-3 text-xs md:text-sm">
                  <div>
                    <p className="text-gray-600">Type</p>
                    <p className="font-semibold text-gray-900">{branch.restaurantType || 'Not disclosed'}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Cuisine</p>
                    <p className="font-semibold text-gray-900">{branch.cuisineType || 'Not disclosed'}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Mode</p>
                    <p className="font-semibold text-gray-900">{branch.deliveryApps.length > 0 ? 'Delivery available' : 'Not disclosed'}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Payment</p>
                    <p className="font-semibold text-gray-900">Not disclosed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
