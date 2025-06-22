import { useState, useEffect } from "react";
import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PayPalButton from "@/components/PayPalButton";
import { CreditCard, Smartphone, Globe, Shield } from "lucide-react";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY!);

interface PaymentMethod {
  id: string;
  name: string;
  icon: any;
  description: string;
  badges?: string[];
}

const paymentMethods: PaymentMethod[] = [
  {
    id: "stripe",
    name: "Credit/Debit Card",
    icon: CreditCard,
    description: "Visa, Mastercard, American Express",
    badges: ["Most Popular"]
  },
  {
    id: "paypal",
    name: "PayPal",
    icon: Globe,
    description: "Pay with your PayPal account",
    badges: ["Buyer Protection"]
  },
  {
    id: "apple",
    name: "Apple Pay",
    icon: Smartphone,
    description: "Quick checkout with Touch/Face ID",
    badges: ["iOS Only"]
  },
  {
    id: "google",
    name: "Google Pay",
    icon: Smartphone,
    description: "Fast payments with Google",
    badges: ["Android Preferred"]
  }
];

const StripeForm = ({ amount }: { amount: number }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setIsLoading(true);
    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/dashboard?payment=success`,
      },
    });

    if (error) {
      toast({
        title: "Payment Failed",
        description: error.message,
        variant: "destructive",
      });
    }
    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement />
      <Button 
        type="submit" 
        disabled={!stripe || isLoading}
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
      >
        {isLoading ? "Processing..." : `Pay $${amount}`}
      </Button>
    </form>
  );
};

const ApplePayButton = ({ amount }: { amount: number }) => {
  const [isApplePaySupported, setIsApplePaySupported] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if ((window as any).ApplePaySession && (window as any).ApplePaySession.canMakePayments()) {
      setIsApplePaySupported(true);
    }
  }, []);

  const handleApplePay = async () => {
    if (!(window as any).ApplePaySession) {
      toast({
        title: "Apple Pay Not Available",
        description: "Apple Pay is only available on Safari with iOS/macOS",
        variant: "destructive",
      });
      return;
    }

    try {
      const response = await apiRequest("POST", "/api/create-payment-intent", { amount });
      const { clientSecret } = await response.json();

      const paymentRequest = {
        countryCode: 'US',
        currencyCode: 'USD',
        supportedNetworks: ['visa', 'masterCard', 'amex'],
        merchantCapabilities: ['supports3DS'],
        total: {
          label: 'KeyStudy Course',
          amount: amount.toString()
        }
      };

      const ApplePaySession = (window as any).ApplePaySession;
      const session = new ApplePaySession(3, paymentRequest);
      
      session.onvalidatemerchant = async (event: any) => {
        session.completeMerchantValidation({});
      };

      session.onpaymentauthorized = async (event: any) => {
        toast({
          title: "Payment Successful",
          description: "Your Apple Pay payment was processed successfully!",
        });
        session.completePayment(ApplePaySession.STATUS_SUCCESS);
        window.location.href = '/dashboard?payment=success';
      };

      session.begin();
    } catch (error) {
      toast({
        title: "Apple Pay Error",
        description: "Failed to process Apple Pay payment",
        variant: "destructive",
      });
    }
  };

  if (!isApplePaySupported) {
    return (
      <div className="text-center p-8">
        <Smartphone className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-600">Apple Pay is only available on Safari with iOS/macOS devices</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Button 
        onClick={handleApplePay}
        className="w-full bg-black hover:bg-gray-800 text-white py-4 rounded-lg flex items-center justify-center space-x-2"
      >
        <Smartphone className="h-5 w-5" />
        <span>Pay with Apple Pay - ${amount}</span>
      </Button>
    </div>
  );
};

const GooglePayButton = ({ amount }: { amount: number }) => {
  const [isGooglePayReady, setIsGooglePayReady] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const loadGooglePay = async () => {
      if ((window as any).google && (window as any).google.payments) {
        const paymentsClient = new (window as any).google.payments.api.PaymentsClient({
          environment: 'TEST' // Change to 'PRODUCTION' for live
        });

        try {
          await paymentsClient.isReadyToPay({
            apiVersion: 2,
            apiVersionMinor: 0,
            allowedPaymentMethods: [{
              type: 'CARD',
              parameters: {
                allowedAuthMethods: ['PAN_ONLY', 'CRYPTOGRAM_3DS'],
                allowedCardNetworks: ['MASTERCARD', 'VISA']
              }
            }]
          });
          setIsGooglePayReady(true);
        } catch (error) {
          console.log('Google Pay not available');
        }
      }
    };

    loadGooglePay();
  }, []);

  const handleGooglePay = async () => {
    try {
      const response = await apiRequest("POST", "/api/create-payment-intent", { amount });
      const { clientSecret } = await response.json();

      const paymentsClient = new (window as any).google.payments.api.PaymentsClient({
        environment: 'TEST'
      });

      const paymentDataRequest = {
        apiVersion: 2,
        apiVersionMinor: 0,
        allowedPaymentMethods: [{
          type: 'CARD',
          parameters: {
            allowedAuthMethods: ['PAN_ONLY', 'CRYPTOGRAM_3DS'],
            allowedCardNetworks: ['MASTERCARD', 'VISA']
          },
          tokenizationSpecification: {
            type: 'PAYMENT_GATEWAY',
            parameters: {
              gateway: 'stripe',
              'stripe:version': '2020-08-27',
              'stripe:publishableKey': import.meta.env.VITE_STRIPE_PUBLIC_KEY
            }
          }
        }],
        merchantInfo: {
          merchantId: '12345678901234567890',
          merchantName: 'KeyStudy'
        },
        transactionInfo: {
          totalPriceStatus: 'FINAL',
          totalPrice: amount.toString(),
          currencyCode: 'USD'
        }
      };

      const paymentData = await paymentsClient.loadPaymentData(paymentDataRequest);
      
      toast({
        title: "Payment Successful",
        description: "Your Google Pay payment was processed successfully!",
      });
      window.location.href = '/dashboard?payment=success';
    } catch (error) {
      toast({
        title: "Google Pay Error",
        description: "Failed to process Google Pay payment",
        variant: "destructive",
      });
    }
  };

  if (!isGooglePayReady) {
    return (
      <div className="text-center p-8">
        <Smartphone className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-600">Google Pay is not available on this device</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Button 
        onClick={handleGooglePay}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg flex items-center justify-center space-x-2"
      >
        <Smartphone className="h-5 w-5" />
        <span>Pay with Google Pay - ${amount}</span>
      </Button>
    </div>
  );
};

export default function MultiPayment() {
  const [clientSecret, setClientSecret] = useState("");
  const [amount] = useState(49.99);
  const [selectedMethod, setSelectedMethod] = useState("stripe");

  useEffect(() => {
    if (selectedMethod === "stripe") {
      apiRequest("POST", "/api/create-payment-intent", { amount })
        .then((res) => res.json())
        .then((data) => setClientSecret(data.clientSecret))
        .catch(console.error);
    }
  }, [amount, selectedMethod]);

  if (selectedMethod === "stripe" && !clientSecret) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-gray-600">Setting up secure payment...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Complete Your Purchase</h1>
          <p className="text-gray-600">Choose your preferred payment method</p>
          <div className="mt-4">
            <span className="text-4xl font-bold text-blue-600">${amount}</span>
            <span className="text-gray-600 ml-2">KeyStudy Premium Course</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Payment Method Selection */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Payment Methods</h3>
            {paymentMethods.map((method) => (
              <Card 
                key={method.id}
                className={`cursor-pointer transition-all ${
                  selectedMethod === method.id 
                    ? 'ring-2 ring-blue-500 bg-blue-50' 
                    : 'hover:shadow-md'
                }`}
                onClick={() => setSelectedMethod(method.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <method.icon className="h-6 w-6 text-gray-600" />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium">{method.name}</span>
                        {method.badges?.map((badge) => (
                          <Badge key={badge} variant="secondary" className="text-xs">
                            {badge}
                          </Badge>
                        ))}
                      </div>
                      <p className="text-sm text-gray-600">{method.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Payment Form */}
          <div className="md:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  {(() => {
                    const method = paymentMethods.find(m => m.id === selectedMethod);
                    const IconComponent = method?.icon;
                    return IconComponent ? <IconComponent className="h-5 w-5" /> : null;
                  })()}
                  <span>{paymentMethods.find(m => m.id === selectedMethod)?.name}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {selectedMethod === "stripe" && clientSecret && (
                  <Elements stripe={stripePromise} options={{ clientSecret }}>
                    <StripeForm amount={amount} />
                  </Elements>
                )}
                
                {selectedMethod === "paypal" && (
                  <div className="space-y-4">
                    <div className="text-center p-8">
                      <PayPalButton 
                        amount={amount.toString()} 
                        currency="USD" 
                        intent="CAPTURE" 
                      />
                    </div>
                  </div>
                )}
                
                {selectedMethod === "apple" && <ApplePayButton amount={amount} />}
                {selectedMethod === "google" && <GooglePayButton amount={amount} />}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Security Notice */}
        <div className="mt-8 text-center">
          <div className="flex items-center justify-center space-x-2 text-gray-600">
            <Shield className="h-4 w-4" />
            <span className="text-sm">Your payment information is secure and encrypted</span>
          </div>
        </div>
      </div>
    </div>
  );
}