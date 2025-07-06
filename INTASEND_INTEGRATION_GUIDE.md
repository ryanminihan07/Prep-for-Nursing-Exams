# IntaSend Payment Integration Guide

Your nursing exam preparation website is now ready for IntaSend payment button integration. All payment placeholders have been prepared throughout the platform.

## Where to Add IntaSend Payment Buttons

### 1. Course Detail Page (`client/src/pages/course-detail.tsx`)
**Location**: Lines 203-233 (M-Pesa and Card payment buttons)
- **M-Pesa Button**: Lines 203-217 (green button)
- **Card Button**: Lines 218-233 (blue outline button)

Ready-to-use buttons that route to payment pages where you can add IntaSend integration.

### 2. Multi-Payment Page (`client/src/pages/multi-payment.tsx`)
**Location**: Lines 112-116 (main payment section)
```html
<!-- Replace this placeholder: -->
<div className="bg-gray-50 p-6 rounded-lg border-2 border-dashed border-gray-300 text-center w-full">
  <p className="text-gray-600 mb-2">IntaSend Payment Button</p>
  <p className="text-sm text-gray-500">Add your IntaSend button code here</p>
</div>

<!-- With your IntaSend button code -->
```

### 3. Payment Options Page (`client/src/pages/payment-options.tsx`)
**Location**: Lines 98-101 (payment method section)
```html
<!-- Replace this placeholder: -->
<div className="bg-gray-50 p-4 rounded-lg border-2 border-dashed border-gray-300 text-center">
  <p className="text-gray-600 mb-2">IntaSend Payment Button</p>
  <p className="text-sm text-gray-500">Add your IntaSend button code here</p>
</div>

<!-- With your IntaSend button code -->
```

## Integration Steps

1. **Get your IntaSend payment button code** from your IntaSend dashboard (intasend.com)
2. **Replace the placeholder divs** with your actual IntaSend button code
3. **Test the payment flow** to ensure enrollment works properly
4. **Update environment variables** if needed for IntaSend API integration

## Course Data Available for Payment

Each payment button location has access to course information:
- Course ID: `course.id`
- Course Title: `course.title` 
- Course Price: `course.price` (in cents, use `formatPrice()` for display)

## Payment Success Handling

After successful payment, users should be redirected to:
- Dashboard with enrollment confirmation: `/dashboard?enrolled=true`
- Or course access page: `/courses/${courseId}`

## Need Help?

Contact: support@prepfornursingexams.com

---

**Note**: The platform is fully functional except for payment processing. Once you add your IntaSend buttons, students will be able to enroll and access courses immediately.

## IntaSend Features Available
- **M-Pesa**: Mobile money payments for African customers
- **Cards**: Credit/debit card processing for international customers
- **Multi-currency**: Support for KES and USD
- **Security**: PCI DSS compliant payment processing