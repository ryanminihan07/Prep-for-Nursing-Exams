import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Loader2, CreditCard, Shield, CheckCircle, Lock } from "lucide-react";
import { PRODUCT_PRICING } from "@shared/pricing";

// Declare IntaSend type
declare global {
  interface Window {
    IntaSend: any;
  }
}

// Force production rebuild - Updated for IntaSend v4.0.7 compatibility
export default function IntaSendCheckout() {
  const [location] = useLocation();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [sdkLoaded, setSdkLoaded] = useState(false);
  const [userDetails, setUserDetails] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  // Parse URL parameters from window.location for better reliability
  const params = new URLSearchParams(window.location.search);
  const product = params.get("product") as "HESI" | "TEAS" | "NCLEX";
  const subscriptionType = params.get("type") as "1-month" | "3-month";
  
  console.log("Checkout params:", { product, subscriptionType, search: window.location.search });

  // Load IntaSend SDK
  useEffect(() => {
    // Check if already loaded
    if (window.IntaSend) {
      setSdkLoaded(true);
      console.log('IntaSend SDK already loaded');
      return;
    }

    // Try multiple CDN sources with cache busting
    const loadIntaSend = async () => {
      const timestamp = Date.now();
      const sources = [
        `https://unpkg.com/intasend-inlinejs-sdk@4.0.7/build/intasend-inline.js?v=${timestamp}`,
        `https://cdn.jsdelivr.net/npm/intasend-inlinejs-sdk@4.0.7/build/intasend-inline.js?v=${timestamp}`,
        'https://unpkg.com/intasend-inlinejs-sdk@4.0.7/build/intasend-inline.js',
        'https://cdn.jsdelivr.net/npm/intasend-inlinejs-sdk@4.0.7/build/intasend-inline.js'
      ];

      for (const src of sources) {
        console.log('Trying to load IntaSend from:', src);
        
        const script = document.createElement('script');
        script.src = src;
        script.type = 'text/javascript';
        script.crossOrigin = 'anonymous';
        // Force no cache for this critical script
        script.setAttribute('cache', 'no-cache');
        
        const loadPromise = new Promise((resolve, reject) => {
          script.onload = () => {
            console.log('Script loaded from:', src);
            // Wait a bit longer for initialization across different browsers
            setTimeout(() => {
              if (window.IntaSend && typeof window.IntaSend === 'function') {
                console.log('IntaSend SDK ready!');
                setSdkLoaded(true);
                resolve(true);
              } else {
                console.warn('IntaSend not available from:', src);
                reject();
              }
            }, 500); // Increased timeout for slower connections
          };
          
          script.onerror = (error) => {
            console.warn('Failed to load from:', src, error);
            reject();
          };
        });

        document.head.appendChild(script);
        
        try {
          await loadPromise;
          return; // Success, exit
        } catch {
          // Remove failed script and try next
          if (document.head.contains(script)) {
            document.head.removeChild(script);
          }
        }
      }
      
      // All sources failed
      console.error('Failed to load IntaSend from all sources');
      setError('Payment system unavailable');
      toast({
        title: "Loading Error",
        description: "Payment system is temporarily unavailable. Please try again later.",
        variant: "destructive",
      });
    };

    loadIntaSend();
  }, [toast]);

  // Fetch user details
  useEffect(() => {
    // Check if we have stored user data first (from recent registration)
    const storedUserData = sessionStorage.getItem('user-data');
    if (storedUserData) {
      try {
        const userData = JSON.parse(storedUserData);
        console.log('Using stored user data immediately:', userData);
        setUserDetails(userData);
        // Still try to fetch from server to verify session
        setTimeout(() => {
          fetchUserDetails();
        }, 1000);
        return;
      } catch (e) {
        console.error('Failed to parse stored user data:', e);
      }
    }
    
    // Add a delay to allow session cookie to be set properly
    setTimeout(() => {
      fetchUserDetails();
    }, 500);
  }, []);

  useEffect(() => {
    if (!product || !subscriptionType) {
      console.error("Missing params:", { product, subscriptionType });
      setError("Missing product or subscription information");
      toast({
        title: "Invalid Request",
        description: "Missing product or subscription information. Please select a package first.",
        variant: "destructive",
      });
    }
  }, [product, subscriptionType]);

  const fetchUserDetails = async () => {
    try {
      // Check if user just registered (coming from registration page)
      const userEmail = sessionStorage.getItem('user-email');
      const checkoutProduct = sessionStorage.getItem('checkout-product');
      const userData = sessionStorage.getItem('user-data');
      
      console.log('Checking for recent registration:', { userEmail, checkoutProduct, userData });
      
      const response = await fetch("/api/auth/me", {
        method: "GET",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        }
      });
      
      console.log('Auth check response:', response.status);
      
      if (response.ok) {
        const userData = await response.json();
        console.log('User authenticated:', userData);
        setUserDetails(userData);
        
        // Clear registration data after successful auth
        if (userEmail) {
          sessionStorage.removeItem('user-email');
          sessionStorage.removeItem('user-data');
        }
      } else if (response.status === 401) {
        // If we have registration data, try to re-authenticate with more retries
        if (userEmail && checkoutProduct) {
          console.log('User just registered, retrying authentication...');
          let retryCount = 0;
          const maxRetries = 3;
          
          const retryAuth = async () => {
            try {
              console.log(`Retry attempt ${retryCount + 1}/${maxRetries}...`);
              const retryResponse = await fetch("/api/auth/me", {
                method: "GET",
                credentials: "include",
                headers: {
                  "Content-Type": "application/json",
                  "Accept": "application/json"
                }
              });
              
              console.log(`Retry response status:`, retryResponse.status);
              
              if (retryResponse.ok) {
                const userData = await retryResponse.json();
                console.log('Authentication successful on retry:', retryCount + 1);
                setUserDetails(userData);
                sessionStorage.removeItem('user-email');
                sessionStorage.removeItem('checkout-product');
                return;
              }
              
              retryCount++;
              if (retryCount < maxRetries) {
                console.log(`Authentication retry ${retryCount}/${maxRetries}...`);
                setTimeout(retryAuth, 1500); // Increase delay between retries
              } else {
                // All retries failed, check if we have session storage data
                const storedUserData = sessionStorage.getItem('user-data');
                if (storedUserData) {
                  try {
                    const userData = JSON.parse(storedUserData);
                    console.log('Using stored user data as fallback:', userData);
                    setUserDetails(userData);
                    sessionStorage.removeItem('user-data');
                    sessionStorage.removeItem('user-email');
                    sessionStorage.removeItem('checkout-product');
                    return;
                  } catch (e) {
                    console.error('Failed to parse stored user data:', e);
                  }
                }
                
                // Redirect to login only if no fallback works
                console.log('All authentication retries failed, redirecting to login');
                toast({
                  title: "Session Error",
                  description: "Authentication failed. Please log in to continue.",
                  variant: "destructive",
                });
                setTimeout(() => {
                  window.location.href = `/login?redirect=/intasend-checkout?product=${product}%26type=${subscriptionType}`;
                }, 2000);
              }
            } catch (error) {
              console.error('Retry authentication error:', error);
              retryCount++;
              if (retryCount < maxRetries) {
                setTimeout(retryAuth, 1500);
              }
            }
          };
          
          setTimeout(retryAuth, 1000);
        } else {
          // Check if we have stored user data as a last resort
          const storedUserData = sessionStorage.getItem('user-data');
          if (storedUserData) {
            try {
              const userData = JSON.parse(storedUserData);
              console.log('Using stored user data for authentication:', userData);
              setUserDetails(userData);
              sessionStorage.removeItem('user-data');
              return;
            } catch (e) {
              console.error('Failed to parse stored user data:', e);
            }
          }
          
          // No registration data, show login option for returning users
          toast({
            title: "Authentication Required", 
            description: "Please log in or register to continue with payment.",
            variant: "destructive",
          });
          setTimeout(() => {
            // Redirect to login with fallback to register
            window.location.href = `/login?redirect=/intasend-checkout?product=${product}%26type=${subscriptionType}`;
          }, 2000);
        }
      }
    } catch (error) {
      console.error("Error fetching user:", error);
      setError("Failed to verify authentication");
    }
  };

  const handleInlinePayment = async () => {
    console.log('Payment button clicked');
    console.log('SDK loaded:', sdkLoaded);
    console.log('IntaSend available:', !!window.IntaSend);
    console.log('User details:', userDetails);
    console.log('Product:', product, 'Type:', subscriptionType);
    
    if (!sdkLoaded || !window.IntaSend) {
      toast({
        title: "Payment System Not Ready",
        description: "Please wait a moment and try again.",
        variant: "destructive",
      });
      return;
    }

    if (!userDetails) {
      toast({
        title: "Authentication Required",
        description: "Please log in to continue.",
        variant: "destructive",
      });
      return;
    }

    if (!product || !subscriptionType) {
      toast({
        title: "Invalid Request",
        description: "Missing product information.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    
    try {
      // First, get payment data from server
      const initResponse = await fetch("/api/payment/intasend-init", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ product, subscriptionType })
      });

      if (!initResponse.ok) {
        const error = await initResponse.json();
        throw new Error(error.message || "Failed to initialize payment");
      }

      const { paymentData } = await initResponse.json();
      console.log('Payment data from server:', paymentData);
      
      // Initialize IntaSend with your public key
      const publicKey = import.meta.env.VITE_INTASEND_PUBLIC_KEY || 'ISPubKey_live_91a1f134-89e9-466e-bba5-c7a133f21334';
      console.log('Using IntaSend public key:', publicKey.substring(0, 20) + '...');
      
      // Create a temporary button element for IntaSend to bind to first
      const tempButton = document.createElement('button');
      tempButton.className = 'intaSendPayButton';
      tempButton.setAttribute('data-amount', String(paymentData.amount));
      tempButton.setAttribute('data-currency', paymentData.currency);
      tempButton.setAttribute('data-email', paymentData.email);
      tempButton.setAttribute('data-first_name', paymentData.first_name);
      tempButton.setAttribute('data-last_name', paymentData.last_name);
      tempButton.setAttribute('data-phone_number', paymentData.phone_number);
      tempButton.setAttribute('data-api_ref', paymentData.api_ref);
      tempButton.setAttribute('data-comment', paymentData.comment);
      tempButton.style.display = 'none';
      
      // Add button to DOM first
      document.body.appendChild(tempButton);
      console.log('Temporary payment button added to DOM');

      // Initialize IntaSend with proper setup according to v4 documentation
      const intasendInstance = new window.IntaSend({
        publicAPIKey: publicKey,
        live: true // Production mode
      })
      .on("COMPLETE", async (results: any) => {
        console.log("Payment successful:", results);
        setLoading(false);
        
        // Save payment to backend
        try {
          await fetch("/api/payment/confirm-subscription", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
              product,
              subscriptionType,
              paymentId: results.tracking_id,
              amount: paymentData.amount,
              apiRef: paymentData.api_ref
            })
          });
          
          toast({
            title: "Payment Successful!",
            description: "Your subscription has been activated.",
          });
          
          setTimeout(() => {
            window.location.href = "/payment-success";
          }, 2000);
        } catch (error) {
          console.error("Error confirming payment:", error);
        }
        
        // Clean up button
        if (document.body.contains(tempButton)) {
          document.body.removeChild(tempButton);
        }
      })
      .on("FAILED", (results: any) => {
        console.log("Payment failed:", results);
        setLoading(false);
        toast({
          title: "Payment Failed",
          description: "Your payment could not be processed. Please try again.",
          variant: "destructive",
        });
        
        // Clean up button
        if (document.body.contains(tempButton)) {
          document.body.removeChild(tempButton);
        }
      })
      .on("CLOSED", () => {
        console.log("Payment modal closed");
        setLoading(false);
        
        // Clean up button
        if (document.body.contains(tempButton)) {
          document.body.removeChild(tempButton);
        }
      })
      .on("IN-PROGRESS", () => {
        console.log("Payment in progress...");
      });

      console.log('IntaSend instance created with all event handlers');
      
      // Give IntaSend a moment to scan and bind to buttons, then trigger
      setTimeout(() => {
        console.log('Triggering payment button click...');
        tempButton.click();
        console.log('Payment button clicked - modal should open now');
      }, 500);

    } catch (error: any) {
      console.error('Payment error:', error);
      toast({
        title: "Payment Error",
        description: error.message || "An error occurred during payment processing.",
        variant: "destructive",
      });
      setLoading(false);
    }
  };



  const productInfo = product && subscriptionType ? PRODUCT_PRICING[product][subscriptionType] : null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-green-50 py-8">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Complete Your Payment</h1>
          <p className="text-gray-600">Secure payment powered by IntaSend</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Order Summary - Left Side */}
          <div className="md:col-span-1">
            <Card className="sticky top-4">
              <CardHeader className="bg-green-50">
                <CardTitle className="text-lg">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                {productInfo && (
                  <>
                    <div className="space-y-3">
                      <div>
                        <p className="font-semibold text-gray-900">{product} Exam Prep</p>
                        <p className="text-sm text-gray-600">
                          {subscriptionType === "1-month" ? "1 Month" : "3 Months"} Access
                        </p>
                      </div>
                      
                      <div className="border-t pt-3">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Subtotal:</span>
                          <span className="font-semibold">
                            ${(productInfo.price / 100).toFixed(0)}
                          </span>
                        </div>
                      </div>
                      
                      <div className="border-t pt-3">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-900">Total:</span>
                          <span className="text-2xl font-bold text-green-600">
                            ${(productInfo.price / 100).toFixed(0)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 space-y-3">
                      <div className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div className="text-sm text-gray-600">
                          <p className="font-semibold">Instant Access</p>
                          <p>Start studying immediately after payment</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-2">
                        <Shield className="h-5 w-5 text-green-600 mt-0.5" />
                        <div className="text-sm text-gray-600">
                          <p className="font-semibold">Secure Payment</p>
                          <p>Your information is protected</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-2">
                        <CreditCard className="h-5 w-5 text-green-600 mt-0.5" />
                        <div className="text-sm text-gray-600">
                          <p className="font-semibold">Multiple Payment Options</p>
                          <p>Cards, Apple Pay, Google Pay & more</p>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Payment Form - Right Side */}
          <div className="md:col-span-2">
            <Card>
              <CardContent className="p-0">
                {!sdkLoaded ? (
                  <div className="text-center py-16">
                    <Loader2 className="h-12 w-12 animate-spin text-green-600 mx-auto mb-4" />
                    <p className="text-gray-600">Loading payment system...</p>
                    <p className="text-sm text-gray-500 mt-2">Please wait while we prepare secure checkout...</p>
                  </div>
                ) : userDetails ? (
                  <div className="p-6 space-y-6">
                    {/* Payment Information */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">
                        Ready to Complete Payment
                      </h3>
                      <div className="space-y-3 mb-6">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Name:</span>
                          <span className="font-medium">{userDetails.firstName || 'Student'} {userDetails.lastName || ''}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Email:</span>
                          <span className="font-medium">{userDetails.email}</span>
                        </div>
                      </div>
                      
                      <Button 
                        onClick={handleInlinePayment}
                        disabled={loading || !sdkLoaded}
                        className="w-full bg-green-600 hover:bg-green-700 text-white py-6 text-lg font-semibold"
                      >
                        {loading ? (
                          <div className="flex items-center justify-center">
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Processing Payment...
                          </div>
                        ) : (
                          <div className="flex items-center justify-center">
                            <Lock className="mr-2 h-5 w-5" />
                            Pay ${productInfo ? (productInfo.price / 100).toFixed(0) : '0'} Now
                          </div>
                        )}
                      </Button>
                      
                      <p className="text-xs text-gray-500 text-center mt-4">
                        Payment will open in a secure modal on this page
                      </p>
                    </div>
                    
                    <div className="border-t pt-6">
                      <h4 className="font-semibold text-gray-900 mb-3">What happens next?</h4>
                      <ol className="space-y-2 text-sm text-gray-600">
                        <li>1. Click the payment button above</li>
                        <li>2. Complete payment in the secure IntaSend modal</li>
                        <li>3. Your subscription will be activated instantly</li>
                        <li>4. Start studying immediately</li>
                      </ol>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <Loader2 className="h-12 w-12 animate-spin text-green-600 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">Verifying your account...</p>
                    <p className="text-sm text-gray-500 mb-6">
                      {sessionStorage.getItem('user-email') || sessionStorage.getItem('user-data') ? 
                        "Just registered? We're confirming your login..." : 
                        "Please wait while we check your authentication..."
                      }
                    </p>
                    {error && !sessionStorage.getItem('user-data') && (
                      <>
                        <p className="text-red-600 mb-4">{error}</p>
                        <p className="text-sm text-gray-500 mb-6">
                          Already have an account? Please log in. New user? Register below.
                        </p>
                        {error.includes("Missing product") ? (
                          <Button 
                            onClick={() => window.location.href = '/packages'}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            Select a Package
                          </Button>
                        ) : (
                          <div className="space-y-3">
                            <Button 
                              onClick={() => window.location.href = `/login?redirect=/intasend-checkout?product=${product}%26type=${subscriptionType}`}
                              className="bg-green-600 hover:bg-green-700 w-full"
                            >
                              Log In to Existing Account
                            </Button>
                            <Button 
                              onClick={() => window.location.href = `/register?product=${product}&package=${subscriptionType}`}
                              variant="outline"
                              className="w-full"
                            >
                              Create New Account
                            </Button>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="mt-4 text-center text-sm text-gray-500">
              <p>Having trouble? Contact us at support@prepfornursingexams.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}