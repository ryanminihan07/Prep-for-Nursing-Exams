# Nursing Exams Centre - Platform Documentation

## Overview
The Nursing Exams Centre is a comprehensive online education platform designed for NCLEX, TEAS, and HESI exam preparation. It targets nursing students in Kenya and internationally, providing practice questions, courses, and study materials. The platform aims to be a leading resource for nursing exam success, featuring extensive study guides and practice content, supported by integrated payment processing.

## User Preferences
Preferred communication style: Simple, everyday language.
Business model: Fully online operation targeting US nursing students (single email contact: support@prepfornursingexams.com, no physical address or phone).

## System Architecture

The application uses a full-stack architecture with distinct frontend and backend components.

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with a medical/nursing theme
- **UI Components**: Radix UI components integrated with shadcn/ui
- **State Management**: TanStack Query
- **Routing**: Wouter for client-side navigation
- **Build Tool**: Vite

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: Session-based
- **Payment Processing**: PayPal SDK and IntaSend integration

### Key Components
- **Database Schema (Drizzle ORM)**: Manages Users, Courses, Quizzes, Enrollments, and Quiz Attempts.
- **Payment Integration**: Primarily uses IntaSend for credit/debit cards, Apple Pay, Google Pay, and CashApp, with USD currency support.
- **UI/UX Design**: Features a medical blue (#3B82F6) theme, responsive mobile-first design, and consistent component styling using Radix primitives. SEO optimization includes meta tags and structured data.

### System Design Choices
- **Authentication**: Session-based with bcrypt for password hashing and PostgreSQL for session storage, allowing persistent user logins. Includes role-based access for students and administrators.
- **Payment Flow**: Direct payment redirect to IntaSend's secure page after registration, with a "Redirecting to Payment..." page for a seamless user experience.
- **Practice Question System**: Features a database schema for questions, options, and explanations, REST APIs for delivery and submission, and immediate feedback with detailed explanations.
- **Advanced Features**: Includes a free trial system, performance analytics, bookmarking, personalized study plans, and email communication preferences.
- **Admin Portal Security**: Admin access is restricted to authenticated, specific admin users via direct URL, with all admin API endpoints protected by middleware.
- **Monetization Strategy**: Premium content (dashboard, practice questions, quizzes, etc.) is protected by a payment verification system, requiring verified paying customers for access. Non-paying users are prompted to upgrade.
- **Design Consistency**: The platform maintains a clean green (#16a34a) and white/gray theme for a professional and focused study environment.

## External Dependencies

- **@neondatabase/serverless**: PostgreSQL database connection.
- **@paypal/paypal-server-sdk**: For payment processing.
- **@tanstack/react-query**: For data fetching and caching.
- **drizzle-orm**: For type-safe database queries.
- **@radix-ui/***: For accessible UI components.
- **IntaSend (intasend.com)**: Payment gateway for various payment methods.
```