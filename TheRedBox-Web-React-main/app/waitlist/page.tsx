'use client';

import { Header } from '@/components/header';
import { BreadcrumbHeader } from '@/components/breadcrumb-header';
import { Footer } from '@/components/footer';
import { Clock, Users, MapPin, Smartphone, Bell, Award } from 'lucide-react';
import { useState } from 'react';

const features = [
  {
    icon: <Smartphone size={32} />,
    title: 'No Paper Waitlists',
    description: 'Join the waitlist digitally through our app. Get a confirmation number instantly.'
  },
  {
    icon: <Clock size={32} />,
    title: 'Real-time Updates',
    description: 'Get SMS and in-app notifications showing your position in queue and estimated wait time.'
  },
  {
    icon: <Users size={32} />,
    title: 'Smart Algorithms',
    description: 'Our system predicts seating availability and calculates accurate wait times.'
  },
  {
    icon: <Bell size={32} />,
    title: 'Table Ready Alert',
    description: 'Receive instant notification when your table is ready. No need to keep checking.'
  },
  {
    icon: <MapPin size={32} />,
    title: 'Go About Your Business',
    description: 'Stay in the area but do other things. Visit nearby shops while you wait.'
  },
  {
    icon: <Award size={32} />,
    title: 'Loyalty Rewards',
    description: 'Earn bonus points for using our waitlist system. Special perks for frequent waiters.'
  }
];

const sampleWaitlist = [
  { position: 1, partySize: 4, estimatedWait: '10 mins', status: 'Called' },
  { position: 2, partySize: 2, estimatedWait: '20 mins', status: 'Waiting' },
  { position: 3, partySize: 6, estimatedWait: '35 mins', status: 'Waiting' },
  { position: 4, partySize: 3, estimatedWait: '45 mins', status: 'Waiting' },
];

