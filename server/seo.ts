import type { Express } from "express";

export function setupSEO(app: Express) {
  // Serve robots.txt
  app.get('/robots.txt', (req, res) => {
    res.type('text/plain');
    res.send(`User-agent: *
Allow: /

# Allow access to main pages
Allow: /
Allow: /free-trial
Allow: /courses
Allow: /about
Allow: /contact

# Disallow admin and private areas
Disallow: /admin/
Disallow: /api/
Disallow: /dashboard/
Disallow: /practice/
Disallow: /practice-questions/
Disallow: /practice-free-trial

# Sitemap location
Sitemap: https://prepfornursingexams.com/sitemap.xml`);
  });

  // Serve sitemap.xml
  app.get('/sitemap.xml', (req, res) => {
    res.type('application/xml');
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://prepfornursingexams.com/</loc>
    <lastmod>2025-08-04</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://prepfornursingexams.com/free-trial</loc>
    <lastmod>2025-08-04</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://prepfornursingexams.com/courses</loc>
    <lastmod>2025-08-04</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://prepfornursingexams.com/register</loc>
    <lastmod>2025-08-04</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
</urlset>`);
  });

  // SEO-friendly meta tags for different pages
  app.get('/meta/:page', (req, res) => {
    const page = req.params.page;
    let metaData = {};

    switch (page) {
      case 'home':
        metaData = {
          title: "NCLEX Practice Questions & Nursing Exam Prep - 95% Pass Rate | NEC",
          description: "Master NCLEX, TEAS & HESI exams with 5000+ practice questions. Join 50K+ students with 95% pass rates. Start free trial today!",
          keywords: "NCLEX practice questions, nursing exam prep, TEAS test practice, HESI A2 practice test, nursing school test bank, NCLEX-RN prep"
        };
        break;
      case 'free-trial':
        metaData = {
          title: "Free NCLEX Practice Questions Trial - No Credit Card Required | NEC",
          description: "Try our NCLEX practice questions free for 7 days. Access real exam questions with detailed explanations. 95% pass rate guaranteed.",
          keywords: "free NCLEX questions, NCLEX practice test free, nursing exam practice free trial"
        };
        break;
      case 'courses':
        metaData = {
          title: "NCLEX, TEAS & HESI Nursing Exam Courses - Comprehensive Study Plans",
          description: "Complete nursing exam preparation courses for NCLEX-RN, ATI TEAS 7, and HESI A2. Expert-designed curriculum with 5000+ questions.",
          keywords: "NCLEX course, TEAS 7 course, HESI A2 course, nursing exam courses, online nursing study"
        };
        break;
      default:
        metaData = {
          title: "Nursing Exams Centre - NCLEX, TEAS & HESI Exam Prep",
          description: "Leading provider of nursing exam preparation with proven results and 95% pass rates.",
          keywords: "nursing exams, NCLEX prep, TEAS practice, HESI preparation"
        };
    }

    res.json(metaData);
  });
}