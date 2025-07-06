import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CreditCard, Smartphone, Building2, Globe, DollarSign, Shield } from "lucide-react";

export default function PaymentOptions() {
  const paymentMethods = [
    {
      name: "IntaSend (M-Pesa)",
      description: "Kenya's leading mobile money payment solution",
      icon: Smartphone,
      features: ["Mobile money payments", "No card needed", "Instant transactions", "Kenya optimized"],
      integration: "Easy",
      fees: "1.5% + KES 10",
      supported: true,
      color: "green"
    },
    {
      name: "Stripe Cards",
      description: "Secure credit and debit card processing",
      icon: CreditCard,
      features: ["Global card acceptance", "3D Secure", "Instant processing", "Multiple currencies"],
      integration: "Easy",
      fees: "2.9% + $0.30",
      supported: true,
      color: "blue"
    },
    {
      name: "Google Pay", 
      description: "Fast checkout for Android users",
      icon: Smartphone,
      features: ["One-tap payments", "Secure tokenization", "Android integration", "Quick setup"],
      integration: "Medium",
      fees: "Same as card processor",
      supported: false,
      color: "green"
    },
    {
      name: "Square",
      description: "Complete payment solution",
      icon: Building2,
      features: ["In-person & online", "Inventory management", "Analytics dashboard", "No monthly fees"],
      integration: "Easy",
      fees: "2.9% + $0.30",
      supported: false,
      color: "purple"
    },
    {
      name: "Authorize.Net",
      description: "Enterprise payment gateway",
      icon: Shield,
      features: ["Advanced fraud detection", "Recurring billing", "Virtual terminal", "24/7 support"],
      integration: "Complex",
      fees: "$25/month + 2.9%",
      supported: false,
      color: "red"
    },
    {
      name: "Braintree",
      description: "PayPal's developer-focused platform",
      icon: CreditCard,
      features: ["Multiple payment methods", "Vault storage", "Advanced reporting", "Mobile SDKs"],
      integration: "Medium",
      fees: "2.9% + $0.30",
      supported: false,
      color: "indigo"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Payment Method Options</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from multiple secure payment processors to best serve your students
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {paymentMethods.map((method, index) => (
            <Card key={index} className={`relative overflow-hidden ${method.supported ? 'ring-2 ring-green-500' : ''}`}>
              {method.supported && (
                <Badge className="absolute top-4 right-4 bg-green-500 text-white">
                  Active
                </Badge>
              )}
              
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-3">
                  <div className={`p-3 rounded-lg bg-${method.color}-100`}>
                    <method.icon className={`h-6 w-6 text-${method.color}-600`} />
                  </div>
                  <div>
                    <CardTitle className="text-xl">{method.name}</CardTitle>
                    <p className="text-sm text-gray-600">{method.description}</p>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Features:</h4>
                  <ul className="space-y-1">
                    {method.features.map((feature, idx) => (
                      <li key={idx} className="text-sm text-gray-600 flex items-center">
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-900">Integration:</span>
                    <div className={`inline-block ml-2 px-2 py-1 rounded text-xs ${
                      method.integration === 'Easy' ? 'bg-green-100 text-green-700' :
                      method.integration === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {method.integration}
                    </div>
                  </div>
                  <div>
                    <span className="font-medium text-gray-900">Fees:</span>
                    <div className="text-gray-600 text-xs mt-1">{method.fees}</div>
                  </div>
                </div>
                
                <Button 
                  className="w-full" 
                  variant={method.supported ? "default" : "outline"}
                  disabled={method.supported}
                >
                  {method.supported ? "Currently Active" : "Set Up Integration"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <Card className="p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Integration Recommendations</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">For Educational Platforms:</h4>
                <p className="text-gray-600 mb-3">
                  PayPal is ideal for educational platforms as it's widely trusted by students globally and offers buyer protection.
                </p>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>Recommended:</strong> Stripe + PayPal combination provides maximum payment coverage and flexibility.
                  </p>
                </div>
              </div>
              
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Mobile-First Approach:</h4>
                <p className="text-gray-600 mb-3">
                  Add Apple Pay and Google Pay for mobile users who prefer quick, secure checkout.
                </p>
              </div>
              
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Enterprise Features:</h4>
                <p className="text-gray-600 mb-3">
                  For advanced fraud protection and enterprise-grade features, consider Authorize.Net or Braintree.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}