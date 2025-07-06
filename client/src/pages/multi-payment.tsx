import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { FaShieldAlt, FaLock, FaMobileAlt, FaCreditCard } from "react-icons/fa";
import { SiVisa, SiMastercard, SiAmericanexpress } from "react-icons/si";
import { useToast } from "@/hooks/use-toast";

export default function MultiPayment() {
  const [amount] = useState(39); // Default amount
  const { toast } = useToast();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 backdrop-blur-3xl"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),rgba(255,255,255,0))]"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Complete Your Purchase
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Secure payment powered by IntaSend & Stripe
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Order Summary */}
          <div className="md:col-span-1">
            <Card className="shadow-lg border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FaShieldAlt className="h-5 w-5 text-green-500" />
                  <span>Order Summary</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">NEC Access</span>
                  <span className="font-semibold">${amount}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">Processing Fee</span>
                  <span className="font-semibold">$0</span>
                </div>
                <Separator />
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>Total</span>
                  <span>${amount}</span>
                </div>
                
                {/* What's Included */}
                <div className="mt-6 space-y-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">What's Included:</h4>
                  <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                    <li>✓ Complete NCLEX-RN Preparation</li>
                    <li>✓ TEAS Test Prep Materials</li>
                    <li>✓ HESI Exam Practice</li>
                    <li>✓ Nursing School Test Banks</li>
                    <li>✓ 30-Day Access</li>
                    <li>✓ Progress Tracking</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Security Badges */}
            <div className="mt-6 text-center space-y-3">
              <div className="flex justify-center space-x-4">
                <SiVisa className="h-8 w-12 text-blue-600" />
                <SiMastercard className="h-8 w-12 text-red-500" />
                <SiAmericanexpress className="h-8 w-12 text-blue-500" />
              </div>
              <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                <FaLock className="h-4 w-4" />
                <span>Secured by IntaSend • Bank-Level Encryption</span>
              </div>
            </div>
          </div>

          {/* Payment Form */}
          <div className="md:col-span-2">
            <Card className="shadow-lg border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FaCreditCard className="h-5 w-5 text-blue-600" />
                  <span>Payment Information</span>
                  <Badge variant="secondary" className="ml-2">Secure</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* IntaSend Payment Section */}
                  <div className="text-center space-y-4">
                    <div className="p-6 border-2 border-blue-200 dark:border-blue-800 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                      <FaCreditCard className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        Secure Payment
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                        Pay securely with cards, Apple Pay, Google Pay, or CashApp
                      </p>
                      
                      <div className="flex justify-center">
                        <Button 
                          className="bg-blue-600 hover:bg-blue-700 px-8 py-3 text-lg font-semibold" 
                          onClick={async () => {
                            try {
                              const courseData = JSON.parse(sessionStorage.getItem('mpesa-course') || sessionStorage.getItem('checkout-course') || '{}');
                              
                              const response = await fetch('/api/intasend/payment-request', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({
                                  amount: courseData.price || 39,
                                  currency: 'USD',
                                  courseId: courseData.id
                                })
                              });
                              
                              if (response.status === 401) {
                                // User needs to login first
                                window.location.href = '/api/login';
                                return;
                              }
                              
                              if (response.ok) {
                                const data = await response.json();
                                window.location.href = data.payment_url;
                              } else {
                                throw new Error('Payment request failed');
                              }
                            } catch (error) {
                              console.error('Payment error:', error);
                              // If error, redirect to login
                              window.location.href = '/api/login';
                            }
                          }}
                        >
                          Create Account & Pay
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Payment Options */}
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 border rounded-lg bg-gray-50 dark:bg-gray-800">
                      <FaMobileAlt className="h-5 w-5 text-green-600" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">M-Pesa Mobile Money</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Pay using your mobile phone - no card needed</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3 p-3 border rounded-lg bg-gray-50 dark:bg-gray-800">
                      <FaCreditCard className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">Credit/Debit Cards</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Visa, Mastercard, and American Express accepted</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3 p-3 border rounded-lg bg-gray-50 dark:bg-gray-800">
                      <FaShieldAlt className="h-5 w-5 text-purple-600" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">Secure & Protected</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Bank-level security and fraud protection</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Security Notice */}
                <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                  <div className="flex items-start space-x-3">
                    <FaShieldAlt className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-green-800 dark:text-green-200">
                        Your payment is secure
                      </h4>
                      <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                        IntaSend protects your financial information with industry-leading security and fraud prevention. 
                        Your payment details are encrypted and never shared with merchants.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Additional Information */}
        <div className="max-w-4xl mx-auto mt-8 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            By completing this purchase, you agree to our Terms of Service and Privacy Policy.
            <br />
            Need help? Contact our support team at support@nursingexamscentre.com
          </p>
        </div>
      </div>
    </div>
  );
}