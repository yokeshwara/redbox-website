'use client';

import Link from 'next/link';
import { Mail, MapPin, Briefcase, Clock } from 'lucide-react';
import { Header } from '@/components/header';
import { BreadcrumbHeader } from '@/components/breadcrumb-header';
import { Footer } from '@/components/footer';
import { useState } from 'react';

export default function CareersPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
    message: '',
  });

  const jobs = [
    {
      title: 'Kitchen Manager',
      location: 'Chennai',
      type: 'Full-time',
      description: 'Lead our kitchen team, ensure quality standards, and manage food preparation operations.',
    },
    {
      title: 'Delivery Executive',
      location: 'Multiple Locations',
      type: 'Full-time',
      description: 'Deliver delicious food orders promptly and professionally to our valued customers.',
    },
    {
      title: 'Front Desk Executive',
      location: 'Bangalore',
      type: 'Full-time',
      description: 'Greet customers, manage reservations, and ensure exceptional customer service.',
    },
    {
      title: 'Chef',
      location: 'Vizag',
      type: 'Full-time',
      description: 'Prepare authentic Indo-Chinese dishes with precision and creativity.',
    },
    {
      title: 'Cashier',
      location: 'Pondicherry',
      type: 'Part-time',
      description: 'Handle transactions and maintain accurate billing records.',
    },
    {
      title: 'Social Media Executive',
      location: 'Remote',
      type: 'Full-time',
      description: 'Create engaging content and manage our social media presence.',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', phone: '', position: '', experience: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      <Header />
      <main className="w-full bg-white">
        {/* Breadcrumb Header */}
        <BreadcrumbHeader 
          title="Join the Redbox Family"
          subtitle="Be part of a dynamic team passionate about serving delicious Indo-Chinese cuisine with excellence and innovation."
        />

        {/* Why Join Us Section */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-white to-red-50">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Why Join Redbox?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition">
                <h3 className="text-xl font-bold mb-4 text-red-600">Competitive Compensation</h3>
                <p className="text-gray-700">We offer competitive salaries, performance bonuses, and attractive benefits packages.</p>
              </div>
              <div className="bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition">
                <h3 className="text-xl font-bold mb-4 text-red-600">Growth Opportunities</h3>
                <p className="text-gray-700">Grow your career with us through training programs, skill development, and career advancement.</p>
              </div>
              <div className="bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition">
                <h3 className="text-xl font-bold mb-4 text-red-600">Team Culture</h3>
                <p className="text-gray-700">Work in a vibrant, inclusive environment where teamwork and excellence are celebrated.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Open Positions */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Open Positions</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {jobs.map((job, idx) => (
                <div key={idx} className="bg-gray-50 border border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{job.title}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <MapPin size={16} />
                          {job.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Briefcase size={16} />
                          {job.type}
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4">{job.description}</p>
                  <button className="bg-red-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-red-700 transition">
                    Apply Now
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Application Form */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-3xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-black">Apply with Redbox</h2>
            <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-lg p-8 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-black">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-black placeholder-gray-400 focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-200 transition"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-black">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-black placeholder-gray-400 focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-200 transition"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-black">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-black placeholder-gray-400 focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-200 transition"
                    placeholder="+91 XXXXXXXXXX"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-black">Position Interested *</label>
                  <select
                    name="position"
                    value={formData.position}
                    onChange={handleChange}
                    required
                    className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-black focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-200 transition"
                  >
                    <option value="">Select a position</option>
                    {jobs.map((job) => (
                      <option key={job.title} value={job.title}>
                        {job.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-black">Department *</label>
                  <select
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    required
                    className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-black focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-200 transition"
                  >
                    <option value="">Select department</option>
                    <option value="kitchen">Kitchen & Culinary</option>
                    <option value="delivery">Delivery & Logistics</option>
                    <option value="customer-service">Customer Service</option>
                    <option value="management">Management</option>
                    <option value="it">IT & Technology</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-black">Years of Experience *</label>
                  <select
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    required
                    className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-black focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-200 transition"
                  >
                    <option value="">Select experience level</option>
                    <option value="fresher">Fresher</option>
                    <option value="0-2">0-2 years</option>
                    <option value="2-5">2-5 years</option>
                    <option value="5-10">5-10 years</option>
                    <option value="10+">10+ years</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-black">Tell us about yourself</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-black placeholder-gray-400 focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-200 transition resize-none"
                  rows={5}
                  placeholder="Share your skills, achievements, and why you'd be a great fit for the Redbox team..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-red-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-red-700 transition"
              >
                Submit Application
              </button>
            </form>
          </div>
        </section>

        {/* Contact Info */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Get In Touch</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <Mail className="w-12 h-12 text-red-600 mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-2">Email</h3>
                <a href="mailto:careers@theredbox.in" className="text-gray-600 hover:text-red-600 transition">
                  careers@theredbox.in
                </a>
              </div>
              <div className="text-center">
                <Briefcase className="w-12 h-12 text-red-600 mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-2">Phone</h3>
                <a href="tel:+919876543210" className="text-gray-600 hover:text-red-600 transition">
                  +91 98765 43210
                </a>
              </div>
              <div className="text-center">
                <MapPin className="w-12 h-12 text-red-600 mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-2">Address</h3>
                <p className="text-gray-600">
                  Red Box, 1st Floor, 4517 Washington Ave, Chennai, Tamil Nadu 600001
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
