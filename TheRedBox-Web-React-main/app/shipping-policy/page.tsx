'use client';

import { Header } from '@/components/header';
import { BreadcrumbHeader } from '@/components/breadcrumb-header';
import { Footer } from '@/components/footer';

export default function ShippingPolicy() {
  return (
    <main className="w-full bg-white">
      <Header />
      <BreadcrumbHeader title="Shipping Policy" subtitle="Delivery Information & Guidelines" />
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm p-8 md:p-12">
          {/* Last Updated */}
          <p className="text-sm text-gray-500 mb-8">Last Updated: December 26, 2024</p>

          {/* Overview */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Overview</h2>
            <p className="text-gray-700 leading-relaxed">
              At The Red Box, we are committed to ensuring your Indo-Chinese cuisine reaches you hot, fresh, and promptly. This shipping policy outlines our delivery procedures, timeframes, and terms. We currently service Chennai city limits, providing reliable delivery services through our trusted delivery partners.
            </p>
          </section>

          {/* Delivery Areas and Timeframes */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Delivery Areas and Timeframes</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                We take pride in our efficient delivery network throughout Chennai. Our standard delivery timeframes are carefully structured to ensure fresh and timely delivery of your orders. For Chennai city limits, we typically complete deliveries within 30-45 minutes of order confirmation.
              </p>
              <p>
                Order processing begins immediately upon confirmation of your payment. Orders are accepted from 11:00 AM to 10:30 PM daily. During festival seasons or peak periods, delivery times may be slightly extended, and we will communicate any such delays through our order tracking system.
              </p>
            </div>
          </section>

          {/* Shipping Charges */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Shipping Charges and Free Delivery</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                We maintain a transparent pricing structure for our delivery services. For orders within Chennai, we offer free delivery on purchases above ₹500. Orders below this threshold incur a delivery fee based on distance. All orders must meet our minimum order value of ₹200.
              </p>
              <p className="font-semibold mb-2">Our delivery charges are calculated based on:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Distance from our restaurant</li>
                <li>Order value</li>
                <li>Peak hour surcharges (if applicable)</li>
                <li>Weather conditions</li>
              </ul>
            </div>
          </section>

          {/* Order Tracking */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Order Tracking</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                We believe in maintaining complete transparency throughout your order journey. Once your order is confirmed and dispatched, you will receive real-time updates via SMS and phone regarding your order's status. Each order can be monitored through:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Real-time delivery partner tracking</li>
                <li>SMS updates</li>
                <li>Phone support assistance</li>
              </ul>
              <p>
                Our tracking system provides detailed information including order confirmation, processing status, dispatch notification, and expected delivery time.
              </p>
            </div>
          </section>

          {/* Delivery Guidelines */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Delivery Guidelines</h2>
            
            <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">Delivery Verification</h3>
            <p className="text-gray-700 mb-3">All deliveries require:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
              <li>Customer presence at the delivery location</li>
              <li>Order verification at the time of delivery</li>
              <li>Contact number verification</li>
              <li>Temperature and quality check confirmation</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Address Requirements</h3>
            <p className="text-gray-700 mb-3">Your delivery address must include:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
              <li>Complete address with building/apartment number</li>
              <li>Landmark references</li>
              <li>Accurate contact number</li>
              <li>Specific delivery instructions if any</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Failed Delivery Policy</h3>
            <p className="text-gray-700 font-semibold mb-2">First Attempt</p>
            <p className="text-gray-700 mb-3">If no one is available:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
              <li>Delivery partner will call provided contact numbers</li>
              <li>Wait for up to 30 minutes</li>
              <li>Return to restaurant if unreachable</li>
            </ul>

            <p className="text-gray-700 font-semibold mb-2">Second Attempt</p>
            <p className="text-gray-700 mb-3">We will:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
              <li>Contact you to reschedule delivery</li>
              <li>Attempt delivery at agreed time</li>
              <li>Cancel order if unsuccessful with refund as per policy</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Special Handling Instructions</h3>
            <p className="text-gray-700 mb-3">We take extra care with:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
              <li>Hot items packed in temperature-maintained containers</li>
              <li>Soups and liquid items sealed specially</li>
              <li>Separate packaging for dry and wet items</li>
              <li>Special instructions followed as per customer requests</li>
            </ul>
          </section>

          {/* Shipping Restrictions */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Shipping Restrictions</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Delivery limited to Chennai city limits</li>
              <li>Some areas may have restricted delivery times</li>
              <li>Bulk orders require advance notice</li>
              <li>Special items may have specific delivery radius limitations</li>
            </ul>
          </section>

          {/* Customer Support */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Customer Support for Shipping</h2>
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
              <p className="text-gray-900 font-semibold mb-3">Contact Information</p>
              <p className="text-gray-700 mb-2"><strong>Phone:</strong> +91 89394 44411</p>
              <p className="text-gray-700"><strong>Hours:</strong> 11:00 AM to 11:00 PM (Monday-Sunday)</p>
            </div>
            <p className="text-gray-700 font-semibold mb-3">Support Services</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Track order status</li>
              <li>Update delivery instructions</li>
              <li>Reschedule deliveries</li>
              <li>Address modification requests</li>
              <li>Delivery complaints resolution</li>
            </ul>
          </section>

          {/* Force Majeure */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Force Majeure</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                While we strive to meet all delivery commitments, certain circumstances beyond our control may affect our delivery services:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
                <li>Severe weather conditions</li>
                <li>Heavy traffic</li>
                <li>Local restrictions</li>
                <li>Unexpected circumstances</li>
              </ul>
              <p className="font-semibold mb-2">In such cases, we will:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Notify affected customers promptly</li>
                <li>Provide estimated new delivery times</li>
                <li>Offer cancellation options if significant delays expected</li>
                <li>Process refunds if delivery becomes impossible</li>
              </ul>
            </div>
          </section>

          {/* Policy Updates */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Policy Updates</h2>
            <p className="text-gray-700 leading-relaxed">
              We reserve the right to modify this shipping policy to reflect changes in our delivery operations. Any changes will be effective immediately upon posting on our website. Continued use of our services after such modifications constitutes acceptance of the updated policy.
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  );
}
