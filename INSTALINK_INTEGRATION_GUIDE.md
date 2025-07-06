# Instalink Payment Integration Guide

Your nursing exam preparation website is now ready for Instalink payment button integration. All payment placeholders have been prepared throughout the platform.

## Where to Add Instalink Payment Buttons

### 1. Course Detail Page (`client/src/pages/course-detail.tsx`)
**Location**: Lines 204-208 (main enrollment button)
```html
<!-- Replace this placeholder: -->
<div className="bg-gray-50 p-4 rounded-lg border-2 border-dashed border-gray-300 text-center mb-2">
  <p className="text-gray-600 mb-2">Instalink Payment Button</p>
  <p className="text-sm text-gray-500">Add your Instalink payment button code here</p>
  <p className="text-lg font-semibold mt-2">{formatPrice(course.price)}</p>
</div>

<!-- With your Instalink button code -->
```

### 2. Multi-Payment Page (`client/src/pages/multi-payment.tsx`)
**Location**: Lines 112-116 (main payment section)
```html
<!-- Replace this placeholder: -->
<div className="bg-gray-50 p-6 rounded-lg border-2 border-dashed border-gray-300 text-center w-full">
  <p className="text-gray-600 mb-2">Instalink Payment Integration</p>
  <p className="text-sm text-gray-500">Add your Instalink payment button code here</p>
</div>

<!-- With your Instalink button code -->
```

### 3. Payment Options Page (`client/src/pages/payment-options.tsx`)
**Location**: Lines 98-101 (payment method section)
```html
<!-- Replace this placeholder: -->
<div className="bg-gray-50 p-4 rounded-lg border-2 border-dashed border-gray-300 text-center">
  <p className="text-gray-600 mb-2">Instalink Payment Button</p>
  <p className="text-sm text-gray-500">Add your Instalink payment button code here</p>
</div>

<!-- With your Instalink button code -->
```

## Integration Steps

1. **Get your Instalink payment button code** from your Instalink dashboard
2. **Replace the placeholder divs** with your actual Instalink button code
3. **Test the payment flow** to ensure enrollment works properly
4. **Update environment variables** if needed for Instalink API integration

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

**Note**: The platform is fully functional except for payment processing. Once you add your Instalink buttons, students will be able to enroll and access courses immediately.