'use client';

import { useEffect, useMemo, useState } from 'react';
import { Header } from '@/components/header';
import { BreadcrumbHeader } from '@/components/breadcrumb-header';
import { Footer } from '@/components/footer';
import { API_BASE_URL } from '@/lib/api-config';
import { fetchBranches } from '@/lib/branches-api';
import { PartyPopper, Users, Utensils, Music, Cake, Wine, Coffee, Zap } from 'lucide-react';

const eventTypes = [
  {
    icon: <Cake size={32} />,
    title: 'Birthday Parties',
    description: 'Make birthdays unforgettable with our special menu, decorations, and personalized service',
    price: 'Starting Rs 999',
    guests: '10-100 guests',
  },
  {
    icon: <Wine size={32} />,
    title: 'Corporate Events',
    description: 'Professional catering for meetings, conferences, and corporate celebrations',
    price: 'Starting Rs 1,499',
    guests: '20-500 guests',
  },
  {
    icon: <Users size={32} />,
    title: 'Weddings & Receptions',
    description: 'Create memorable moments with our premium catering for your special day',
    price: 'Custom Pricing',
    guests: '50-1000+ guests',
  },
  {
    icon: <Music size={32} />,
    title: 'Cocktail Parties',
    description: 'Elegant setups with appetizers, mocktails, and entertainment options',
    price: 'Starting Rs 799',
    guests: '20-200 guests',
  },
  {
    icon: <Coffee size={32} />,
    title: 'Business Lunches',
    description: 'Quick, professional lunch setups for office meetings and team lunches',
    price: 'Starting Rs 599',
    guests: '10-100 guests',
  },
  {
    icon: <Utensils size={32} />,
    title: 'Private Dining',
    description: 'Exclusive dining experience with dedicated staff and customized menus',
    price: 'Starting Rs 2,999',
    guests: '8-50 guests',
  },
];

const cateringPackages = [
  {
    name: 'Casual Bites',
    price: 'Rs 599/head',
    budgetPerHead: 599,
    items: ['6-8 Appetizers', 'Main Dish x2', 'Beverage', 'Dessert'],
    popular: false,
  },
  {
    name: 'Premium Experience',
    price: 'Rs 999/head',
    budgetPerHead: 999,
    items: ['8-10 Appetizers', 'Main Dish x3', 'Specialties x2', 'Beverages', 'Desserts x2'],
    popular: true,
  },
  {
    name: 'Grand Feast',
    price: 'Rs 1,499/head',
    budgetPerHead: 1499,
    items: ['12+ Appetizers', 'Main Dish x4', 'Specialties x3', 'Multiple Beverages', 'Premium Desserts x3'],
    popular: false,
  },
];

const services = [
  { title: 'Menu Customization', included: true },
  { title: 'Professional Catering Staff', included: true },
  { title: 'Complete Setup & Cleanup', included: true },
  { title: 'Live Cooking Stations', included: true },
  { title: 'Premium Crockery & Glassware', included: true },
  { title: 'Complimentary Dessert', included: true },
  { title: 'Event Coordination', included: true },
  { title: '24/7 Customer Support', included: true },
];

type BranchOption = {
  id: string;
  name: string;
  city: string;
};

