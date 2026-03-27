'use client';

import { Header } from '@/components/header';
import { BreadcrumbHeader } from '@/components/breadcrumb-header';
import { Footer } from '@/components/footer';

export default function RefundPolicy() {
  return (
    <main className="w-full bg-white">
      <Header />
      <BreadcrumbHeader title="Refund Policy" subtitle="Returns, Refunds & Cancellation Information" />
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm p-8 md:p-12">
          {/* Last Updated */}
          <p className="text-sm text-gray-500 mb-8">Last Updated: December 26, 2024</p>

          {/* Overview */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Overview</h2>
            <p className="text-gray-700 leading-relaxed">
              At The Red Box, customer satisfaction is our top priority. We have established this comprehensive refund policy to ensure transparency and fairness in handling returns, refunds, and food quality concerns. This policy outlines the procedures and conditions under which we process refunds and handle order-related issues.
            </p>
          </section>

          {/* Return Eligibility */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Return Eligibility</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              We understand that sometimes our food may not meet your expectations. Our return policy allows customers to return orders under the following conditions:
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Eligible Returns</h3>
            <p className="text-gray-700 mb-3">All returns must meet these basic criteria:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
              <li>Return request initiated within 30-45 minutes of delivery</li>
              <li>Food quality or temperature issues</li>
              <li>Incorrect items delivered</li>
              <li>Missing items from order</li>
              <li>Order not matching menu description</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Non-Returnable Items</h3>
            <p className="text-gray-700 mb-3">For quality and safety reasons, the following cannot be returned:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Partially consumed food items</li>
              <li>Orders after 30-45 minutes of delivery</li>
              <li>Orders with tampered packaging</li>
              <li>Orders marked as customized</li>
              <li>Special festival menu items</li>
            </ul>
          </section>

          {/* Return Process */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Return Process</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              To ensure efficient processing of your return request, please follow these steps:
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Initiating a Return</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
              <li>Contact our customer service immediately upon delivery</li>
              <li>Provide your order number and specific issues</li>
              <li>Share photos of the received items if required</li>
              <li>Keep the food items intact for verification</li>
              <li>Our delivery partner will collect the return</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Return Verification</h3>
            <p className="text-gray-700 mb-3">Upon return initiation, we conduct:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Quick quality verification</li>
              <li>Temperature check if applicable</li>
              <li>Order details verification</li>
              <li>Delivery time verification</li>
            </ul>
          </section>

          {/* Refund Processing */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Refund Processing</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Once your return is approved, we process refunds according to the original payment method:
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Refund Methods</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
              <li>Credit/Debit Cards: Refund to original card</li>
              <li>UPI Transactions: Refund to same UPI ID</li>
              <li>Digital Wallets: Refund to same wallet</li>
              <li>Cash on Delivery: Store credits or next order adjustment</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Refund Calculations</h3>
            <p className="text-gray-700 mb-3">Your refund amount will include:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
              <li>Food cost as per bill</li>
              <li>Applicable taxes</li>
              <li>Delivery charges (if issue was from our end)</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Refund Timeline</h3>
            <p className="text-gray-700 mb-3">We strive to process all refunds promptly:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Refund initiation: Within 2 hours of complaint</li>
              <li>Credit/Debit Cards: 5-7 business days</li>
              <li>UPI/Digital Wallets: 2-3 business days</li>
              <li>Store Credits: Immediate</li>
            </ul>
          </section>

          {/* Cancellation Policy */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Cancellation Policy</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              We understand that circumstances may require order cancellation:
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Cancellation Windows</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Before food preparation: Full refund</li>
              <li>During preparation: Subject to stage of preparation</li>
              <li>After dispatch: No cancellation</li>
              <li>Special orders: Non-cancellable</li>
            </ul>
          </section>

          {/* Quality Issues */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Quality Issues</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              For food received with quality issues:
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Immediate Action Required</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
              <li>Document issues with photographs</li>
              <li>Report immediately upon delivery</li>
              <li>Do not consume the food</li>
              <li>Keep packaging intact</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Resolution Process</h3>
            <p className="text-gray-700 mb-3">We offer:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Immediate replacement (subject to time and distance)</li>
              <li>Full refund</li>
              <li>Priority complaint handling</li>
              <li>Free return pickup</li>
            </ul>
          </section>

          {/* Special Cases */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Special Cases</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              We handle certain situations with special consideration:
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Bulk Orders</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
              <li>Custom handling process</li>
              <li>Special verification</li>
              <li>Modified refund timelines</li>
              <li>Dedicated support</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Festival/Special Day Orders</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Special cancellation terms</li>
              <li>Modified refund policies</li>
              <li>Specific documentation needs</li>
              <li>Different processing times</li>
            </ul>
          </section>

          {/* Contact Information */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
              <p className="text-gray-900 font-semibold mb-3">Customer Support</p>
              <p className="text-gray-700 mb-2"><strong>Phone:</strong> +91 89394 44411</p>
              <p className="text-gray-700"><strong>Hours:</strong> 11:00 AM to 11:00 PM (Monday-Sunday)</p>
            </div>
            <p className="text-gray-700 font-semibold mb-3">Support Services</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Return status tracking</li>
              <li>Refund assistance</li>
              <li>Complaint resolution</li>
              <li>Special case handling</li>
            </ul>
          </section>

          {/* Policy Modifications */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Policy Modifications</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We reserve the right to modify this refund policy:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Changes effective upon posting</li>
              <li>Prior transactions honored under old policy</li>
              <li>Regular policy reviews and updates</li>
              <li>Notification for major changes</li>
            </ul>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  );
}
