import { Link } from "wouter";
import { ArrowLeft, Mail } from "lucide-react";

export default function TermsOfService() {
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
          <h1 className="text-3xl font-bold">Terms of Service</h1>
          <p className="text-green-100 mt-2">Your agreement to use our services</p>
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

            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Welcome to Prep for Nursing Exams. These Terms of Service ("Terms") govern your access to and use of our website, services, and digital content available at www.prepfornursingexams.com. By accessing or using our Website, you agree to be bound by these Terms.
            </p>

            <p className="text-gray-700 font-medium mb-8">
              If you do not agree to these Terms, please do not use our services.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Use of Our Services</h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
              <li>You must be at least 16 years of age to use our Website.</li>
              <li>By registering or purchasing on our platform, you agree to provide accurate, complete, and updated information.</li>
              <li>You are responsible for maintaining the confidentiality of your login credentials and for all activities that occur under your account.</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Educational Content Disclaimer</h2>
            <p className="text-gray-700 mb-4">
              All content provided on Prep for Nursing Exams is for educational and informational purposes only and is not intended as a substitute for professional medical advice, diagnosis, or treatment.
            </p>
            <p className="text-gray-700 mb-6">
              Always seek the advice of a licensed healthcare provider with any questions you may have regarding your health or a medical condition.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Intellectual Property</h2>
            <p className="text-gray-700 mb-4">
              All content on this Website including but not limited to text, graphics, logos, videos, software, and course materials, is the property of Prep for Nursing Exams and protected by copyright and other intellectual property laws.
            </p>
            <p className="text-gray-700 mb-6">
              You may not reproduce, distribute, or use our content without express written permission.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Payments & Refunds</h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
              <li>Payments are processed securely through IntaSend.</li>
              <li>All fees are clearly displayed at the time of registration or purchase.</li>
              <li><strong>Refund Policy:</strong> Due to the digital nature of our materials, all sales are final unless otherwise stated.</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">5. Prohibited Activities</h2>
            <p className="text-gray-700 mb-4">You agree not to:</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
              <li>Use the Website for unlawful or fraudulent purposes.</li>
              <li>Share, resell, or distribute course materials without permission.</li>
              <li>Interfere with or disrupt the Website's security or performance.</li>
              <li>Attempt to access other users' data or accounts.</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">6. Modification and Termination</h2>
            <p className="text-gray-700 mb-4">We reserve the right to:</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
              <li>Modify or discontinue the Website (or any part of it) without notice.</li>
              <li>Suspend or terminate your access to the Website if you breach these Terms.</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">7. Limitation of Liability</h2>
            <p className="text-gray-700 mb-4">
              To the fullest extent permitted by law, Prep for Nursing Exams shall not be liable for any direct, indirect, incidental, special, or consequential damages arising from:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
              <li>Your use of or inability to use the Website or services</li>
              <li>Any unauthorized access to or use of our servers and personal data</li>
              <li>Any bugs, viruses, or harmful code transmitted through our platform</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">8. Indemnification</h2>
            <p className="text-gray-700 mb-6">
              You agree to indemnify and hold harmless Prep for Nursing Exams, its owners, partners, and affiliates from and against any claims, damages, losses, liabilities, and expenses arising from your use of the Website or violation of these Terms.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">9. Third-Party Services</h2>
            <p className="text-gray-700 mb-6">
              We may integrate third-party services such as Google Analytics and IntaSend for analytics and payment processing. Your use of those services is subject to their respective privacy policies and terms.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">10. Governing Law</h2>
            <p className="text-gray-700 mb-6">
              These Terms shall be governed by and construed in accordance with the laws of the USA, without regard to its conflict of law principles.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">11. Contact Information</h2>
            <p className="text-gray-700 mb-4">
              If you have any questions about these Terms, contact us at:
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