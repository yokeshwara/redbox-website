'use client';

import { useState, useEffect } from 'react';
import { Header } from '@/components/header';
import { BreadcrumbHeader } from '@/components/breadcrumb-header';
import { Footer } from '@/components/footer';
import { API_BASE_URL } from '@/lib/api-config';
import { Calendar, Clock, Users, MapPin, AlertCircle, CheckCircle2, Loader } from 'lucide-react';

type Step = 'branch' | 'date-time' | 'guests' | 'details' | 'confirmation';

interface ReservationData {
  name: string;
  email: string;
  phone: string;
  branch: string;
  guests: number;
  reservation_datetime: string;
}

const timeSlots = [
  '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM',
  '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM'
];

const occasions = ['Birthday', 'Anniversary', 'Business Meeting', 'Family Gathering', 'Celebration', 'Other'];

export default function ReservationPage() {
  const [step, setStep] = useState<Step>('branch');
  const [branches, setBranches] = useState<any[]>([]);
  const [loadingBranches, setLoadingBranches] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  
  const [reservation, setReservation] = useState<Partial<ReservationData>>({
    guests: 4,
    branch: ''
  });

  // Fetch branches from events API
  useEffect(() => {
    const fetchBranches = async () => {
      try {
        setLoadingBranches(true);
        console.log('[v0] Fetching branches from:', `${API_BASE_URL}/api/events/public/`);
        const response = await fetch(`${API_BASE_URL}/api/events/public/`);
        if (!response.ok) throw new Error('Failed to fetch branches');
        const data = await response.json();
        console.log('[v0] Branches data:', data);
        setBranches(data.branches || data.data || data.results || []);
      } catch (err) {
        console.error('[v0] Error fetching branches:', err);
        setError('Failed to load branches. Please try again.');
      } finally {
        setLoadingBranches(false);
      }
    };
    fetchBranches();
  }, []);

  const handleBranchSelect = (branchId: string) => {
    const selectedBranch = branches.find(b => b.id === branchId);
    setReservation(prev => ({ ...prev, branch: branchId }));
    setStep('date-time');
  };

  const handleDateTimeSubmit = () => {
    if (reservation.date && reservation.time) {
      setStep('guests');
    }
  };

  const handleGuestsSubmit = () => {
    if (reservation.guests && reservation.guests > 0) {
      setStep('details');
    }
  };

  const handleDetailsSubmit = () => {
    if (reservation.name && reservation.email && reservation.phone) {
      submitReservation();
    }
  };

  const submitReservation = async () => {
    try {
      setLoading(true);
      setError('');

      // Combine date and time into datetime format
      const [hours, minutes] = reservation.time?.match(/\d+/g) || ['19', '00'];
      const isPM = reservation.time?.includes('PM');
      const hour24 = isPM && parseInt(hours) !== 12 
        ? parseInt(hours) + 12 
        : parseInt(hours) === 12 && !isPM 
          ? 0 
          : parseInt(hours);

      const reservationDateTime = `${reservation.date}T${String(hour24).padStart(2, '0')}:${minutes}`;

      const payload: ReservationData = {
        name: reservation.name || '',
        email: reservation.email || '',
        phone: reservation.phone || '',
        branch: reservation.branch || '',
        guests: reservation.guests || 4,
        reservation_datetime: reservationDateTime
      };

      console.log('[v0] Submitting reservation to:', `${API_BASE_URL}/api/events/public/book`);
      const response = await fetch(`${API_BASE_URL}/api/events/public/book`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error('Failed to submit reservation');
      }

      const responseData = await response.json();
      console.log('[v0] Reservation response:', responseData);
      setSuccessMessage('Reservation confirmed successfully!');
      setStep('confirmation');
    } catch (err) {
      console.error('Submission error:', err);
      setError('Failed to submit reservation. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getProgressBar = () => {
    const steps: Step[] = ['branch', 'date-time', 'guests', 'details', 'confirmation'];
    const currentIndex = steps.indexOf(step);
    return ((currentIndex + 1) / steps.length) * 100;
  };

  return (
    <main className="w-full bg-white">
      <Header />
      <BreadcrumbHeader
        title="Make a Reservation"
        subtitle="Book Your Perfect Dining Experience"
      />

      {/* Banner Section */}
      <div className="relative h-96 md:h-[500px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=500&fit=crop"
          alt="Reservation Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-red-900/60 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Reserve Your Table</h1>
            <p className="text-lg md:text-xl text-gray-200">Secure Your Perfect Dining Experience</p>
          </div>
        </div>
      </div>

      <div className="py-12 md:py-24 px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-12">
            <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
              <div
                className="bg-red-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${getProgressBar()}%` }}
              />
            </div>
            <p className="text-sm text-gray-600 text-center">
              Step {['branch', 'date-time', 'guests', 'details', 'confirmation'].indexOf(step) + 1} of 5
            </p>
          </div>

          {/* Step 1: Branch Selection */}
          {step === 'branch' && (
            <div className="animate-fade-in-up">
              <h2 className="text-2xl md:text-3xl font-bold mb-2 text-gray-900">Select a Branch</h2>
              <p className="text-gray-600 mb-8">Choose your preferred dining location</p>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex gap-3 mb-8">
                  <AlertCircle size={20} className="text-red-600 flex-shrink-0" />
                  <p className="text-red-800">{error}</p>
                </div>
              )}

              {loadingBranches ? (
                <div className="flex items-center justify-center py-12">
                  <Loader size={32} className="text-red-600 animate-spin" />
                </div>
              ) : branches.length === 0 ? (
                <p className="text-gray-600 text-center py-8">No branches available</p>
              ) : (
                <div className="grid gap-4 md:gap-6">
                  {branches.map((branch) => (
                    <button
                      key={branch.id}
                      onClick={() => handleBranchSelect(branch.id)}
                      className="card-premium text-left transition-all cursor-pointer hover-scale"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-gray-900 mb-1">{branch.name}</h3>
                          <div className="flex items-center gap-2 text-gray-600">
                            <MapPin size={16} />
                            <span className="text-sm">{branch.address || 'Location'}</span>
                          </div>
                        </div>
                        <span className="badge-premium-green">Available</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Step 2: Date & Time Selection */}
          {step === 'date-time' && (
            <div className="animate-fade-in-up">
              <h2 className="text-2xl md:text-3xl font-bold mb-2 text-gray-900">Select Date & Time</h2>
              <p className="text-gray-600 mb-8">Choose when you'd like to dine</p>

              <div className="space-y-6">
                {/* Date Input */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-3">Date</label>
                  <input
                    type="date"
                    value={reservation.date || ''}
                    onChange={(e) => setReservation(prev => ({ ...prev, date: e.target.value }))}
                    min={new Date().toISOString().split('T')[0]}
                    className="input-premium w-full"
                  />
                </div>

                {/* Time Selection */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-3">Time</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        onClick={() => setReservation(prev => ({ ...prev, time: slot }))}
                        className={`p-3 rounded-lg border-2 font-semibold transition-all ${
                          reservation.time === slot
                            ? 'border-red-600 bg-red-50 text-red-600'
                            : 'border-gray-200 text-gray-900 hover:border-red-600'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-6">
                  <button
                    onClick={() => setStep('branch')}
                    className="btn-premium-outline flex-1"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleDateTimeSubmit}
                    disabled={!reservation.date || !reservation.time}
                    className="btn-premium-primary flex-1 disabled:opacity-50"
                  >
                    Continue
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Guest Count */}
          {step === 'guests' && (
            <div className="animate-fade-in-up">
              <h2 className="text-2xl md:text-3xl font-bold mb-2 text-gray-900">Number of Guests</h2>
              <p className="text-gray-600 mb-8">How many people will be dining?</p>

              <div className="space-y-6">
                {/* Guest Counter */}
                <div className="card-premium">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold text-gray-900">Total Guests</span>
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => setReservation(prev => ({
                          ...prev,
                          guests: Math.max(1, (prev.guests || 2) - 1)
                        }))}
                        className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-red-600 transition"
                      >
                        −
                      </button>
                      <span className="text-3xl font-bold text-red-600 min-w-12 text-center">
                        {reservation.guests}
                      </span>
                      <button
                        onClick={() => setReservation(prev => ({
                          ...prev,
                          guests: (prev.guests || 2) + 1
                        }))}
                        className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-red-600 transition"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Special Occasion */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-3">Special Occasion</label>
                  <select
                    value={reservation.occasion || ''}
                    onChange={(e) => setReservation(prev => ({ ...prev, occasion: e.target.value }))}
                    className="input-premium w-full"
                  >
                    <option value="">Select an occasion (optional)</option>
                    {occasions.map((occ) => (
                      <option key={occ} value={occ}>{occ}</option>
                    ))}
                  </select>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-6">
                  <button
                    onClick={() => setStep('date-time')}
                    className="btn-premium-outline flex-1"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleGuestsSubmit}
                    className="btn-premium-primary flex-1"
                  >
                    Continue
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Guest Details */}
          {step === 'details' && (
            <div className="animate-fade-in-up">
              <h2 className="text-2xl md:text-3xl font-bold mb-2 text-gray-900">Your Details</h2>
              <p className="text-gray-600 mb-8">Help us confirm your reservation</p>

              <div className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Full Name *</label>
                  <input
                    type="text"
                    value={reservation.name || ''}
                    onChange={(e) => setReservation(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Your full name"
                    className="input-premium w-full"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Email Address *</label>
                  <input
                    type="email"
                    value={reservation.email || ''}
                    onChange={(e) => setReservation(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="your.email@example.com"
                    className="input-premium w-full"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    value={reservation.phone || ''}
                    onChange={(e) => setReservation(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="+91 XXXXX XXXXX"
                    className="input-premium w-full"
                  />
                </div>

                {/* Special Requests */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Special Requests</label>
                  <textarea
                    value={reservation.specialRequests || ''}
                    onChange={(e) => setReservation(prev => ({ ...prev, specialRequests: e.target.value }))}
                    placeholder="Any special dietary requirements, allergies, or preferences?"
                    className="textarea-premium w-full resize-none h-24"
                  />
                </div>

                {/* Info Alert */}
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex gap-3">
                  <AlertCircle size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-blue-900 mb-1">Confirmation Required</p>
                    <p className="text-sm text-blue-800">We'll send a confirmation email and SMS to your provided details.</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-6">
                  <button
                    onClick={() => setStep('guests')}
                    className="btn-premium-outline flex-1"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleDetailsSubmit}
                    disabled={!reservation.name || !reservation.email || !reservation.phone}
                    className="btn-premium-primary flex-1 disabled:opacity-50"
                  >
                    Review Booking
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Confirmation */}
          {step === 'confirmation' && (
            <div className="animate-fade-in-up">
              <div className="text-center mb-8">
                <CheckCircle2 size={64} className="text-green-600 mx-auto mb-4" />
                <h2 className="text-2xl md:text-3xl font-bold mb-2 text-gray-900">Booking Confirmed!</h2>
                <p className="text-gray-600">Your reservation has been confirmed</p>
              </div>

              {successMessage && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-8">
                  <p className="text-green-800 font-semibold">{successMessage}</p>
                </div>
              )}

              <div className="card-premium-lg mb-8">
                <div className="space-y-4">
                  <div className="flex justify-between items-start border-b border-gray-200 pb-4">
                    <span className="text-gray-600">Name</span>
                    <span className="font-semibold text-gray-900">{reservation.name}</span>
                  </div>
                  <div className="flex justify-between items-start border-b border-gray-200 pb-4">
                    <span className="text-gray-600">Email</span>
                    <span className="font-semibold text-gray-900">{reservation.email}</span>
                  </div>
                  <div className="flex justify-between items-start border-b border-gray-200 pb-4">
                    <span className="text-gray-600">Phone</span>
                    <span className="font-semibold text-gray-900">{reservation.phone}</span>
                  </div>
                  <div className="flex justify-between items-start border-b border-gray-200 pb-4">
                    <span className="text-gray-600">Branch</span>
                    <span className="font-semibold text-gray-900">{reservation.branch}</span>
                  </div>
                  <div className="flex justify-between items-start border-b border-gray-200 pb-4">
                    <span className="text-gray-600">Date & Time</span>
                    <span className="font-semibold text-gray-900">{reservation.date} at {reservation.time}</span>
                  </div>
                  <div className="flex justify-between items-start pt-2">
                    <span className="text-gray-600">Guests</span>
                    <span className="font-semibold text-gray-900">{reservation.guests} {reservation.guests === 1 ? 'person' : 'people'}</span>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col md:flex-row gap-4">
                <button
                  onClick={() => {
                    setStep('branch');
                    setReservation({ guests: 4, branch: '' });
                    setSuccessMessage('');
                  }}
                  className="btn-premium-outline flex-1"
                >
                  Make Another Reservation
                </button>
                <a href="/" className="btn-premium-primary flex-1 text-center">
                  Back to Home
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
}
