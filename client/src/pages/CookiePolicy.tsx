import { Link } from "wouter";
import { ArrowLeft, Mail } from "lucide-react";

export default function CookiePolicy() {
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
          <h1 className="text-3xl font-bold">Cookie Policy</h1>
          <p className="text-green-100 mt-2">How we use cookies and tracking technologies</p>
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
              This Cookie Policy explains how Prep for Nursing Exams uses cookies and similar technologies on our website www.prepfornursingexams.com to improve user experience, analyze site traffic, and offer targeted content.
            </p>

            <p className="text-gray-700 font-medium mb-8">
              By continuing to use our Website, you consent to the use of cookies as described in this policy.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. What Are Cookies?</h2>
            <p className="text-gray-700 mb-6">
              Cookies are small text files that are stored on your device (computer, tablet, or mobile) when you visit a website. They are widely used to help websites function efficiently, as well as to provide reporting information and personalized experiences.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. How We Use Cookies</h2>
            <p className="text-gray-700 mb-4">We use cookies for the following purposes:</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
              <li><strong>Essential Cookies</strong> – Necessary for the functioning of the Website (e.g., login, navigation).</li>
              <li><strong>Analytics Cookies</strong> – Used to collect data about how visitors use our Website. We use Google Analytics to understand user behavior and improve performance.</li>
              <li><strong>Functional Cookies</strong> – Remember your preferences and settings to personalize your experience.</li>
              <li><strong>Third-Party Cookies</strong> – May be set by services such as IntaSend for payment or security purposes.</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Third-Party Services</h2>
            <p className="text-gray-700 mb-4">We use the following third-party services that may place cookies on your device:</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
              <li><strong>Google Analytics</strong> – Collects anonymous usage data to help us analyze web traffic and user behavior.</li>
              <li><strong>IntaSend</strong> – Used for secure payment processing and may set cookies to function properly.</li>
            </ul>
            <p className="text-gray-700 mb-6">
              These providers have their own privacy and cookie policies. We encourage you to review them.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Your Consent</h2>
            <p className="text-gray-700 mb-4">
              When you first visit our Website, a cookie banner will appear requesting your consent to use cookies. You may choose to:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
              <li>Accept all cookies</li>
              <li>Customize cookie settings</li>
              <li>Reject non-essential cookies</li>
            </ul>
            <p className="text-gray-700 mb-6">
              Your continued use of our Website implies consent to our cookie usage as defined here.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">5. Managing and Disabling Cookies</h2>
            <p className="text-gray-700 mb-4">
              You can manage or disable cookies at any time by adjusting your browser settings. Please note, disabling certain cookies may affect the functionality and performance of our Website.
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
              <li><strong>For Chrome:</strong> Settings &gt; Privacy and security &gt; Cookies and other site data</li>
              <li><strong>For Firefox:</strong> Options &gt; Privacy &amp; Security &gt; Cookies and Site Data</li>
              <li><strong>For Safari:</strong> Preferences &gt; Privacy &gt; Manage Website Data</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">6. Changes to This Cookie Policy</h2>
            <p className="text-gray-700 mb-6">
              We may update this Cookie Policy from time to time. Changes will be posted on this page with a revised "Last Updated" date.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">7. Contact Us</h2>
            <p className="text-gray-700 mb-4">
              If you have any questions about our use of cookies or this Cookie Policy, please contact us at:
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