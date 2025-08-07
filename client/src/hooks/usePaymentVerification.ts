import { useQuery } from "@tanstack/react-query";
import { useAuth } from "./useAuth";

interface PaymentStatus {
  isVerified: boolean;
  paymentStatus: 'unpaid' | 'trial' | 'paid' | 'expired';
  subscriptionEndDate?: string;
  trialEndDate?: string;
  message?: string;
}

export function usePaymentVerification() {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();

  const { data: paymentData, isLoading: paymentLoading, error } = useQuery<PaymentStatus>({
    queryKey: ["/api/payment/verify"],
    enabled: isAuthenticated && !authLoading,
    retry: (failureCount, error: any) => {
      // Don't retry on 402 (payment required) or 401 (unauthorized)
      if (error?.message?.includes('402') || error?.message?.includes('401')) {
        return false;
      }
      return failureCount < 3;
    },
  });

  // Admin bypass check
  const hasAdminBypass = user?.role === 'admin' && user?.adminBypass === true;
  
  const hasValidPayment = paymentData?.isVerified || hasAdminBypass;
  const needsPayment = !hasAdminBypass && (error?.message?.includes('402') || paymentData?.paymentStatus === 'unpaid');
  const needsAuth = error?.message?.includes('401') || !isAuthenticated;

  return {
    hasValidPayment,
    needsPayment,
    needsAuth,
    hasAdminBypass,
    paymentStatus: paymentData?.paymentStatus || 'unpaid',
    subscriptionEndDate: paymentData?.subscriptionEndDate,
    trialEndDate: paymentData?.trialEndDate,
    isLoading: authLoading || paymentLoading,
    error
  };
}