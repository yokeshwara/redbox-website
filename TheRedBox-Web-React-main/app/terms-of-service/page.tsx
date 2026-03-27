'use client';

import { Header } from '@/components/header';
import { BreadcrumbHeader } from '@/components/breadcrumb-header';
import { Footer } from '@/components/footer';

export default function TermsOfService() {
  return (
    <main className="w-full bg-white">
      <Header />
      <BreadcrumbHeader title="Terms of Service" subtitle="Legal Terms & Conditions" />
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm p-8">
          <div className="prose prose-sm max-w-none">
            <div className="mb-8">
              <p className="text-gray-600 text-sm font-semibold mb-2">Last Updated: December 26, 2024</p>
            </div>

            {/* Overview Section */}
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Overview</h2>
              <p className="text-gray-700 mb-4">
                This website is operated by The Red Box. Throughout the site, the terms "we", "us" and "our" refer to The Red Box. The Red Box offers this website, including all information, tools and Services available from this site to you, the user, conditioned upon your acceptance of all terms, conditions, policies and notices stated here.
              </p>
              <p className="text-gray-700 mb-4">
                By visiting our site and/or purchasing something from us, you engage in our "Service" and agree to be bound by the following terms and conditions ("Terms of Service", "Terms"), including those additional terms and conditions and policies referenced herein and/or available by hyperlink. These Terms of Service apply to all users of the site, including browsers, vendors, customers, merchants, and/or contributors of content.
              </p>
              <p className="text-gray-700 mb-4">
                Please read these Terms of Service carefully before accessing or using our website. By accessing or using any part of the site, you agree to be bound by these Terms of Service. If you do not agree to all the terms and conditions of this agreement, then you may not access the website or use any Services.
              </p>
              <p className="text-gray-700">
                Any new features or tools which are added to the current store shall also be subject to the Terms of Service. You can review the most current version of the Terms of Service at any time on this page. We reserve the right to update, change or replace any part of these Terms of Service by posting updates and/or changes to our website. It is your responsibility to check this page periodically for changes. Your continued use of or access to the website following the posting of any changes constitutes acceptance of those changes.
              </p>
            </section>

            {/* Section 1 */}
            <section className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Section 1 - Online Store Terms</h3>
              <p className="text-gray-700">
                By agreeing to these Terms of Service, you represent that you are at least 18 years of age. You may not use our products for any illegal or unauthorized purpose. You must not transmit any worms, viruses, or any code of a destructive nature. A breach or violation of any of the Terms will result in an immediate termination of your Services.
              </p>
            </section>

            {/* Section 2 */}
            <section className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Section 2 - General Conditions</h3>
              <p className="text-gray-700 mb-4">
                We reserve the right to refuse Service to anyone for any reason at any time. You understand that your content (not including credit card information), may be transferred unencrypted and involve transmissions over various networks. Credit card information is always encrypted during transfer over networks.
              </p>
              <p className="text-gray-700">
                You agree not to reproduce, duplicate, copy, sell, resell or exploit any portion of the Service, use of the Service, or access to the Service or any contact on the website through which the Service is provided, without express written permission by us.
              </p>
            </section>

            {/* Section 3 */}
            <section className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Section 3 - Accuracy, Completeness and Timeliness of Information</h3>
              <p className="text-gray-700">
                We are not responsible if information made available on this site is not accurate, complete or current. The material on this site is provided for general information only and should not be relied upon as the sole basis for making decisions without consulting primary, more accurate, more complete or more timely sources of information.
              </p>
            </section>

            {/* Section 4 */}
            <section className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Section 4 - Products or Services</h3>
              <p className="text-gray-700">
                Products are supplied using appropriate packaging materials. Products shown in pictures may vary from actual products. We reserve the right to limit the sales of our products or Services to any person, geographic region or jurisdiction. We may exercise this right on a case-by-case basis. All descriptions of products or product pricing are subject to change at any time without notice, at the sole discretion of us. We reserve the right to discontinue any product at any time.
              </p>
            </section>

            {/* Section 5 */}
            <section className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Section 5 - Billing and Account Information</h3>
              <p className="text-gray-700 mb-4">
                We reserve the right to refuse any order placed with us. We may, in our sole discretion, limit or cancel quantities purchased per person, per household or per order. These restrictions may include orders placed by or under the same customer account, the same credit card, and/or orders that use the same billing and/or shipping address.
              </p>
              <p className="text-gray-700">
                You agree to provide current, complete and accurate purchase and account information for all purchases made at our store. You agree to promptly update your account and other information, including your email address and credit card numbers and expiration dates, so that we can complete your transactions and contact you as needed.
              </p>
            </section>

            {/* Section 6 */}
            <section className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Section 6 - Optional Tools</h3>
              <p className="text-gray-700">
                We may provide you with access to third-party tools over which we neither monitor nor have any control nor input. You acknowledge and agree that we provide access to such tools "as is" and "as available" without any warranties, representations or conditions of any kind and without any endorsement. We shall have no liability whatsoever arising from or relating to your use of optional third-party tools.
              </p>
            </section>

            {/* Section 7 */}
            <section className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Section 7 - Third-Party Links</h3>
              <p className="text-gray-700">
                Certain content, products and services available via our Service may include materials from third parties. Third-party links on this site may direct you to third-party websites that are not affiliated with us. We are not responsible for examining or evaluating the content or accuracy and we do not warrant and will not have any liability or responsibility for any third-party materials or websites.
              </p>
            </section>

            {/* Section 8 */}
            <section className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Section 8 - User Comments, Feedback and Other Submissions</h3>
              <p className="text-gray-700">
                If you send creative ideas, suggestions, proposals, plans, or other materials, whether online, by email, by postal mail, or otherwise (collectively, 'comments'), you agree that we may, at any time, without restriction, edit, copy, publish, distribute, translate and otherwise use in any medium any comments that you forward to us. We are and shall be under no obligation to maintain any comments in confidence, pay compensation for any comments, or respond to any comments.
              </p>
            </section>

            {/* Section 9 */}
            <section className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Section 9 - Prohibited Uses</h3>
              <p className="text-gray-700 mb-4">You are prohibited from using the site or its content:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
                <li>For any unlawful purpose</li>
                <li>To violate any international, federal, or state regulations</li>
                <li>To infringe upon intellectual property rights</li>
                <li>To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate</li>
                <li>To submit false or misleading information</li>
                <li>To upload or transmit viruses or malicious code</li>
                <li>To collect or track personal information of others</li>
                <li>For any obscene or immoral purpose</li>
              </ul>
            </section>

            {/* Section 10 */}
            <section className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Section 10 - Disclaimer of Warranties</h3>
              <p className="text-gray-700">
                We do not guarantee that your use of our Service will be uninterrupted, timely, secure or error-free. You expressly agree that your use of the Service is at your sole risk. The Service and all products are provided 'as is' and 'as available' for your use, without any warranties of any kind.
              </p>
            </section>

            {/* Section 11 */}
            <section className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Section 11 - Errors, Inaccuracies and Omissions</h3>
              <p className="text-gray-700">
                Occasionally there may be information on our site or in the Service that contains typographical errors, inaccuracies or omissions that may relate to product descriptions, pricing, promotions, offers, product shipping charges, transit times and availability. We reserve the right to correct any errors, inaccuracies or omissions, and to change or update information or cancel orders if any information in the Service or on any related website is inaccurate at any time without prior notice (including after you have submitted your order).
              </p>
            </section>

            {/* Section 12 */}
            <section className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Section 12 - Changes to Terms of Service</h3>
              <p className="text-gray-700">
                We reserve the right to update these Terms at any time. Changes will be posted on our website. Your continued use constitutes acceptance of changes.
              </p>
            </section>

            {/* Section 13 */}
            <section className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Section 13 - Disclaimer of Warranties; Limitation of Liability</h3>
              <p className="text-gray-700">
                We do not guarantee that your use of our Service will be uninterrupted, timely, secure or error-free. The Service and all products are provided 'as is' and 'as available' without any warranties of any kind. In no case shall The Red Box, our directors, officers, employees, affiliates, agents, contractors, suppliers, or licensors be liable for any injury, loss, claim, or damages of any kind arising from your use of the Service.
              </p>
            </section>

            {/* Section 14 */}
            <section className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Section 14 - Indemnification</h3>
              <p className="text-gray-700">
                You agree to indemnify and hold harmless The Red Box and our partners, officers, directors, agents, contractors, licensors, service providers, subcontractors, suppliers, and employees from any claim arising out of your breach of these Terms or violation of any law.
              </p>
            </section>

            {/* Section 15 */}
            <section className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Section 15 - Severability</h3>
              <p className="text-gray-700">
                If any provision of these Terms is determined to be unlawful or unenforceable, such provision shall be enforceable to the fullest extent permitted by law, and the unenforceable portion shall be deemed severed from these Terms.
              </p>
            </section>

            {/* Section 16 */}
            <section className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Section 16 - Termination</h3>
              <p className="text-gray-700">
                These Terms are effective until terminated. You may terminate by notifying us that you no longer wish to use our Services. We may terminate this agreement if you fail to comply with any term, and you will remain liable for amounts due up to termination.
              </p>
            </section>

            {/* Section 17 */}
            <section className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Section 17 - Entire Agreement</h3>
              <p className="text-gray-700">
                The failure to exercise any right shall not constitute a waiver. These Terms constitute the entire agreement between you and us regarding the Service, superseding any prior agreements.
              </p>
            </section>

            {/* Section 18 */}
            <section className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Section 18 - Governing Law</h3>
              <p className="text-gray-700">
                These Terms shall be governed by and construed in accordance with the laws of India.
              </p>
            </section>

            {/* Section 19 */}
            <section className="mb-10">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Section 19 - Contact Information</h3>
              <p className="text-gray-700 mb-4">
                Questions about these Terms of Service should be sent to:
              </p>
              <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-4">
                <p className="text-gray-900 font-semibold mb-4">The Red Box</p>
                <p className="text-gray-700 mb-2"><strong>Phone:</strong> +91 89394 44411</p>
                <p className="text-gray-700 mb-4"><strong>Email:</strong> contact@theredbox.in</p>
                <p className="text-gray-700 text-sm">
                  Our customer service team is available Monday through Sunday, 11:00 AM to 11:00 PM IST. We strive to respond to all inquiries within 48 hours of receipt.
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
