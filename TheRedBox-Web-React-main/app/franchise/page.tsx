'use client';

import { useState, useRef, useEffect } from 'react';
import { Header } from '@/components/header';
import { BreadcrumbHeader } from '@/components/breadcrumb-header';
import { Footer } from '@/components/footer';
import { CheckCircle, TrendingUp, Users, Briefcase, Send, AlertCircle, Loader } from 'lucide-react';
import { submitFranchiseCreateForm } from '@/lib/franchise-api';
import type { FranchiseCreateFormData } from '@/lib/franchise-api';

export default function FranchisePage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    businessExperience: '',
    investmentCapacity: '',
    howYouHeard: '',
    notes: '',
    profileImage: null as File | null
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const sectionRef = useRef(null);

  const benefits = [
    { icon: TrendingUp, title: 'Proven Business Model', desc: 'Successful brand with established market presence' },
    { icon: Users, title: 'Expert Support', desc: '24/7 operational and marketing support' },
    { icon: Briefcase, title: 'Training Program', desc: 'Comprehensive training for you and your team' },
    { icon: CheckCircle, title: 'Quality Control', desc: 'Consistent standards across all locations' }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('[data-benefit]').forEach((el, idx) => {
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
      const combinedMessage = [
        formData.notes,
        formData.howYouHeard ? `How they heard about Redbox: ${formData.howYouHeard}` : ''
      ]
        .filter(Boolean)
        .join('\n\n');

      const payload: FranchiseCreateFormData = {
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        location: formData.location,
        business_experience: formData.businessExperience,
        investment_range: formData.investmentCapacity,
        message: combinedMessage,
        profile_image: formData.profileImage || undefined
      };

      console.log('[v0] Submitting franchise form with data:', {
        ...payload,
        profile_image: payload.profile_image ? 'File present' : 'No file'
      });

      await submitFranchiseCreateForm(payload);

      setSubmitted(true);
      setFormData({
        fullName: '',
        howYouHeard: '',
        email: '',
        phone: '',
        location: '',
        businessExperience: '',
        investmentCapacity: '',
        notes: '',
        profileImage: null
      });

      setTimeout(() => setSubmitted(false), 4000);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to submit form. Please try again.';
      console.error('[v0] Franchise form submission error:', errorMessage);
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="w-full bg-white">
      <Header />
      <BreadcrumbHeader title="Franchise Opportunity" subtitle="Grow Your Business with The Red Box" />
      <div className="pt-24 pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          {/* Header */}
          <div className="text-center mb-16 opacity-0" style={{ animation: 'slideInUp 0.8s ease-out forwards' }}>
            <p className="text-red-600 text-sm font-semibold mb-4">FRANCHISE OPPORTUNITY</p>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              Grow Your Business with The Red Box
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Join our rapidly expanding restaurant group and be part of a successful, proven business model
            </p>
          </div>



          {/* Form Section */}
          <div className="opacity-0 mb-20" style={{ animation: 'slideInUp 0.8s ease-out forwards', animationDelay: '0.2s' }}>
            <div className="max-w-2xl mx-auto">
              <div className="bg-gray-50 rounded-2xl p-8 shadow-lg border border-gray-200">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Franchise Application Form</h2>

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
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">
                        Full Name *
                      </label>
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
                      {/* Email */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">
                          Email *
                        </label>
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

                      {/* Phone */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">
                          Phone *
                        </label>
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

                    {/* Location */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">
                        Preferred Location *
                      </label>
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
                      {/* Business Experience */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">
                          Business Experience *
                        </label>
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

                      {/* Investment Capacity */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">
                          Investment Capacity *
                        </label>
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

                    {/* How Did You Hear About Us */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">
                        How Did You Come Across Redbox? *
                      </label>
                      <select
                        name="howYouHeard"
                        value={formData.howYouHeard}
                        onChange={handleChange}
                        required
                        disabled={loading}
                        className="w-full px-4 py-3 border border-gray-300 bg-white text-gray-900 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition disabled:bg-gray-100 disabled:cursor-not-allowed"
                      >
                        <option value="">Select how you heard about us</option>
                        <option value="website">Website</option>
                        <option value="social_media">Social Media</option>
                        <option value="referral">Referral</option>
                        <option value="advertisement">Advertisement</option>
                        <option value="news_media">News/Media</option>
                        <option value="word_of_mouth">Word of Mouth</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    {/* Profile Image */}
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

                    {/* Notes */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">
                        Additional Information *
                      </label>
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

                    {/* Submit Button */}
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
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
