// Define the gtag function globally
declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}

// Initialize Google Analytics
export const initGA = () => {
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID || 'G-71YHWX0V1K';

  // Defer Google Analytics loading to prevent render blocking
  const loadGA = () => {
    // Add Google Analytics script to the head
    const script1 = document.createElement('script');
    script1.async = true;
    script1.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    
    script1.onload = () => {
      // Initialize gtag only after script loads
      const script2 = document.createElement('script');
      script2.innerHTML = `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${measurementId}');
      `;
      document.head.appendChild(script2);
    };
    
    document.head.appendChild(script1);
  };

  // Load after critical render path is complete - delay more for mobile performance
  if (document.readyState === 'complete') {
    setTimeout(loadGA, 5000);
  } else {
    window.addEventListener('load', () => {
      setTimeout(loadGA, 5000);
    });
  }
};

// Track page views - useful for single-page applications
export const trackPageView = (url: string) => {
  if (typeof window === 'undefined' || !window.gtag) return;
  
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (!measurementId) return;
  
  window.gtag('config', measurementId, {
    page_path: url
  });
};

// Track events
export const trackEvent = (
  action: string, 
  category?: string, 
  label?: string, 
  value?: number
) => {
  if (typeof window === 'undefined' || !window.gtag) return;
  
  window.gtag('event', action, {
    event_category: category,
    event_label: label,
    value: value,
  });
};

// Specific tracking functions for nursing education platform
export const trackCourseView = (courseId: string, courseName: string) => {
  trackEvent('view_course', 'course_engagement', `${courseId}_${courseName}`);
};

export const trackQuizStart = (quizId: string, courseName: string) => {
  trackEvent('quiz_start', 'learning_activity', `${quizId}_${courseName}`);
};

export const trackQuizComplete = (quizId: string, score: number, courseName: string) => {
  trackEvent('quiz_complete', 'learning_activity', `${quizId}_${courseName}`, score);
};

export const trackEnrollmentStart = (courseId: string, courseName: string) => {
  trackEvent('begin_checkout', 'enrollment', `${courseId}_${courseName}`);
};

export const trackPaymentSuccess = (courseId: string, amount: number, currency: string) => {
  trackEvent('purchase', 'conversion', courseId, amount);
  window.gtag('event', 'purchase', {
    transaction_id: `course_${courseId}_${Date.now()}`,
    value: amount,
    currency: currency,
    items: [{
      item_id: courseId,
      item_name: 'Course Enrollment',
      category: 'education',
      quantity: 1,
      price: amount
    }]
  });
};

export const trackBlogView = (slug: string, title: string, category: string) => {
  trackEvent('view_blog_post', 'content_engagement', `${category}_${slug}`);
};

export const trackSearch = (searchTerm: string, resultsCount: number) => {
  trackEvent('search', 'content_discovery', searchTerm, resultsCount);
};