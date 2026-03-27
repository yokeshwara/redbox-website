'use client';

import { useState, useRef } from 'react';
import { Header } from '@/components/header';
import { BreadcrumbHeader } from '@/components/breadcrumb-header';
import { Footer } from '@/components/footer';
import { CheckCircle, Send, ArrowLeft, Facebook, Instagram, Linkedin, Mail, Phone, MapPin, Zap, TrendingUp, Award, Users, Target, Lightbulb, BarChart3, AlertCircle, Loader } from 'lucide-react';
import { submitFranchiseCreateForm } from '@/lib/franchise-api';
import type { FranchiseCreateFormData } from '@/lib/franchise-api';

export default function FranchiseModelPage() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    businessExperience: '',
    investmentCapacity: '',
    notes: '',
    profileImage: null as File | null
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData(prev => ({
      ...prev,
      profileImage: file
    }));
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const payload: FranchiseCreateFormData = {
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        location: formData.location,
        business_experience: formData.businessExperience,
        investment_range: formData.investmentCapacity,
        message: formData.notes,
        profile_image: formData.profileImage || undefined
      };

      console.log('[v0] Submitting franchise modal form with data:', {
        ...payload,
        profile_image: payload.profile_image ? 'File present' : 'No file'
      });

      await submitFranchiseCreateForm(payload);

      setSubmitted(true);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        location: '',
        businessExperience: '',
        investmentCapacity: '',
        notes: '',
        profileImage: null
      });

      setTimeout(() => {
        setSubmitted(false);
        setShowForm(false);
      }, 4000);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to submit form. Please try again.';
      console.error('[v0] Franchise modal form submission error:', errorMessage);
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setNewsletterLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setNewsletterLoading(false);
    setNewsletterEmail('');
  };

  return (
    <main className="w-full bg-white">
      <Header />
      <BreadcrumbHeader title="Franchise Model" subtitle="Join The Red Box Franchise" />
      <div className="pt-20 pb-20 bg-white">
        {/* Hero Image Section */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 mb-12 opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards' }}>
          <div className="rounded-3xl overflow-hidden shadow-elegant-xl h-96 md:h-[500px]">
            <img
              src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200&h=500&fit=crop"
              alt="Franchise Opportunity"
              className="w-full h-full object-cover hover:scale-105 transition duration-500"
            />
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          {!showForm ? (
            <>
              {/* Hero Section */}
              <div className="mb-20 opacity-0 text-center -mx-4 md:-mx-6 px-4 md:px-6 py-20 bg-gradient-to-r from-red-900 to-red-800 text-white rounded-b-3xl" style={{ animation: 'slideInUp 0.8s ease-out forwards' }}>
                <div className="max-w-3xl mx-auto">
                  <p className="text-red-200 text-sm font-semibold mb-4 uppercase tracking-wider">JOIN OUR SUCCESS STORY</p>
                  <h1 className="text-4xl md:text-6xl font-bold mb-6">
                    Become a Red Box Franchise Partner
                  </h1>
                  <p className="text-red-100 text-lg leading-relaxed">
                    Join a rapidly growing Indo-Chinese QSR brand with proven profitability, comprehensive support, and a business model designed for success across South India.
                  </p>
                  <div className="mt-8">
                    <div className="inline-block h-1 w-16 bg-gradient-to-r from-red-300 to-red-500 rounded-full"></div>
                  </div>
                </div>
              </div>

              {/* Franchise Overview Cards */}
              <div className="grid md:grid-cols-3 gap-8 mb-20 opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards', animationDelay: '0.05s' }}>
                <div className="bg-gradient-to-br from-white to-red-50 border-2 border-red-600 rounded-3xl p-8 hover:shadow-elegant-xl transition hover-lift">
                  <div className="w-14 h-14 bg-gradient-to-br from-red-600 to-red-700 rounded-2xl flex items-center justify-center mb-4">
                    <TrendingUp size={28} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Proven ROI</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Achieve return on investment in approximately <span className="font-bold">1.8 years</span> with our established business model.
                  </p>
                  <p className="text-3xl font-bold text-red-600 mt-6">~1.8 Years</p>
                </div>

                <div className="bg-gradient-to-br from-white to-red-50 border-2 border-red-600 rounded-3xl p-8 hover:shadow-elegant-xl transition hover-lift">
                  <div className="w-14 h-14 bg-gradient-to-br from-red-600 to-red-700 rounded-2xl flex items-center justify-center mb-4">
                    <Zap size={28} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Turnkey Setup</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Complete outlet setup with kitchen equipment, staff training, and operational support included.
                  </p>
                  <p className="text-3xl font-bold text-red-600 mt-6">₹22-25 L</p>
                </div>

                <div className="bg-gradient-to-br from-white to-red-50 border-2 border-red-600 rounded-3xl p-8 hover:shadow-elegant-xl transition hover-lift">
                  <div className="w-14 h-14 bg-gradient-to-br from-red-600 to-red-700 rounded-2xl flex items-center justify-center mb-4">
                    <Award size={28} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Prime Locations</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Outlets across <span className="font-bold">Chennai, Bangalore, Vizag, Pondicherry & Coimbatore</span>.
                  </p>
                  <p className="text-3xl font-bold text-red-600 mt-6">5+ States</p>
                </div>
              </div>

              {/* Franchise Benefits Image Section */}
              <div className="mb-20 opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards', animationDelay: '0.08s' }}>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="rounded-3xl overflow-hidden shadow-elegant-lg h-96 hover:shadow-elegant-xl transition">
                    <img
                      src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=600&fit=crop"
                      alt="Business Growth"
                      className="w-full h-full object-cover hover:scale-105 transition duration-500"
                    />
                  </div>
                  <div className="rounded-3xl overflow-hidden shadow-elegant-lg h-96 hover:shadow-elegant-xl transition">
                    <img
                      src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=600&fit=crop&crop=faces"
                      alt="Team Success"
                      className="w-full h-full object-cover hover:scale-105 transition duration-500"
                    />
                  </div>
                </div>
              </div>

              {/* Model Details */}
              <div className="mb-20 bg-gradient-to-br from-red-50 to-white rounded-3xl border-2 border-red-600 p-12 opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards', animationDelay: '0.1s' }}>
                <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900">Our Franchise Model</h2>
                <div className="grid md:grid-cols-2 gap-12">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-bold text-red-600 mb-3">What We Provide</h3>
                      <ul className="space-y-3">
                        <li className="flex gap-3 items-start">
                          <span className="text-red-600 font-bold mt-1">✓</span>
                          <span className="text-gray-700"><span className="font-semibold">Complete Outlet Setup:</span> Location selection, interior design, kitchen equipment</span>
                        </li>
                        <li className="flex gap-3 items-start">
                          <span className="text-red-600 font-bold mt-1">✓</span>
                          <span className="text-gray-700"><span className="font-semibold">Staff Training:</span> Comprehensive training for all staff members on operations & quality</span>
                        </li>
                        <li className="flex gap-3 items-start">
                          <span className="text-red-600 font-bold mt-1">✓</span>
                          <span className="text-gray-700"><span className="font-semibold">Ongoing Support:</span> Marketing, menu development, supply chain, and operational guidance</span>
                        </li>
                        <li className="flex gap-3 items-start">
                          <span className="text-red-600 font-bold mt-1">✓</span>
                          <span className="text-gray-700"><span className="font-semibold">Brand Recognition:</span> Established brand with proven market presence</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-bold text-red-600 mb-3">Investment Breakdown</h3>
                      <div className="bg-white rounded-2xl p-6 space-y-3 border border-red-200">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700 font-medium">Setup & Equipment</span>
                          <span className="text-gray-900 font-bold">₹12-14 Lakhs</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700 font-medium">Interior Design</span>
                          <span className="text-gray-900 font-bold">₹4-5 Lakhs</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700 font-medium">License & Compliance</span>
                          <span className="text-gray-900 font-bold">₹2-3 Lakhs</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700 font-medium">Working Capital</span>
                          <span className="text-gray-900 font-bold">₹4-5 Lakhs</span>
                        </div>
                        <div className="border-t border-red-200 pt-3 flex justify-between items-center">
                          <span className="text-gray-900 font-bold">Total Investment</span>
                          <span className="text-red-600 font-bold text-lg">₹22-27 Lakhs</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Why Choose Red Box */}
              <div className="mb-20 opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards', animationDelay: '0.15s' }}>
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-900 text-center">Why Partner With The Red Box?</h2>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-white border-2 border-red-600 rounded-2xl p-8">
                    <div className="flex gap-4 items-start">
                      <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Target size={24} className="text-red-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Focused Menu</h3>
                        <p className="text-gray-700">Limited, high-margin menu focused on Indo-Chinese cuisine ensures operational efficiency and faster service.</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border-2 border-red-600 rounded-2xl p-8">
                    <div className="flex gap-4 items-start">
                      <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Users size={24} className="text-red-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Strong Support System</h3>
                        <p className="text-gray-700">Dedicated support team provides continuous training, marketing assistance, and operational guidance.</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border-2 border-red-600 rounded-2xl p-8">
                    <div className="flex gap-4 items-start">
                      <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Lightbulb size={24} className="text-red-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Innovation & Growth</h3>
                        <p className="text-gray-700">Continuous menu innovation and marketing strategies keep the brand fresh and competitive.</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border-2 border-red-600 rounded-2xl p-8">
                    <div className="flex gap-4 items-start">
                      <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <BarChart3 size={24} className="text-red-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Proven Unit Economics</h3>
                        <p className="text-gray-700">Established unit economics with consistent profitability across all existing franchise outlets.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ideal Franchisee Profile */}
              <div className="mb-20 bg-gradient-to-r from-red-900 to-red-800 rounded-3xl p-12 text-white opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards', animationDelay: '0.2s' }}>
                <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">The Ideal Franchisee</h2>
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <Award size={40} className="mx-auto mb-4 text-red-300" />
                    <h3 className="text-xl font-bold mb-3">Business Minded</h3>
                    <p className="text-red-100">Entrepreneurial spirit with commitment to operational excellence and customer satisfaction.</p>
                  </div>
                  <div className="text-center">
                    <Users size={40} className="mx-auto mb-4 text-red-300" />
                    <h3 className="text-xl font-bold mb-3">People Oriented</h3>
                    <p className="text-red-100">Strong leadership skills with ability to build and manage a motivated, efficient team.</p>
                  </div>
                  <div className="text-center">
                    <TrendingUp size={40} className="mx-auto mb-4 text-red-300" />
                    <h3 className="text-xl font-bold mb-3">Growth Focused</h3>
                    <p className="text-red-100">Willingness to expand and grow with the brand, opening multiple outlets over time.</p>
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <div className="text-center opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards', animationDelay: '0.25s' }}>
                <button
                  onClick={() => setShowForm(true)}
                  className="bg-red-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-red-700 transition transform hover:scale-105 shadow-lg hover:shadow-2xl"
                >
                  Start Your Journey Today
                </button>
                <p className="text-gray-600 mt-4">Interested? Fill out our inquiry form and our team will contact you within 48 hours.</p>
              </div>
            </>
          ) : (
            <>
              {/* Back Button */}
              <button
                onClick={() => setShowForm(false)}
                className="flex items-center gap-2 text-red-600 font-semibold mb-8 hover:text-red-700 transition opacity-0"
                style={{ animation: 'slideInUp 0.6s ease-out forwards' }}
              >
                <ArrowLeft size={18} />
                Back to Model
              </button>

              {/* Form Section */}
              <div className="opacity-0" style={{ animation: 'slideInUp 0.6s ease-out forwards', animationDelay: '0.05s' }}>
                <div className="bg-white rounded-3xl p-10 shadow-2xl border-2 border-red-600">
                  <div className="mb-8">
                    <p className="text-red-600 text-sm font-semibold uppercase tracking-wider mb-2">JOIN THE RED BOX FAMILY</p>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Franchise Inquiry Form</h2>
                    <p className="text-gray-600 mt-2">Tell us about yourself and we'll get in touch with next steps.</p>
                  </div>

                  {error && (
                    <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4 flex gap-3 animate-fade-in-up">
                      <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-semibold text-red-900">Error</h3>
                        <p className="text-sm text-red-700">{error}</p>
                      </div>
                    </div>
                  )}

                  {submitted ? (
                    <div className="bg-green-50 border border-green-300 rounded-xl p-8 text-center animate-fade-in-up">
                      <CheckCircle size={48} className="text-green-600 mx-auto mb-4" />
                      <h3 className="text-2xl font-bold text-green-900 mb-2">Thank You!</h3>
                      <p className="text-green-800 mb-4">
                        We've received your franchise application. Our team will contact you within 48 hours.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">Full Name *</label>
                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          required
                          disabled={loading}
                          className="w-full px-4 py-3 border border-gray-300 bg-white text-gray-900 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition disabled:bg-gray-100 disabled:cursor-not-allowed"
                          placeholder="Your full name"
                        />
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-900 mb-2">Email *</label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            disabled={loading}
                            className="w-full px-4 py-3 border border-gray-300 bg-white text-gray-900 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition disabled:bg-gray-100 disabled:cursor-not-allowed"
                            placeholder="your@email.com"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-900 mb-2">Phone *</label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            disabled={loading}
                            className="w-full px-4 py-3 border border-gray-300 bg-white text-gray-900 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition disabled:bg-gray-100 disabled:cursor-not-allowed"
                            placeholder="+91 (123) 456-7890"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">Preferred Location *</label>
                        <input
                          type="text"
                          name="location"
                          value={formData.location}
                          onChange={handleChange}
                          required
                          disabled={loading}
                          className="w-full px-4 py-3 border border-gray-300 bg-white text-gray-900 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition disabled:bg-gray-100 disabled:cursor-not-allowed"
                          placeholder="City/Location name"
                        />
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-900 mb-2">Business Experience *</label>
                          <select
                            name="businessExperience"
                            value={formData.businessExperience}
                            onChange={handleChange}
                            required
                            disabled={loading}
                            className="w-full px-4 py-3 border border-gray-300 bg-white text-gray-900 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition disabled:bg-gray-100 disabled:cursor-not-allowed"
                          >
                            <option value="">Select experience</option>
                            <option value="0-2 years">0-2 years</option>
                            <option value="2-5 years">2-5 years</option>
                            <option value="5-10 years">5-10 years</option>
                            <option value="10+ years">10+ years</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-900 mb-2">Investment Capacity *</label>
                          <select
                            name="investmentCapacity"
                            value={formData.investmentCapacity}
                            onChange={handleChange}
                            required
                            disabled={loading}
                            className="w-full px-4 py-3 border border-gray-300 bg-white text-gray-900 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition disabled:bg-gray-100 disabled:cursor-not-allowed"
                          >
                            <option value="">Select range</option>
                            <option value="10-20 lakhs">10-20 Lakhs</option>
                            <option value="20-30 lakhs">20-30 Lakhs</option>
                            <option value="30-50 lakhs">30-50 Lakhs</option>
                            <option value="50+ lakhs">50+ Lakhs</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">
                          Profile Photo (Optional)
                        </label>
                        <div className="flex items-center gap-4">
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            disabled={loading}
                            className="hidden"
                          />
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            disabled={loading}
                            className="px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-red-500 hover:text-red-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            Choose File
                          </button>
                          {formData.profileImage && (
                            <span className="text-sm text-gray-600">{formData.profileImage.name}</span>
                          )}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">Additional Information *</label>
                        <textarea
                          name="notes"
                          value={formData.notes}
                          onChange={handleChange}
                          required
                          disabled={loading}
                          rows={4}
                          className="w-full px-4 py-3 border border-gray-300 bg-white text-gray-900 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition resize-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                          placeholder="Tell us about yourself, your experience, and why you want to join The Red Box franchise..."
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition flex items-center justify-center gap-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        {loading ? (
                          <>
                            <Loader size={18} className="animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            <Send size={18} />
                            Submit Application
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
      <Footer />
    </main>
  );
}
