import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Smartphone, Loader2, CheckCircle, XCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface IntaSendButtonProps {
  amount: number;
  currency: string;
  description: string;
  onSuccess?: (paymentData: any) => void;
  onError?: (error: any) => void;
}

export default function IntaSendButton({
  amount,
  currency,
  description,
  onSuccess,
  onError
}: IntaSendButtonProps) {
  const { toast } = useToast();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'checking' | 'success' | 'failed'>('idle');
  const [invoiceId, setInvoiceId] = useState<string>("");

  const handleMpesaPayment = async () => {
    if (!phoneNumber || !email) {
      toast({
        title: "Missing Information",
        description: "Please enter your phone number and email address",
        variant: "destructive"
      });
      return;
    }

    // Basic phone number validation
    const phoneRegex = /^(\+254|254|0)[7-9]\d{8}$/;
    if (!phoneRegex.test(phoneNumber)) {
      toast({
        title: "Invalid Phone Number",
        description: "Please enter a valid Kenyan phone number (e.g., 0712345678)",
        variant: "destructive"
      });
      return;
    }

    try {
      setIsProcessing(true);
      setPaymentStatus('processing');

      // Create M-Pesa payment
      const response = await apiRequest("POST", "/api/mpesa/payment", {
        phone_number: phoneNumber,
        email: email,
        amount: amount,
        narrative: description
      });

      const data = await response.json();

      if (data.success) {
        setInvoiceId(data.invoice_id);
        setPaymentStatus('checking');
        
        toast({
          title: "Payment Request Sent",
          description: "Please check your phone for the M-Pesa payment prompt",
        });

        // Start checking payment status
        checkPaymentStatus(data.invoice_id);
      } else {
        throw new Error(data.error || "Payment request failed");
      }

    } catch (error: any) {
      console.error("M-Pesa payment error:", error);
      setPaymentStatus('failed');
      
      toast({
        title: "Payment Failed",
        description: error.message || "Unable to process M-Pesa payment",
        variant: "destructive"
      });

      onError?.(error);
    } finally {
      setIsProcessing(false);
    }
  };

  const checkPaymentStatus = async (invoice_id: string) => {
    let attempts = 0;
    const maxAttempts = 30; // Check for 5 minutes (30 * 10 seconds)

    const checkStatus = async () => {
      try {
        const response = await apiRequest("GET", `/api/mpesa/status/${invoice_id}`);
        const data = await response.json();

        if (data.success) {
          const status = data.status;

          if (status === "COMPLETE") {
            setPaymentStatus('success');
            toast({
              title: "Payment Successful",
              description: "Your M-Pesa payment has been completed successfully!",
            });
            onSuccess?.(data.payment_details);
            return;
          } else if (status === "FAILED" || status === "CANCELLED") {
            setPaymentStatus('failed');
            toast({
              title: "Payment Failed",
              description: "Your M-Pesa payment was not completed",
              variant: "destructive"
            });
            onError?.(new Error("Payment failed or cancelled"));
            return;
          }
        }

        // Continue checking if payment is still pending
        attempts++;
        if (attempts < maxAttempts) {
          setTimeout(checkStatus, 10000); // Check every 10 seconds
        } else {
          setPaymentStatus('failed');
          toast({
            title: "Payment Timeout",
            description: "Payment verification timed out. Please contact support if you completed the payment.",
            variant: "destructive"
          });
        }

      } catch (error) {
        console.error("Status check error:", error);
        attempts++;
        if (attempts < maxAttempts) {
          setTimeout(checkStatus, 10000);
        }
      }
    };

    checkStatus();
  };

  const formatPhoneNumber = (value: string) => {
    // Remove non-digits
    const digits = value.replace(/\D/g, '');
    
    // Format as phone number
    if (digits.length <= 10) {
      return digits.replace(/(\d{4})(\d{3})(\d{3})/, '$1 $2 $3');
    }
    return digits;
  };

  const getStatusIcon = () => {
    switch (paymentStatus) {
      case 'processing':
      case 'checking':
        return <Loader2 className="h-5 w-5 animate-spin" />;
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'failed':
        return <XCircle className="h-5 w-5 text-red-600" />;
      default:
        return <Smartphone className="h-5 w-5" />;
    }
  };

  const getStatusMessage = () => {
    switch (paymentStatus) {
      case 'processing':
        return "Sending payment request...";
      case 'checking':
        return "Waiting for payment confirmation...";
      case 'success':
        return "Payment completed successfully!";
      case 'failed':
        return "Payment failed. Please try again.";
      default:
        return "Pay with M-Pesa";
    }
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Smartphone className="h-5 w-5 text-green-600" />
          Pay with M-Pesa
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="0712 345 678"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(formatPhoneNumber(e.target.value))}
            disabled={isProcessing || paymentStatus === 'success'}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isProcessing || paymentStatus === 'success'}
          />
        </div>

        <div className="bg-gray-50 p-3 rounded-lg">
          <div className="flex justify-between items-center">
            <span className="font-medium">Amount:</span>
            <span className="text-lg font-bold">KES {amount.toLocaleString()}</span>
          </div>
          <div className="text-sm text-gray-600 mt-1">{description}</div>
        </div>

        <Button 
          onClick={handleMpesaPayment}
          disabled={isProcessing || paymentStatus === 'success'}
          className="w-full bg-green-600 hover:bg-green-700"
        >
          <div className="flex items-center gap-2">
            {getStatusIcon()}
            {getStatusMessage()}
          </div>
        </Button>

        {paymentStatus === 'checking' && (
          <div className="text-sm text-gray-600 text-center">
            <p>Check your phone for the M-Pesa payment prompt</p>
            <p className="text-xs mt-1">Invoice ID: {invoiceId}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}