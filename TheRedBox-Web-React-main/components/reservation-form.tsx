'use client';

import { useState } from 'react';
import { Calendar, Clock, Users, MapPin, Phone, Mail, FileText } from 'lucide-react';

export function ReservationForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    branch: '',
    date: '',
    time: '',
    guestCount: 2,
    occasion: '',
    specialRequests: '',
    name: '',
    email: '',
    phone: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNextStep = () => {
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    setSubmitted(true);
    console.log('Reservation submitted:', formData);
  };

  if (submitted) {
    return (
      <div className="card-premium-lg max-w-md mx-auto text-center">
        <div className="text-5xl mb-4">✓</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Reservation Confirmed!</h2>
        <p className="text-gray-700 mb-6">
          We've sent a confirmation email to <strong>{formData.email}</strong>
        </p>
        <div className="bg-gray-50 rounded-xl p-4 mb-6 text-left">
          <p className="text-sm font-semibold text-gray-900 mb-3">Reservation Details:</p>
          <div className="space-y-2 text-sm text-gray-700">
            <div className="flex justify-between"><span>Branch:</span><strong>{formData.branch}</strong></div>
            <div className="flex justify-between"><span>Date:</span><strong>{formData.date}</strong></div>
            <div className="flex justify-between"><span>Time:</span><strong>{formData.time}</strong></div>
            <div className="flex justify-between"><span>Guests:</span><strong>{formData.guestCount}</strong></div>
          </div>
        </div>
        <button
          onClick={() => {
            setSubmitted(false);
            setStep(1);
            setFormData({
              branch: '',
              date: '',
              time: '',
              guestCount: 2,
              occasion: '',
              specialRequests: '',
              name: '',
              email: '',
              phone: ''
            });
          }}
          className="btn-premium-primary w-full"
        >
          Make Another Reservation
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {[1, 2, 3].map((num) => (
            <div key={num} className="flex flex-col items-center flex-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-smooth ${
                  step >= num
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                {num}
              </div>
              <p className="text-xs text-gray-600 mt-2">
                {num === 1 ? 'Branch & Date' : num === 2 ? 'Time & Guests' : 'Details'}
              </p>
            </div>
          ))}
        </div>
        <div className="w-full bg-gray-200 h-1 rounded-full overflow-hidden">
          <div
            className="h-full bg-red-600 transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="card-premium-lg">
        {/* Step 1: Branch & Date */}
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Select Branch & Date</h2>

            <div className="form-group">
              <label className="form-label flex items-center gap-2">
                <MapPin size={18} className="text-red-600" />
                Branch Location *
              </label>
              <select
                name="branch"
                value={formData.branch}
                onChange={handleChange}
                required
                className="input-premium"
              >
                <option value="">Choose a branch</option>
                <option value="Chennai - Main">Chennai - Main Branch</option>
                <option value="Chennai - South">Chennai - South Branch</option>
                <option value="Bangalore - Downtown">Bangalore - Downtown</option>
                <option value="Bangalore - Marina">Bangalore - Marina</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label flex items-center gap-2">
                <Calendar size={18} className="text-red-600" />
                Reservation Date *
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                min={new Date().toISOString().split('T')[0]}
                className="input-premium"
              />
            </div>
          </div>
        )}

        {/* Step 2: Time & Guests */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Select Time & Guests</h2>

            <div className="form-group">
              <label className="form-label flex items-center gap-2">
                <Clock size={18} className="text-red-600" />
                Reservation Time *
              </label>
              <select
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
                className="input-premium"
              >
                <option value="">Choose time slot</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="11:30 AM">11:30 AM</option>
                <option value="12:00 PM">12:00 PM</option>
                <option value="12:30 PM">12:30 PM</option>
                <option value="6:00 PM">6:00 PM</option>
                <option value="6:30 PM">6:30 PM</option>
                <option value="7:00 PM">7:00 PM</option>
                <option value="7:30 PM">7:30 PM</option>
                <option value="8:00 PM">8:00 PM</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label flex items-center gap-2">
                <Users size={18} className="text-red-600" />
                Number of Guests *
              </label>
              <input
                type="number"
                name="guestCount"
                value={formData.guestCount}
                onChange={handleChange}
                min="1"
                max="12"
                required
                className="input-premium"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Occasion (Optional)</label>
              <select
                name="occasion"
                value={formData.occasion}
                onChange={handleChange}
                className="input-premium"
              >
                <option value="">No special occasion</option>
                <option value="Birthday">Birthday</option>
                <option value="Anniversary">Anniversary</option>
                <option value="Corporate Event">Corporate Event</option>
                <option value="Family Gathering">Family Gathering</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
        )}

        {/* Step 3: Contact Details */}
        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Your Contact Details</h2>

            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                required
                className="input-premium"
              />
            </div>

            <div className="form-group">
              <label className="form-label flex items-center gap-2">
                <Mail size={18} className="text-red-600" />
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                required
                className="input-premium"
              />
            </div>

            <div className="form-group">
              <label className="form-label flex items-center gap-2">
                <Phone size={18} className="text-red-600" />
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                required
                className="input-premium"
              />
            </div>

            <div className="form-group">
              <label className="form-label flex items-center gap-2">
                <FileText size={18} className="text-red-600" />
                Special Requests (Optional)
              </label>
              <textarea
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleChange}
                placeholder="Any dietary restrictions, preferences, or special requests?"
                rows={4}
                className="textarea-premium"
              />
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex gap-4 mt-8 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={handlePrevStep}
            disabled={step === 1}
            className="btn-premium-outline flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Back
          </button>

          {step < 3 ? (
            <button
              type="button"
              onClick={handleNextStep}
              className="btn-premium-primary flex-1"
            >
              Next
            </button>
          ) : (
            <button
              type="submit"
              className="btn-premium-primary flex-1"
            >
              Confirm Reservation
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