export default function WaitlistPage() {
  const [joinedWaitlist, setJoinedWaitlist] = useState(false);
  const [waitlistData, setWaitlistData] = useState({
    name: '',
    phone: '',
    partySize: 2,
    branch: '',
    preferences: ''
  });
  const [userPosition, setUserPosition] = useState<number | null>(null);

  const handleJoinWaitlist = (e: any) => {
    e.preventDefault();
    if (waitlistData.name && waitlistData.phone && waitlistData.branch) {
      setJoinedWaitlist(true);
      setUserPosition(Math.floor(Math.random() * 8) + 2);
    }
  };

  if (joinedWaitlist && userPosition) {
    const estimatedMinutes = userPosition * 15;
    return (
      <main className="w-full bg-white">
        <Header />
        <BreadcrumbHeader
          title="Smart Waitlist"
          subtitle={`Your Position: #${userPosition}`}
        />

        <div className="py-12 md:py-24 px-4 md:px-6">
          <div className="max-w-2xl mx-auto">
            {/* Confirmation Card */}
            <div className="card-premium-lg text-center mb-12">
              <div className="text-5xl mb-4">✓</div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">You're on the Waitlist!</h2>
              <p className="text-gray-700 mb-8">
                Your confirmation number: <span className="font-bold text-red-600">RB-{Date.now().toString().slice(-6)}</span>
              </p>

              {/* Position & Time */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-red-50 rounded-xl p-6">
                  <p className="text-sm text-gray-600 mb-2">Your Position</p>
                  <p className="text-4xl font-bold text-red-600"># {userPosition}</p>
                </div>
                <div className="bg-blue-50 rounded-xl p-6">
                  <p className="text-sm text-gray-600 mb-2">Estimated Wait</p>
                  <p className="text-4xl font-bold text-blue-600">{estimatedMinutes} min</p>
                </div>
                <div className="bg-green-50 rounded-xl p-6">
                  <p className="text-sm text-gray-600 mb-2">Party Size</p>
                  <p className="text-4xl font-bold text-green-600">{waitlistData.partySize}</p>
                </div>
              </div>

              {/* Instructions */}
              <div className="bg-gray-50 rounded-xl p-6 text-left mb-8">
                <p className="font-bold text-gray-900 mb-4">What to do next:</p>
                <ul className="space-y-3 text-sm text-gray-700">
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold">1.</span>
                    <span>You'll receive SMS and email updates about your position</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold">2.</span>
                    <span>When your table is ready, you'll get an instant notification</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold">3.</span>
                    <span>You have 5 minutes to arrive at the restaurant</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold">4.</span>
                    <span>Give your confirmation number at the front desk</span>
                  </li>
                </ul>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => setJoinedWaitlist(false)}
                  className="btn-premium-outline flex-1"
                >
                  Leave Waitlist
                </button>
                <button className="btn-premium-primary flex-1">
                  View Real-time Status
                </button>
              </div>
            </div>

            {/* Current Waitlist Status */}
            <div className="card-premium-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Current Waitlist Status</h3>
              <div className="space-y-3">
                {sampleWaitlist.map((item) => (
                  <div key={item.position} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-red-600 text-white rounded-full flex items-center justify-center font-bold">
                        {item.position}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{item.partySize} guests</p>
                        <p className="text-xs text-gray-600">{item.status}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-red-600">{item.estimatedWait}</p>
                      <p className="text-xs text-gray-600">Est. wait time</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </main>
    );
  }

  return (
    <main className="w-full bg-white">
      <Header />
      <BreadcrumbHeader
        title="Smart Waitlist"
        subtitle="No More Standing in Line"
      />

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-red-600 to-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <Clock size={48} className="mx-auto mb-4 opacity-90" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Join the Waitlist Digitally</h2>
          <p className="text-red-100 text-lg max-w-3xl mx-auto">
            No need to stand in line or keep calling. Join our smart digital waitlist and get real-time updates about your table.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="section-header mb-12">
            <p className="section-label">SMART TECHNOLOGY</p>
            <h2 className="section-title">Why Use Our Waitlist?</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="card-premium text-center hover-lift">
                <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-red-600 mx-auto mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-700 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Waitlist Form */}
      <section className="py-12 md:py-16 px-4 md:px-6 bg-gray-50">
        <div className="max-w-2xl mx-auto">
          <div className="section-header mb-12">
            <p className="section-label">GET STARTED</p>
            <h2 className="section-title">Join Our Waitlist Now</h2>
          </div>

          <div className="card-premium-lg">
            <form onSubmit={handleJoinWaitlist} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="form-group">
                  <label className="form-label">Full Name *</label>
                  <input
                    type="text"
                    value={waitlistData.name}
                    onChange={(e) =>
                      setWaitlistData({ ...waitlistData, name: e.target.value })
                    }
                    placeholder="Your full name"
                    className="input-premium w-full"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Phone Number *</label>
                  <input
                    type="tel"
                    value={waitlistData.phone}
                    onChange={(e) =>
                      setWaitlistData({ ...waitlistData, phone: e.target.value })
                    }
                    placeholder="+91 98765 43210"
                    className="input-premium w-full"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="form-group">
                  <label className="form-label">Branch *</label>
                  <select
                    value={waitlistData.branch}
                    onChange={(e) =>
                      setWaitlistData({ ...waitlistData, branch: e.target.value })
                    }
                    className="input-premium w-full"
                    required
                  >
                    <option value="">Select a branch</option>
                    <option value="Chennai - Marina">Chennai - Marina Drive</option>
                    <option value="Chennai - Nungambakkam">
                      Chennai - Nungambakkam
                    </option>
                    <option value="Bangalore - Koramangala">
                      Bangalore - Koramangala
                    </option>
                    <option value="Bangalore - Indiranagar">
                      Bangalore - Indiranagar
                    </option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Party Size *</label>
                  <select
                    value={waitlistData.partySize}
                    onChange={(e) =>
                      setWaitlistData({
                        ...waitlistData,
                        partySize: parseInt(e.target.value)
                      })
                    }
                    className="input-premium w-full"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20].map((size) => (
                      <option key={size} value={size}>
                        {size} {size === 1 ? 'guest' : 'guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Special Preferences (Optional)</label>
                <textarea
                  value={waitlistData.preferences}
                  onChange={(e) =>
                    setWaitlistData({
                      ...waitlistData,
                      preferences: e.target.value
                    })
                  }
                  placeholder="Seating preferences, dietary notes, celebration info, etc."
                  rows={4}
                  className="textarea-premium w-full"
                />
              </div>

              <button type="submit" className="btn-premium-primary w-full">
                Join Waitlist
              </button>

              <p className="text-xs text-gray-600 text-center">
                By joining, you agree to receive SMS updates. Standard rates apply.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="section-header mb-12">
            <p className="section-label">PROCESS</p>
            <h2 className="section-title">How Smart Waitlist Works</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                step: 1,
                title: 'Join Online',
                description:
                  'Fill out the form or use our mobile app to join the waitlist instantly'
              },
              {
                step: 2,
                title: 'Get Updates',
                description:
                  'Receive real-time SMS and email updates about your position and wait time'
              },
              {
                step: 3,
                title: 'Stay Informed',
                description:
                  'Track other parties ahead and get accurate predictions of when your table will be ready'
              },
              {
                step: 4,
                title: 'Get Seated',
                description:
                  'Receive alert when your table is ready and enjoy your dining experience'
              }
            ].map((item) => (
              <div key={item.step} className="card-premium text-center hover-lift">
                <div className="w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="max-w-3xl mx-auto text-center cta-content">
          <Clock size={40} className="mx-auto mb-4 opacity-80" />
          <h2 className="text-3xl font-bold mb-4">Stop Wasting Time Standing in Line</h2>
          <p className="text-white/90 mb-8">
            Join our smart digital waitlist today and enjoy a seamless dining experience at The Red Box.
          </p>
          <button className="btn-premium-primary bg-white text-red-600 hover:bg-gray-100">
            Join Waitlist Now
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
