'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { BreadcrumbHeader } from '@/components/breadcrumb-header';
import { Footer } from '@/components/footer';
import { ReviewCard } from '@/components/review-card';
import { Star, MessageSquare } from 'lucide-react';

const reviews = [
  {
    id: '1',
    customerName: 'Rajesh Kumar',
    rating: 5,
    date: new Date('2024-03-01'),
    content: 'Absolutely fantastic experience! The Chilli Chicken was perfectly cooked and the service was exceptional. Will definitely visit again.',
    branch: 'Chennai - Marina Drive',
    helpful: 24,
    images: ['/placeholder.svg?height=200&width=200', '/placeholder.svg?height=200&width=200']
  },
  {
    id: '2',
    customerName: 'Priya Sharma',
    rating: 5,
    date: new Date('2024-02-28'),
    content: 'The food quality is outstanding! Fresh ingredients and authentic taste. The ambiance is also very nice. Highly recommended!',
    branch: 'Bangalore - Koramangala',
    helpful: 18,
    response: {
      text: 'Thank you Priya! We appreciate your kind words. We look forward to welcoming you again soon!',
      date: new Date('2024-02-29')
    }
  },
  {
    id: '3',
    customerName: 'Arun Patel',
    rating: 4,
    date: new Date('2024-02-25'),
    content: 'Great food and good service. The only thing is that the waiting time was a bit longer than expected, but the quality made up for it.',
    branch: 'Chennai - Nungambakkam',
    helpful: 12
  },
  {
    id: '4',
    customerName: 'Ananya Singh',
    rating: 5,
    date: new Date('2024-02-20'),
    content: 'Perfect place for family dinner! The kids loved the spring rolls and the hakka noodles were just perfect. Staff was very friendly and helpful.',
    branch: 'Bangalore - Koramangala',
    helpful: 16,
    images: ['/placeholder.svg?height=200&width=200']
  },
  {
    id: '5',
    customerName: 'Vikram Desai',
    rating: 4,
    date: new Date('2024-02-15'),
    content: 'Very tasty food with good variety. The paneer hakka is a must-try. Would give 5 stars if the pricing was a bit lower.',
    branch: 'Hyderabad - Banjara Hills',
    helpful: 9
  },
  {
    id: '6',
    customerName: 'Divya Nair',
    rating: 5,
    date: new Date('2024-02-10'),
    content: 'Best Indo-Chinese restaurant in the city! The flavors are authentic and the service is impeccable. Already booked my next visit!',
    branch: 'Chennai - Marina Drive',
    helpful: 31,
    response: {
      text: 'Thank you Divya! We love your enthusiasm. See you soon!',
      date: new Date('2024-02-11')
    }
  }
];

type SortBy = 'newest' | 'highest' | 'helpful';
type FilterRating = 'all' | '5' | '4' | '3';

