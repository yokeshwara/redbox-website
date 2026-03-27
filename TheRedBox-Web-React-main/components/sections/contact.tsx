'use client';

import { useState, useEffect, useRef } from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Linkedin } from 'lucide-react';

export function ContactSection() {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    interest: '',
  });

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('[data-animate]').forEach((el, idx) => {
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', phone: '', city: '', interest: '' });
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12" ref={sectionRef}>
          {/* Contact Form */}
          <div data-animate className="opacity-0">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Get in Touch</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-red-600 font-semibold mb-3">Full Name*</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Full Name"
                  className="w-full px-6 py-3 bg-white border-2 border-red-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                  required
                />
              </div>

              <div>
                <label className="block text-red-600 font-semibold mb-3">Email Address*</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  className="w-full px-6 py-3 bg-white border-2 border-red-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                  required
                />
              </div>

              <div>
                <label className="block text-red-600 font-semibold mb-3">Phone Number*</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  className="w-full px-6 py-3 bg-white border-2 border-red-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                  required
                />
              </div>

              <div>
                <label className="block text-red-600 font-semibold mb-3">City/Location*</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Your City or Location"
                  className="w-full px-6 py-3 bg-white border-2 border-red-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                  required
                />
              </div>

              <div>
                <label className="block text-red-600 font-semibold mb-3">Tell Us About Your Interest*</label>
                <textarea
                  name="interest"
                  value={formData.interest}
                  onChange={handleChange}
                  placeholder="Share your background, experience, and why you want to join The Red Box family."
                  rows={4}
                  className="w-full px-6 py-3 bg-white border-2 border-red-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                  required
                />
              </div>

              <button
                type="submit"
                className="bg-red-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-red-700 transition flex items-center gap-2 w-full md:w-auto justify-center"
              >
                Submit
                <span className="bg-white text-red-600 w-8 h-8 rounded-full flex items-center justify-center font-bold">
                  →
                </span>
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div data-animate className="bg-red-600 text-white rounded-3xl p-8 md:p-12 opacity-0">
            <h3 className="text-2xl font-bold mb-8">Contact Information</h3>

            {/* Address */}
            <div className="mb-8">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-white flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-lg mb-2">Our Location</p>
                  <p className="text-red-50">
                    Red Box, 1st Floor, 4517 Washington Ave, Chennai, Tamil Nadu 600001
                  </p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="mb-8">
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-white flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-lg mb-2">Phone</p>
                  <p className="text-red-50">+91 98765 43210</p>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="mb-8">
              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-white flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-lg mb-2">Email</p>
                  <p className="text-red-50">contact@theredbox.in</p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="mb-8">
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-white flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-lg mb-2">Hours Of Operation</p>
                  <p className="text-red-50 mb-2">Monday - Friday: 11:00 AM - 10:00 PM</p>
                  <p className="text-red-50">Saturday - Sunday: 09:00 AM - 11:00 PM</p>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="pt-8 border-t border-red-500">
              <p className="font-semibold text-lg mb-4">Stay Connected</p>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="bg-white text-red-600 hover:bg-red-50 p-3 rounded-full transition"
                  aria-label="Facebook"
                >
                  <Facebook size={20} />
                </a>
                <a
                  href="#"
                  className="bg-white text-red-600 hover:bg-red-50 p-3 rounded-full transition"
                  aria-label="Instagram"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="#"
                  className="bg-white text-red-600 hover:bg-red-50 p-3 rounded-full transition"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
