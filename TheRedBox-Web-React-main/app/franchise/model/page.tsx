'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { BreadcrumbHeader } from '@/components/breadcrumb-header';
import { Footer } from '@/components/footer';
import { CheckCircle, Send } from 'lucide-react';

export default function FranchiseModelPage() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    businessExperience: '',
    investmentRange: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    await new Promise(resolve => setTimeout(resolve, 1500));

    setSubmitted(true);
    setLoading(false);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      city: '',
      businessExperience: '',
      investmentRange: '',
      message: ''
    });

    setTimeout(() => {
      setSubmitted(false);
      setShowForm(false);
    }, 4000);
  };

  return (
    <main className="w-full bg-white">
      <Header />
      <BreadcrumbHeader title="Franchise Model" subtitle="Understand Our Business Opportunity" />

      <div className="pt-24 pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">

          {!showForm ? (
            <>
              {/* Main Content */}

            </>
          ) : (
            <>
              {/* Form Section */}
              <div className="max-w-2xl mx-auto">
                <div className="bg-gray-50 rounded-2xl p-8 shadow-lg border border-gray-200">
                  <button
                    onClick={() => setShowForm(false)}
                    className="text-gray-500 hover:text-gray-700 mb-4"
                  >
                    ← Back to Model
                  </button>

                  <h2 className="text-3xl font-bold text-gray-900 mb-6">Franchise Enquiry Form</h2>

                  {submitted ? (
                    <div className="bg-green-50 border border-green-300 rounded-xl p-8 text-center animate-fade-in-up">
                      <CheckCircle size={48} className="text-green-600 mx-auto mb-4" />
                      <h3 className="text-2xl font-bold text-green-900 mb-2">Thank You!</h3>
                      <p className="text-green-800 mb-4">
                        We've received your franchise inquiry. Our team will contact you within 48 hours.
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
                          className="w-full px-4 py-3 border border-gray-300 bg-white text-gray-900 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition"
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
                            className="w-full px-4 py-3 border border-gray-300 bg-white text-gray-900 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition"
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
                            className="w-full px-4 py-3 border border-gray-300 bg-white text-gray-900 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition"
                            placeholder="+91 (123) 456-7890"
                          />
                        </div>
                      </div>

                      {/* City */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">
                          Preferred City *
                        </label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 bg-white text-gray-900 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition"
                          placeholder="City name"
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
                            className="w-full px-4 py-3 border border-gray-300 bg-white text-gray-900 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition"
                          >
                            <option value="">Select experience</option>
                            <option value="0-5">0-5 years</option>
                            <option value="5-10">5-10 years</option>
                            <option value="10-15">10-15 years</option>
                            <option value="15+">15+ years</option>
                          </select>
                        </div>

                        {/* Investment Range */}
                        <div>
                          <label className="block text-sm font-semibold text-gray-900 mb-2">
                            Investment Range *
                          </label>
                          <select
                            name="investmentRange"
                            value={formData.investmentRange}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 bg-white text-gray-900 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition"
                          >
                            <option value="">Select range</option>
                            <option value="15-25">₹15-25 Lakhs</option>
                            <option value="25-35">₹25-35 Lakhs</option>
                            <option value="35-50">₹35-50 Lakhs</option>
                            <option value="50+">₹50+ Lakhs</option>
                          </select>
                        </div>
                      </div>

                      {/* Message */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">
                          Additional Information
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows={4}
                          className="w-full px-4 py-3 border border-gray-300 bg-white text-gray-900 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition resize-none"
                          placeholder="Tell us about yourself and why you're interested in franchising..."
                        />
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition flex items-center justify-center gap-2 disabled:bg-gray-400"
                      >
                        {loading ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send size={18} />
                            Submit Enquiry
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
