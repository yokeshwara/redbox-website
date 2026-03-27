'use client';

import { useState } from 'react';
import { CheckCircle, AlertCircle, Loader } from 'lucide-react';
import { submitCareerForm } from '@/lib/franchise-api';
import type { CareerFormData } from '@/lib/franchise-api';

export function JoinFamilySection() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const payload: CareerFormData = {
        full_name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        city: formData.city,
        message: formData.message
      };

      console.log('[v0] Submitting career form with data:', payload);
      await submitCareerForm(payload);

      setSubmitted(true);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        city: '',
        message: ''
      });

      setTimeout(() => setSubmitted(false), 4000);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to submit form. Please try again.';
      console.error('[v0] Career form error:', errorMessage);
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full py-20 md:py-32 bg-white rounded-t-3xl">
      <div className="max-w-6xl mx-auto px-6">
        {/* Title */}
        <div className="text-center mb-12">
          <p className="text-red-600 text-sm font-semibold mb-4">BECOME A FRANCHISE PARTNER</p>
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
            Join The Red Box Family
          </h2>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto mb-8">
            Interested in bringing The Red Box experience to your city? Partner with us and become a franchise owner. Enjoy comprehensive support, proven business systems, and a brand loved by thousands.
          </p>
        </div>

        {/* Form and Info Grid */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left - Form */}
          <div>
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
              <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center animate-fade-in-up">
                <CheckCircle size={48} className="text-green-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-green-900 mb-2">Thank You!</h3>
                <p className="text-green-700">We've received your interest and will contact you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-gray-900 font-semibold mb-2">Your Name*</label>
                  <input 
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    placeholder="Ex. John Dev"
                    className="w-full bg-red-50 rounded-lg px-4 py-3 text-gray-700 placeholder-gray-500 border border-red-200 focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100 transition"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-gray-900 font-semibold mb-2">Email Address*</label>
                  <input 
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="example@gmail.com"
                    className="w-full bg-red-50 rounded-lg px-4 py-3 text-gray-700 placeholder-gray-500 border border-red-200 focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100 transition"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-gray-900 font-semibold mb-2">Phone Number*</label>
                  <input 
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="Phone Number"
                    className="w-full bg-red-50 rounded-lg px-4 py-3 text-gray-700 placeholder-gray-500 border border-red-200 focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100 transition"
                  />
                </div>

                {/* City */}
                <div>
                  <label className="block text-gray-900 font-semibold mb-2">City/Location*</label>
                  <input 
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    placeholder="Your City or Location"
                    className="w-full bg-red-50 rounded-lg px-4 py-3 text-gray-700 placeholder-gray-500 border border-red-200 focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100 transition"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-gray-900 font-semibold mb-2">Tell Us About Your Interest*</label>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Share your background, experience, and why you want to join The Red Box family."
                    className="w-full bg-red-50 rounded-lg px-4 py-3 text-gray-700 placeholder-gray-500 border border-red-200 h-24 resize-none focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100 transition"
                  />
                </div>

                {/* Submit */}
                <button 
                  type="submit"
                  disabled={loading}
                  className="bg-red-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-red-700 transition flex items-center gap-2 disabled:bg-gray-400 disabled:cursor-not-allowed w-full justify-center"
                >
                  {loading ? (
                    <>
                      <Loader size={18} className="animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right - Contact Info */}
          <div className="bg-red-50 rounded-2xl p-8 text-gray-900 border border-red-200">
            <p className="text-gray-700 mb-8">
              Have a question, need a reservation, or want to plan a private event? Reach out - we're here to help!
            </p>

            <div className="space-y-8">
              {/* Address */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">Our Address</h3>
                <p className="text-gray-700">
                  Red Box, 1st Floor, 4517 Washington Ave, Chennai, Tamil Nadu 600001
                </p>
              </div>

              {/* Contact Info */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Contact Information</h3>
                <div className="space-y-2">
                  <p className="text-gray-700">Phone: +91 98765 43210</p>
                  <p className="text-gray-700">Email: contact@theredbox.in</p>
                </div>
              </div>

              {/* Quick Benefits */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Why Join Us?</h3>
                <ul className="space-y-3">
                  <li className="flex gap-3">
                    <CheckCircle size={20} className="text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">Proven business model</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle size={20} className="text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">Comprehensive support</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle size={20} className="text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">Strong brand presence</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
