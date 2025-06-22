# Complete Payment Setup Guide for KeyStudy

## Overview
Your platform now supports multiple payment methods:
- ✅ Stripe (Credit/Debit Cards) - Active
- 🔧 PayPal - Ready for credentials
- 🔧 Apple Pay - Ready for merchant setup
- 🔧 Google Pay - Ready for merchant setup

## Receiving Payments to Payoneer

### Option 1: Stripe → Payoneer (Recommended)
1. In your Stripe Dashboard → Settings → Payouts
2. Add your Payoneer account details:
   - Account Type: Bank Account
   - Use your Payoneer USD receiving account details
   - Payoneer acts as your US bank account for Stripe
3. Payouts: Daily automatic or manual
4. Fees: Stripe 2.9% + $0.30, Payoneer $1.50 per transfer

### Option 2: PayPal → Payoneer
1. Link your Payoneer Mastercard to PayPal
2. Transfer funds from PayPal to Payoneer card
3. Fees: PayPal 2.9% + $0.30, Payoneer currency conversion if needed

## 1. PayPal Integration Setup

### Get PayPal Credentials
1. Go to https://developer.paypal.com/developer/applications/
2. Create new app or use existing
3. Copy Client ID and Client Secret
4. For testing: Use Sandbox credentials
5. For live: Use Live credentials

### Add to Your Platform
```bash
# In your Replit environment, add these secrets:
PAYPAL_CLIENT_ID=your_client_id_here
PAYPAL_CLIENT_SECRET=your_client_secret_here
```

### PayPal Payout Setup to Payoneer
1. PayPal Business Account → Wallet → Link a bank account
2. Add your Payoneer USD receiving account details
3. Verify the account (micro-deposits)
4. Set as primary withdrawal method

## 2. Apple Pay Setup

### Requirements
- Apple Developer Account ($99/year)
- SSL certificate (automatic on Replit)
- Domain verification

### Setup Steps
1. Apple Developer Portal → Certificates → Merchant IDs
2. Create new Merchant ID: `merchant.keystudy.com`
3. Configure domains and verify keystudy.replit.app
4. Download payment processing certificate
5. Upload to your payment processor (Stripe handles this)

### Stripe Integration
1. Stripe Dashboard → Payment Methods → Apple Pay
2. Add your domain: `keystudy.replit.app`
3. Upload Apple Pay verification file
4. Enable Apple Pay in payment methods

## 3. Google Pay Setup

### Requirements
- Google Pay Business Console access
- Merchant account verification

### Setup Steps
1. Go to https://pay.google.com/business/console
2. Create merchant profile
3. Add business information and bank details
4. Verify business (may take 1-3 days)
5. Get Merchant ID

### Integration
```javascript
// Add to your HTML head:
<script async src="https://pay.google.com/gp/p/js/pay.js"></script>

// Configure in your app:
const merchantId = 'your-google-merchant-id';
```

## 4. Testing Payment Methods

### Stripe Test Cards
```
Visa: 4242424242424242
Mastercard: 5555555555554444
Amex: 378282246310005
Declined: 4000000000000002
```

### PayPal Testing
- Use PayPal Sandbox accounts
- Create test buyer/seller accounts
- Test full payment flow

### Apple Pay Testing
- Use Safari on macOS/iOS
- Test with cards added to Wallet
- Verify payment flow completion

### Google Pay Testing
- Use Chrome browser
- Add test cards to Google Pay
- Test checkout process

## 5. Production Deployment Checklist

### Stripe
- [ ] Switch to live API keys
- [ ] Configure webhook endpoints
- [ ] Set up proper error handling
- [ ] Enable 3D Secure for European customers

### PayPal
- [ ] Switch to production credentials
- [ ] Configure IPN/webhooks for payment confirmation
- [ ] Set up dispute handling
- [ ] Configure currency conversion if needed

### Apple Pay
- [ ] Production merchant certificate
- [ ] Live domain verification
- [ ] Test on actual iOS devices

### Google Pay
- [ ] Production merchant verification
- [ ] Live domain verification
- [ ] Test payment completion flow

## 6. Payoneer Integration Benefits

### Why Payoneer for International Payments
1. **Global Reach**: Receive payments from 200+ countries
2. **Multi-Currency**: Handle USD, EUR, GBP, etc.
3. **Local Bank Details**: Get US, EU, UK bank accounts
4. **Lower Fees**: Competitive rates vs traditional banks
5. **Fast Transfers**: 2-3 business days

### Supported Payment Processors
- ✅ Stripe (via bank transfer)
- ✅ PayPal (via bank or card)
- ✅ Square (via bank transfer)
- ✅ Authorize.Net (via bank transfer)

## 7. Fee Structure Summary

| Payment Method | Processing Fee | Withdrawal to Payoneer | Total Cost |
|---------------|---------------|----------------------|------------|
| Stripe | 2.9% + $0.30 | $1.50 | ~3.2% |
| PayPal | 2.9% + $0.30 | $1.50 or 1% | ~3.2-4% |
| Apple Pay | Same as Stripe | $1.50 | ~3.2% |
| Google Pay | Same as Stripe | $1.50 | ~3.2% |

## 8. Security & Compliance

### PCI Compliance
- Stripe handles PCI compliance
- PayPal handles secure processing
- Never store card details locally

### Data Protection
- All payment data encrypted in transit
- Minimal PII storage
- Regular security audits recommended

## 9. Customer Support Setup

### Payment Issues
1. Stripe Dashboard → Disputes
2. PayPal Resolution Center
3. Direct customer support for refunds
4. Clear refund policy on website

### Common Issues & Solutions
- **Card Declined**: Check with card issuer
- **PayPal Error**: Verify account status
- **Apple Pay Unavailable**: Safari on iOS/macOS only
- **Google Pay Issues**: Chrome browser required

## Next Steps
1. Add PayPal credentials to activate PayPal payments
2. Set up Apple Developer account for Apple Pay
3. Configure Google Pay merchant account
4. Test all payment flows thoroughly
5. Set up payment confirmation emails
6. Configure automatic course enrollment after payment

Your platform is now ready for global payment processing with direct payouts to your Payoneer account!