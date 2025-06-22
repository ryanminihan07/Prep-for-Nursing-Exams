# PayPal Payment Setup Guide for Nursing Exams Centre (Kenya)

## Overview
Your platform now uses PayPal as the payment processor, which is perfect for Kenya and connects seamlessly with your Payoneer account for receiving funds.

## Why PayPal for Kenya

### Benefits for Kenyan Businesses
- **Full Support**: PayPal operates in Kenya with local currency support
- **Global Reach**: Accept payments from customers worldwide
- **Multiple Payment Methods**: PayPal accounts, credit cards, debit cards
- **Buyer Protection**: Built-in fraud protection and dispute resolution
- **Mobile Optimized**: Works perfectly on mobile devices

### Payoneer Integration
- **Direct Transfer**: Link your Payoneer Mastercard to PayPal
- **Withdraw Funds**: Transfer PayPal balance to Payoneer
- **Currency Support**: Handle USD, EUR, KES automatically
- **Low Fees**: Competitive rates for international transfers

## Getting Your PayPal API Credentials

### Step 1: Create PayPal Business Account
1. Go to https://www.paypal.com/ke/business
2. Sign up for a Business Account (required for API access)
3. Complete business verification process
4. Verify your bank account or add Payoneer card

### Step 2: Access Developer Dashboard
1. Go to https://developer.paypal.com/developer/applications/
2. Log in with your PayPal Business account
3. Click "Create App" to create new application
4. Choose "Merchant" as integration type

### Step 3: Get API Credentials
**For Testing (Sandbox):**
- Client ID: Starts with `AXxxx...` or `Aaxxx...`
- Client Secret: Starts with `EXxxx...` or `EGxxx...`
- Environment: Sandbox

**For Live Payments:**
- Client ID: Live credentials from your app
- Client Secret: Live secret key
- Environment: Production

### Step 4: Add Credentials to Platform
```
PAYPAL_CLIENT_ID=your_client_id_here
PAYPAL_CLIENT_SECRET=your_client_secret_here
```

## Setting Up Payoneer Withdrawal

### Option 1: Link Payoneer Mastercard
1. **PayPal Account → Wallet → Link a Card**
2. Add your Payoneer Mastercard details
3. Verify the card (small charge confirmation)
4. Set as withdrawal method

### Option 2: Bank Transfer to Payoneer
1. **PayPal Account → Bank and Cards → Link Bank**
2. Use Payoneer USD receiving account details
3. Verify with micro-deposits
4. Enable as primary withdrawal method

## Fee Structure

### PayPal Processing Fees
- **Domestic (Kenya)**: 3.4% + KES 15
- **International Cards**: 4.4% + fixed fee
- **PayPal Account**: 2.9% + fixed fee
- **Currency Conversion**: 3.5% above base rate

### Withdrawal to Payoneer
- **To Payoneer Card**: $2.00 USD per transfer
- **To Bank Account**: $1.00 USD per transfer
- **Currency Conversion**: Real-time rates

### Total Cost Examples
- $39 course payment: ~$2.50 fees (6.4%)
- $49 course payment: ~$3.10 fees (6.3%)
- $59 course payment: ~$3.70 fees (6.3%)

## Testing Your PayPal Integration

### Sandbox Testing
1. Use PayPal Developer test accounts
2. Create buyer and seller test accounts
3. Test complete payment flow
4. Verify webhook notifications

### Test Payment Flow
1. Visit `/payment` page on your site
2. Click PayPal button
3. Login with test PayPal account
4. Complete payment process
5. Verify order capture

## Customer Payment Options

### PayPal Account Holders
- **One-Click Payments**: Faster checkout
- **PayPal Credit**: Buy now, pay later options
- **Multiple Funding Sources**: Bank, cards, PayPal balance

### Non-PayPal Users
- **Guest Checkout**: Pay with card without account
- **Visa/Mastercard**: All major cards accepted
- **Debit Cards**: Local Kenyan bank cards work
- **Mobile Money**: M-PESA integration (coming soon)

## Kenyan Market Advantages

### Local Customer Preferences
- **Trusted Brand**: PayPal well-known in Kenya
- **Security**: Buyers trust PayPal protection
- **Currency**: Handles KES to USD conversion
- **Mobile**: Optimized for mobile payments

### Business Benefits
- **Professional**: PayPal adds credibility
- **Global**: Accept international students
- **Analytics**: Detailed payment reporting
- **Support**: 24/7 customer service

## Production Deployment

### Before Going Live
1. **Switch to Live Credentials**: Replace sandbox with production
2. **Business Verification**: Complete PayPal business verification
3. **Tax Information**: Add business tax details
4. **Compliance**: Ensure terms of service compliance

### Monitoring Payments
- **PayPal Dashboard**: Real-time transaction monitoring
- **Dispute Management**: Handle customer disputes
- **Reporting**: Download transaction reports
- **Analytics**: Track conversion rates

## Payoneer Withdrawal Process

### Daily Transfers
1. PayPal accumulates your payments
2. Set automatic daily/weekly withdrawals
3. Funds transfer to Payoneer card/account
4. Access via Payoneer ATM or transfer

### Manual Withdrawals
1. PayPal → Transfer Money → Bank Account
2. Select Payoneer account
3. Enter amount and confirm
4. Processing: 1-3 business days

## Mobile Money Integration (Future)

### M-PESA Connection
- PayPal working on direct M-PESA integration
- Currently: PayPal → Payoneer → M-PESA
- Future: Direct PayPal → M-PESA option

## Support for Kenyan Businesses

### PayPal Kenya Support
- **Email**: support@paypal.com
- **Phone**: Local Kenya support line
- **Business Hours**: 24/7 online support
- **Language**: English and Swahili support

### Common Issues & Solutions
- **Currency Conversion**: Automatic USD/KES handling
- **Verification**: Business document requirements
- **Limits**: Increase limits with verification
- **Disputes**: Seller protection guidelines

## Legal Compliance

### Kenyan Regulations
- **CBK Approval**: PayPal authorized by Central Bank
- **Tax Obligations**: Report international income
- **Business License**: Ensure proper licensing
- **KRA Registration**: Tax compliance required

## Next Steps
1. **Create PayPal Business Account** (if not done)
2. **Get API credentials** from developer dashboard
3. **Add credentials** to activate payments
4. **Link Payoneer** for fund withdrawal
5. **Test payment flow** with sandbox
6. **Go live** with production credentials

Your PayPal payment system is ready to serve Kenyan and international customers while transferring funds directly to your Payoneer account!