export default function EventsCateringPage() {
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [branches, setBranches] = useState<BranchOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    branch: '',
    guests: 50,
    reservation_datetime: '',
  });

  useEffect(() => {
    let active = true;

    const loadBranches = async () => {
      const data = await fetchBranches();

      if (!active) return;

      setBranches(
        data.map((branch) => ({
          id: String(branch.id),
          name: branch.name,
          city: branch.city,
        }))
      );
    };

    void loadBranches();

    return () => {
      active = false;
    };
  }, []);

  const selectedPackageConfig = useMemo(
    () => cateringPackages.find((pkg) => pkg.name === selectedPackage) || null,
    [selectedPackage]
  );

  const selectedBranch = useMemo(
    () => branches.find((branch) => branch.id === formData.branch) || null,
    [branches, formData.branch]
  );

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      branch: '',
      guests: 50,
      reservation_datetime: '',
    });
    setSelectedPackage(null);
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone || !formData.branch || !formData.reservation_datetime) {
      setError('Please fill in all required fields.');
      return;
    }

    const eventDate = formData.reservation_datetime.split('T')[0];

    if (!eventDate) {
      setError('Please choose a valid event date and time.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      setSuccess('');

      const payload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        guests: formData.guests,
        budget: selectedPackageConfig ? selectedPackageConfig.budgetPerHead * formData.guests : 0,
        event_date: eventDate,
        notes: [
          selectedBranch ? `Preferred branch: ${selectedBranch.name}${selectedBranch.city ? ` - ${selectedBranch.city}` : ''}` : '',
          selectedPackage ? `Selected package: ${selectedPackage}` : '',
          formData.reservation_datetime ? `Preferred date and time: ${formData.reservation_datetime}` : '',
        ]
          .filter(Boolean)
          .join('\n'),
      };

      const response = await fetch(`${API_BASE_URL}/api/events/public/catering`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const responseData = await response.json().catch(() => null);

      if (!response.ok) {
        const message =
          typeof responseData?.message === 'string'
            ? responseData.message
            : 'Failed to submit catering request. Please try again.';
        throw new Error(message);
      }

      setSuccess('Thank you! Your catering request has been submitted. Our events team will contact you shortly.');
      resetForm();
    } catch (err) {
      console.error('Submission error:', err);
      setError(err instanceof Error ? err.message : 'Failed to submit catering request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="w-full bg-white">
      <Header />
      <BreadcrumbHeader
        title="Events & Catering"
        subtitle="Making Your Special Moments Delicious"
      />

      <div className="relative h-64 sm:h-80 md:h-96 lg:h-[500px] overflow-hidden mb-12 md:mb-16">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/about3-j2pOSiPSD4EiMZqSLJnsCWyl3DIUgN.jpg"
          alt="Events Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-red-900/60 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold mb-2 md:mb-4">Celebrate With Us</h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200">Premium catering for your special occasions</p>
          </div>
        </div>
      </div>

      <section className="py-16 md:py-24 bg-gradient-to-r from-red-600 to-red-700 text-white mb-12 md:mb-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <PartyPopper size={48} className="mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Make Every Celebration Unforgettable
          </h2>
          <p className="text-red-100 text-lg max-w-3xl mx-auto mb-8">
            From intimate gatherings to grand celebrations, The Red Box provides premium catering services with world-class Indo-Chinese cuisine, professional staff, and impeccable service.
          </p>
          <button className="btn-premium-primary bg-white text-red-600 hover:bg-red-50">
            Request Event Quote
          </button>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="section-header mb-12">
            <p className="section-label">EVENT SERVICES</p>
            <h2 className="section-title">Perfect for Every Occasion</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {eventTypes.map((event, idx) => (
              <div key={idx} className="card-premium hover-lift">
                <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-red-600 mb-4">
                  {event.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{event.title}</h3>
                <p className="text-gray-700 text-sm mb-4">{event.description}</p>
                <div className="space-y-1 text-sm">
                  <p className="font-semibold text-red-600">{event.price}</p>
                  <p className="text-gray-600">{event.guests}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4 md:px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="section-header mb-12">
            <p className="section-label">CATERING OPTIONS</p>
            <h2 className="section-title">Choose Your Package</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {cateringPackages.map((pkg, idx) => (
              <div
                key={idx}
                className={`card-premium-lg transition-smooth cursor-pointer border-2 ${
                  selectedPackage === pkg.name
                    ? 'border-red-600 ring-2 ring-red-600 ring-offset-2'
                    : 'border-gray-200'
                } ${pkg.popular ? 'ring-4 ring-yellow-400' : ''}`}
                onClick={() => setSelectedPackage(pkg.name)}
              >
                {pkg.popular && (
                  <div className="bg-yellow-400 text-yellow-900 px-4 py-1 rounded-full text-xs font-bold inline-block mb-4">
                    MOST POPULAR
                  </div>
                )}
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                <p className="text-3xl font-bold text-red-600 mb-6">{pkg.price}</p>
                <ul className="space-y-3 mb-8">
                  {pkg.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-green-600 font-bold text-lg leading-none">+</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                <button className="w-full py-3 rounded-lg font-semibold transition-smooth bg-red-600 text-white">
                  Select Package
                </button>
              </div>
            ))}
          </div>

          <div className="card-premium-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">What's Included</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {services.map((service, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3">
                  <Zap size={20} className="text-red-600" />
                  <span className="text-gray-900 font-medium">{service.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-2xl mx-auto">
          <div className="section-header mb-12">
            <p className="section-label">BOOK YOUR EVENT</p>
            <h2 className="section-title">Get a Custom Quote</h2>
          </div>

          <div className="card-premium-lg">
            {error && (
              <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4">
                <p className="text-red-800">{error}</p>
              </div>
            )}

            {success && (
              <div className="mb-6 bg-green-50 border border-green-200 rounded-xl p-4">
                <p className="text-green-800">{success}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="form-group">
                  <label className="form-label">Full Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your full name"
                    className="input-premium w-full"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Email *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your@email.com"
                    className="input-premium w-full"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="form-group">
                  <label className="form-label">Phone *</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="input-premium w-full"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Branch *</label>
                  <select
                    value={formData.branch}
                    onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                    className="input-premium w-full"
                    required
                  >
                    <option value="">Select a branch</option>
                    {branches.map((branch) => (
                      <option key={branch.id} value={branch.id}>
                        {branch.name}{branch.city ? ` - ${branch.city}` : ''}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="form-group">
                  <label className="form-label">Number of Guests *</label>
                  <input
                    type="number"
                    min="10"
                    value={formData.guests}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        guests: parseInt(e.target.value, 10) || 50,
                      })
                    }
                    className="input-premium w-full"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Event Date & Time *</label>
                  <input
                    type="datetime-local"
                    value={formData.reservation_datetime}
                    onChange={(e) => setFormData({ ...formData, reservation_datetime: e.target.value })}
                    className="input-premium w-full"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Select Catering Package</label>
                <div className="grid md:grid-cols-3 gap-4 mb-4">
                  {cateringPackages.map((pkg) => (
                    <div
                      key={pkg.name}
                      onClick={() => setSelectedPackage(pkg.name)}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        selectedPackage === pkg.name
                          ? 'border-red-600 bg-red-50'
                          : 'border-gray-200'
                      }`}
                    >
                      <p className="font-semibold text-gray-900">{pkg.name}</p>
                      <p className="text-red-600 font-bold">{pkg.price}</p>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-gray-600">Selected: {selectedPackage || 'None'}</p>
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-premium-primary flex-1 disabled:opacity-50"
                >
                  {loading ? 'Submitting...' : 'Request Catering'}
                </button>
                <button
                  type="button"
                  className="btn-premium-outline flex-1"
                  onClick={resetForm}
                >
                  Clear
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4 md:px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="section-header mb-12">
            <p className="section-label">PAST EVENTS</p>
            <h2 className="section-title">See Our Previous Celebrations</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-video bg-gradient-to-br from-red-400 to-red-600 rounded-xl flex items-center justify-center text-white cursor-pointer hover-lift">
                <div className="text-center">
                  <PartyPopper size={40} />
                  <p className="mt-2 text-sm font-semibold">Event {i}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <button className="btn-premium-outline">
              View Full Gallery
            </button>
          </div>
        </div>
      </section>

      <section className="cta-section mt-12 md:mt-16">
        <div className="max-w-3xl mx-auto text-center cta-content">
          <h2 className="text-3xl font-bold mb-4">Let Us Cater Your Next Event</h2>
          <p className="text-white/90 mb-8">
            From corporate events to intimate celebrations, The Red Box brings world-class catering and service to make your event unforgettable.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-premium-primary bg-white text-red-600 hover:bg-white">
              Request Event Quote
            </button>
            <button className="btn-premium-outline border-white text-white bg-white text-red-600">
              View Event Menu
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
