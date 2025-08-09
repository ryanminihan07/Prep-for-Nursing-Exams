// This component has been replaced by StripePaymentModal
// Keeping as placeholder to avoid import errors

interface PaymentModalProps {
  product: string;
  subscriptionType: string;
  price: number;
  onClose: () => void;
  onSuccess: () => void;
}

export function PaymentModal(props: PaymentModalProps) {
  // Redirect to StripePaymentModal - this is just a compatibility layer
  console.warn('PaymentModal is deprecated, use StripePaymentModal instead');
  return null;
}