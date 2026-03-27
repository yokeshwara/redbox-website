import { Header } from '@/components/header';
import { BreadcrumbHeader } from '@/components/breadcrumb-header';
import { Footer } from '@/components/footer';

export const metadata = {
  title: 'Privacy Policy | The Red Box',
  description: 'Privacy Policy for The Red Box - Information about how we protect your personal data',
};

export default function PrivacyPolicy() {
  return (
    <main className="w-full bg-white">
      <Header />
      <BreadcrumbHeader title="Privacy Policy" subtitle="Your Data Protection & Privacy Rights" />
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
          <p className="text-gray-600 mb-8">Last Updated: December 26, 2024</p>

          {/* Information Sharing */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Information Sharing</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                At The Red Box, we understand the importance of keeping your personal information secure and confidential. We share your information only with trusted third parties who assist us in operating our website, conducting our business, and serving you. Our delivery partners receive only the necessary details required to fulfill your orders, such as your name, address, and contact number. These partners are bound by strict confidentiality agreements and are prohibited from using your information for any other purpose.
              </p>
              <p>
                We work with reputable payment processing companies (Razorpay, PayU, PayTM) to handle all financial transactions securely. These payment partners receive your payment information through encrypted channels and process them according to international security standards. Our payment processors are PCI-DSS compliant, ensuring that your financial information remains protected throughout the transaction process.
              </p>
              <p>
                In certain circumstances, we may be required to share your information with governmental authorities or law enforcement officials. This would only occur in response to a valid legal request, such as a court order, warrant, or subpoena. We may also share information when we believe disclosure is necessary to protect our rights, your safety, or the safety of others.
              </p>
            </div>
          </section>

          {/* Data Security */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Security</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Protecting your personal information is our top priority. We have implemented comprehensive technical, administrative, and physical security measures to safeguard your data. Our website uses SSL (Secure Socket Layer) encryption technology to protect your information during transmission. All stored data is maintained behind secure networks and is only accessible by a limited number of authorized personnel who have special access rights.
              </p>
              <p>
                We regularly review and update our security protocols to maintain their effectiveness and adapt to new security challenges. Our systems are monitored 24/7 for potential vulnerabilities or attacks, and we conduct regular security assessments to ensure the integrity of our protective measures. Despite our best efforts, no method of electronic storage or transmission over the internet is 100% secure, and we cannot guarantee absolute security.
              </p>
            </div>
          </section>

          {/* Your Rights */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Rights</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                As our valued customer, you have several rights regarding your personal information. You have the right to access any personal information we hold about you and can request a copy of this information at any time. If you find any inaccuracies in your data, you have the right to request corrections. We will promptly update your information to ensure its accuracy.
              </p>
              <p>
                You maintain the right to request deletion of your personal information from our systems, commonly known as the 'right to be forgotten.' However, please note that certain information may need to be retained for legal or business record-keeping purposes. You can also object to the processing of your personal information for marketing purposes at any time, and we will immediately honor such requests.
              </p>
            </div>
          </section>

          {/* Cookie Policy */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Cookie Policy</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Our website uses cookies and similar technologies to enhance your browsing experience. Cookies are small text files that are placed on your device when you visit our website. These files help us recognize your device and remember your preferences, enabling us to provide you with a more personalized shopping experience. We use both session cookies, which expire when you close your browser, and persistent cookies, which remain on your device until they expire or you delete them.
              </p>
              <p>
                The cookies we use serve various essential functions. They help maintain your login status, remember items in your shopping cart, and provide secure browsing experiences. Our analytical cookies collect anonymous data about how visitors use our website, helping us understand usage patterns and improve our services. We also use functional cookies that remember your preferences, such as language settings and previously viewed items, making your subsequent visits more convenient.
              </p>
              <p>
                You have complete control over cookies through your browser settings. You can choose to block or delete cookies, although this might affect certain features of our website. We recommend keeping cookies enabled to enjoy all the features and functionality of our website. Our cookie policy is transparent, and we never use cookies to collect personally identifiable information without your explicit consent.
              </p>
            </div>
          </section>

          {/* Children's Privacy */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Children's Privacy</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                The Red Box takes children's privacy seriously and complies with all applicable laws protecting minors online. Our services are intended for users aged 18 and above, and we do not knowingly collect personal information from minors. If you are under 18, please do not provide any personal information on our website. We encourage parents and legal guardians to monitor their children's internet usage and guide them whenever they are asked to provide personal information online.
              </p>
              <p>
                If we discover that we have inadvertently collected information from a minor, we will take immediate steps to delete this information from our servers. Parents who believe we might have collected information from their child can contact us immediately, and we will promptly remove such information from our records.
              </p>
            </div>
          </section>

          {/* International Data Transfers */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">International Data Transfers</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                While The Red Box primarily operates in Chennai, India, our operations may require us to transfer and store your data in different locations. When we transfer your personal information internationally, we ensure that adequate safeguards are in place to protect your data. We comply with applicable data protection laws and implement appropriate technical and organizational measures to protect your information during transfer and storage.
              </p>
              <p>
                Our international data transfers are conducted only when necessary for providing our services or fulfilling our legal obligations. We ensure that any third-party service providers who may process your data internationally are bound by appropriate data protection agreements and maintain security standards equivalent to our own.
              </p>
            </div>
          </section>

          {/* Updates to Privacy Policy */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Updates to Privacy Policy</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                As our services evolve and privacy regulations change, we may update this Privacy Policy periodically. When we make significant changes, we will notify you through a prominent notice on our website or by sending an email to the address associated with your account. The revised policy will be effective immediately upon posting to our website.
              </p>
              <p>
                We encourage you to review this Privacy Policy regularly to stay informed about how we protect your information. Your continued use of our services after any modifications to this Policy constitutes your acceptance of the updated terms. If you disagree with any changes, you may discontinue using our services.
              </p>
            </div>
          </section>

          {/* Contact Information */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                We welcome your questions, comments, and concerns about privacy. Our dedicated privacy team is here to assist you with any queries regarding your personal information or this Privacy Policy. You can reach us through the following channels:
              </p>
              <div className="bg-red-50 border border-red-200 rounded-lg p-6 mt-4">
                <p className="text-gray-900 font-semibold mb-4">The Red Box</p>
                <p className="text-gray-700 mb-3"><strong>Phone:</strong> +91 89394 44411</p>
                <p className="text-gray-700 mb-3"><strong>Address:</strong> The Red Box, 30, G-B ARIHANT RNR HERITAGE, SHENOY ROAD, NUNGAMBAKKAM, Chennai, Tamil Nadu, 600034</p>
                <p className="text-gray-700"><strong>Hours:</strong> Monday through Sunday, 11:00 AM to 11:00 PM IST</p>
              </div>
              <p className="mt-4">
                Our customer service team is available Monday through Sunday, 11:00 AM to 11:00 PM IST. We strive to respond to all privacy-related inquiries within 48 hours of receipt.
              </p>
            </div>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  );
}