export default function ReviewsPage() {
  const [sortBy, setSortBy] = useState<SortBy>('newest');
  const [filterRating, setFilterRating] = useState<FilterRating>('all');
  const [showReviewForm, setShowReviewForm] = useState(false);

  let filteredAndSortedReviews = [...reviews];

  // Filter by rating
  if (filterRating !== 'all') {
    filteredAndSortedReviews = filteredAndSortedReviews.filter(r => r.rating === parseInt(filterRating));
  }

  // Sort
  if (sortBy === 'highest') {
    filteredAndSortedReviews.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'newest') {
    filteredAndSortedReviews.sort((a, b) => b.date.getTime() - a.date.getTime());
  } else if (sortBy === 'helpful') {
    filteredAndSortedReviews.sort((a, b) => (b.helpful || 0) - (a.helpful || 0));
  }

  // Calculate average rating
  const averageRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);
  const ratingDistribution = {
    5: reviews.filter(r => r.rating === 5).length,
    4: reviews.filter(r => r.rating === 4).length,
    3: reviews.filter(r => r.rating === 3).length,
  };

  return (
    <main className="w-full bg-white">
      <Header />
      <BreadcrumbHeader
        title="Customer Reviews"
        subtitle="What Our Customers Love About Us"
      />

      {/* Banner Section */}
      <div className="relative h-64 sm:h-80 md:h-96 lg:h-[500px] overflow-hidden mb-12 md:mb-16">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/about-1-wKwdpZOD6BRHaQp2TC3tqPtKAQ5bnK.jpg"
          alt="Reviews Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-red-900/60 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold mb-2 md:mb-4">Customer Reviews</h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200">Real experiences from real food lovers</p>
          </div>
        </div>
      </div>

      <div className="py-12 md:py-24 px-4 md:px-6 mt-12 md:mt-16">
        <div className="max-w-7xl mx-auto">
          {/* Overall Rating Section */}
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {/* Rating Summary */}
            <div className="card-premium-lg">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Customer Ratings</h2>
              
              <div className="flex items-center gap-6 mb-12">
                <div>
                  <div className="text-5xl font-bold text-red-600 mb-2">{averageRating}</div>
                  <div className="flex text-yellow-400 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-2xl">
                        {i < Math.round(parseFloat(averageRating)) ? '★' : '☆'}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-gray-600">Based on {reviews.length} reviews</p>
                </div>
              </div>

              {/* Rating Distribution */}
              <div className="space-y-4">
                {[5, 4, 3].map((stars) => (
                  <div key={stars} className="flex items-center gap-3">
                    <div className="flex text-yellow-400 w-20">
                      {[...Array(stars)].map((_, i) => (
                        <span key={i} className="text-sm">★</span>
                      ))}
                      {[...Array(5 - stars)].map((_, i) => (
                        <span key={i} className="text-sm text-gray-300">★</span>
                      ))}
                    </div>
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-red-600"
                        style={{ width: `${(ratingDistribution[stars as 5 | 4 | 3] / reviews.length) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-gray-900 w-12 text-right">
                      {ratingDistribution[stars as 5 | 4 | 3]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Write Review Button */}
            <div className="card-premium-lg bg-gradient-to-br from-red-50 to-red-100 flex flex-col justify-center">
              <div className="text-center">
                <MessageSquare size={48} className="text-red-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Share Your Experience</h3>
                <p className="text-gray-700 mb-8">
                  Have you dined with us? We'd love to hear about your experience!
                </p>
                <button
                  onClick={() => setShowReviewForm(true)}
                  className="btn-premium-primary"
                >
                  Write a Review
                </button>
              </div>
            </div>
          </div>

          {/* Filters Section */}
          <div className="mb-12">
            <div className="flex flex-col md:flex-row gap-6 md:items-center justify-between">
              <div className="flex items-center gap-4">
                <label className="font-semibold text-gray-900">Filter by Rating:</label>
                <select
                  value={filterRating}
                  onChange={(e) => setFilterRating(e.target.value as FilterRating)}
                  className="input-premium py-2"
                >
                  <option value="all">All Ratings</option>
                  <option value="5">5 Stars</option>
                  <option value="4">4 Stars</option>
                  <option value="3">3 Stars</option>
                </select>
              </div>

              <div className="flex items-center gap-4">
                <label className="font-semibold text-gray-900">Sort by:</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortBy)}
                  className="input-premium py-2"
                >
                  <option value="newest">Newest First</option>
                  <option value="highest">Highest Rated</option>
                  <option value="helpful">Most Helpful</option>
                </select>
              </div>
            </div>
          </div>

          {/* Reviews List */}
          <div className="grid gap-6">
            {filteredAndSortedReviews.map((review, idx) => (
              <div key={review.id} style={{ animation: `fadeInUp 0.6s ease-out forwards`, animationDelay: `${idx * 100}ms` }}>
                <ReviewCard {...review} />
              </div>
            ))}
          </div>

          {filteredAndSortedReviews.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No reviews found for the selected filter.</p>
            </div>
          )}
        </div>
      </div>

      {/* Review Form Modal */}
      {showReviewForm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setShowReviewForm(false)}>
          <div
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Write a Review</h3>
                <button
                  onClick={() => setShowReviewForm(false)}
                  className="text-gray-500 hover:text-gray-900 transition"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-6">
                {/* Rating Selection */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-3">Your Rating *</label>
                  <div className="flex gap-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        className="text-4xl hover:scale-110 transition"
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Your Name *</label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="input-premium w-full"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Email Address *</label>
                  <input
                    type="email"
                    placeholder="your.email@example.com"
                    className="input-premium w-full"
                  />
                </div>

                {/* Branch */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Which Branch? *</label>
                  <select className="input-premium w-full">
                    <option>Select a branch</option>
                    <option>Chennai - Marina Drive</option>
                    <option>Chennai - Nungambakkam</option>
                    <option>Bangalore - Koramangala</option>
                    <option>Bangalore - Indiranagar</option>
                    <option>Hyderabad - Banjara Hills</option>
                  </select>
                </div>

                {/* Review Text */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Your Review *</label>
                  <textarea
                    placeholder="Share your dining experience..."
                    className="textarea-premium w-full resize-none h-28"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-6">
                  <button
                    onClick={() => setShowReviewForm(false)}
                    className="btn-premium-outline flex-1"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setShowReviewForm(false)}
                    className="btn-premium-primary flex-1"
                  >
                    Submit Review
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
