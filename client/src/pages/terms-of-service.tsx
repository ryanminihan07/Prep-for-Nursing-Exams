export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">Terms of Service</h1>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 prose max-w-none">
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            <strong>Last updated:</strong> December 25, 2024
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Acceptance of Terms</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            By accessing and using Nursing Exams Centre, you accept and agree to be bound by the terms and provision of this agreement.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Use of the Service</h2>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 mb-6 space-y-2">
            <li>You must be at least 18 years old to use our services</li>
            <li>You are responsible for maintaining the confidentiality of your account</li>
            <li>You agree to use our platform only for lawful educational purposes</li>
            <li>You will not share your account credentials with others</li>
          </ul>
          
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Payment Terms</h2>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 mb-6 space-y-2">
            <li>Course fees are payable in advance via PayPal</li>
            <li>All payments are in USD unless otherwise specified</li>
            <li>Refunds are provided according to our refund policy</li>
            <li>Course access is activated upon successful payment verification</li>
          </ul>
          
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Intellectual Property</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            All content, including practice questions, study materials, and course content, is the intellectual property of Nursing Exams Centre and is protected by copyright laws.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Refund Policy</h2>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 mb-6 space-y-2">
            <li>Full refund within 7 days of purchase if less than 20% of content accessed</li>
            <li>No refunds after 30 days from purchase date</li>
            <li>Refunds processed via original payment method within 5-10 business days</li>
          </ul>
          
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Limitation of Liability</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Nursing Exams Centre provides educational materials and practice questions. We do not guarantee exam success and are not liable for exam results.
          </p>
          
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Contact Information</h2>
          <p className="text-gray-600 dark:text-gray-300">
            For questions about these Terms of Service, contact us at:
            <br />
            Email: legal@nursingexamscentre.com
            <br />
            Phone: +254-712-345678
            <br />
            Address: Nursing Exams Centre, Kimathi Street, CBD, Nairobi 00100, Kenya
          </p>
        </div>
      </div>
    </div>
  );
}