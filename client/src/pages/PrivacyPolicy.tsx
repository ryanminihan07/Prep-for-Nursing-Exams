import { Link } from "wouter";
import { ArrowLeft, Mail } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-green-600 text-white py-8">
        <div className="container mx-auto px-4">
          <Link href="/">
            <div className="flex items-center text-white hover:text-green-200 transition-colors mb-4 cursor-pointer">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Home
            </div>
          </Link>
          <h1 className="text-3xl font-bold">Privacy Policy</h1>
          <p className="text-green-100 mt-2">How we protect and handle your personal information</p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm border p-8">
          <div className="prose prose-lg max-w-none">
            <div className="text-sm text-gray-600 mb-8">
              <p><strong>Effective Date:</strong> August 7, 2025</p>
              <p><strong>Last Updated:</strong> August 7, 2025</p>
            </div>

            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Prep for Nursing Exams is committed to protecting your privacy. This Privacy Policy outlines how we collect, use, and protect your personal information when you use our website and services.
            </p>

            <p className="text-gray-700 mb-8">
              This Privacy Policy incorporates applicable standards under the General Data Protection Regulation (GDPR) and California Consumer Privacy Act (CCPA) where applicable.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Information We Collect</h2>
            <p className="text-gray-700 mb-4">We may collect the following information when you interact with our website:</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
              <li><strong>Personal Information:</strong> Name, email address, phone number, and billing details when registering or making a payment.</li>
              <li><strong>Usage Data:</strong> IP address, browser type, operating system, and pages visited through analytics tools like Google Analytics.</li>
              <li><strong>Payment Information:</strong> Processed securely through IntaSend; we do not store your full credit/debit card details.</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. How We Use Your Information</h2>
            <p className="text-gray-700 mb-4">We may use your information to:</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
              <li>Provide access to course materials and learning content.</li>
              <li>Process transactions and manage payments.</li>
              <li>Communicate with you about updates, offers, and service-related messages.</li>
              <li>Analyze and improve website performance using analytics tools.</li>
              <li>Comply with legal obligations and enforce our Terms of Service.</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Sharing of Information</h2>
            <p className="text-gray-700 mb-4">We do not sell your personal data.</p>
            <p className="text-gray-700 mb-4">We may share your data with:</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
              <li>Service Providers (e.g., Google Analytics, IntaSend) to support platform operations.</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Legal Basis for Processing (GDPR Compliance)</h2>
            <p className="text-gray-700 mb-4">For users in the European Economic Area (EEA), we process your personal data under the following lawful bases:</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
              <li>Your consent</li>
              <li>Performance of a contract</li>
              <li>Compliance with a legal obligation</li>
              <li>Our legitimate interests</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">5. Your Rights</h2>
            <p className="text-gray-700 mb-4">Under the GDPR, and CCPA, you may:</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
              <li>Access and request a copy of your personal data</li>
              <li>Request correction or deletion of your information</li>
              <li>Object to or restrict processing</li>
              <li>Withdraw consent at any time (for consent-based processing)</li>
              <li>Request data portability (EU residents)</li>
              <li>Opt out of sale of personal data (California residents)</li>
            </ul>
            <p className="text-gray-700 mb-6">
              To exercise any of these rights, email us at contact@prepfornursingexams.com.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">6. Cookies and Tracking</h2>
            <p className="text-gray-700 mb-6">
              We use cookies and similar technologies to enhance user experience. You can manage cookie preferences through our{" "}
              <Link href="/cookie-policy">
                <span className="text-green-600 hover:text-green-700 underline cursor-pointer">Cookie Policy</span>
              </Link>.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">7. Data Retention</h2>
            <p className="text-gray-700 mb-6">
              We retain personal data only for as long as necessary to provide services, comply with legal obligations, and resolve disputes.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">8. Children's Privacy</h2>
            <p className="text-gray-700 mb-6">
              Our services are intended for individuals 16 years and older. We do not knowingly collect personal data from minors.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">9. Security</h2>
            <p className="text-gray-700 mb-6">
              We implement reasonable and appropriate security measures to protect your data against loss, misuse, or unauthorized access.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">10. Changes to This Policy</h2>
            <p className="text-gray-700 mb-6">
              We may update this Privacy Policy periodically. Updates will be posted on this page with a new "Effective Date."
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">11. Contact Us</h2>
            <p className="text-gray-700 mb-4">
              If you have any questions or wish to exercise your rights, contact us at:
            </p>
            <div className="flex items-center text-green-600 font-medium">
              <Mail className="h-5 w-5 mr-2" />
              contact@prepfornursingexams.com
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}