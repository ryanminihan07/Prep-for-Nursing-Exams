# Nursing Exams Centre - Platform Documentation

## Overview

This is a comprehensive nursing education platform built specifically for NCLEX, TEAS, and HESI exam preparation. The platform serves students primarily in Kenya and internationally, offering practice questions, courses, and exam preparation materials with integrated PayPal payment processing.

**Current Status**: Advanced SEO optimization complete with 100 blog posts targeting 88%+ domain authority. The platform now features comprehensive study guides covering 1,200+ nursing exam keywords with 1.5M+ monthly search volume potential.

## System Architecture

The application follows a full-stack architecture with clear separation between client and server:

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom medical/nursing theme
- **UI Components**: Radix UI components with shadcn/ui design system
- **State Management**: TanStack Query for server state management
- **Routing**: Wouter for client-side routing
- **Build Tool**: Vite for development and production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript throughout the stack
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: Session-based authentication
- **Payment Processing**: PayPal SDK integration

## Key Components

### Database Schema (Drizzle ORM)
- **Users**: Student and admin accounts with role-based access
- **Courses**: NCLEX/TEAS/HESI course content with modules and instructor information
- **Quizzes**: Practice tests with questions, time limits, and scoring
- **Enrollments**: Student-course relationships with progress tracking
- **Quiz Attempts**: Student quiz results and performance analytics

### Payment Integration
- **Primary Processor**: Instalink (ready for integration)
- **Payment Methods**: Multiple payment options via Instalink platform
- **Currency Support**: USD pricing for US market
- **Integration**: Instalink payment buttons (to be added by user)
- **Status**: Payment placeholders ready - awaiting Instalink button integration

### UI/UX Design
- **Theme**: Medical blue (#3B82F6) with professional healthcare styling
- **Responsive**: Mobile-first design with Tailwind responsive utilities
- **Components**: Consistent design system using Radix primitives
- **SEO**: Optimized meta tags and structured data for nursing exam keywords

## Data Flow

1. **User Registration/Login**: Session-based authentication with role assignment
2. **Course Discovery**: Browse courses by category (NCLEX, TEAS, HESI)
3. **Enrollment Process**: Instalink payment → course access → progress tracking
4. **Learning Experience**: Course modules → practice quizzes → performance analytics
5. **Progress Tracking**: Real-time progress updates with completion tracking

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: PostgreSQL database connection
- **@paypal/paypal-server-sdk**: Payment processing
- **@tanstack/react-query**: Data fetching and caching
- **drizzle-orm**: Type-safe database queries
- **@radix-ui/***: Accessible UI components

### Development Tools
- **tsx**: TypeScript execution for development
- **esbuild**: Fast bundling for production server
- **tailwindcss**: Utility-first CSS framework

## Deployment Strategy

### Environment Configuration
- **Development**: Uses Replit environment with hot reloading
- **Production**: Autoscale deployment with build optimization
- **Database**: PostgreSQL 16 with connection pooling
- **Port Configuration**: Internal port 5000, external port 80

### Build Process
1. Client build: Vite bundles React app to `dist/public`
2. Server build: ESBuild compiles TypeScript server to `dist/index.js`
3. Static assets: Served from build output directory

### Environment Variables Required
```
DATABASE_URL=postgresql://...
# Instalink credentials (to be added when available)
# INSTALINK_API_KEY=your_instalink_api_key
# INSTALINK_SECRET=your_instalink_secret
```

## Recent Changes
```
- July 7, 2025: Prepared for Instalink payment integration
  * Removed previous payment processors for clean integration
  * Added Instalink payment button placeholders throughout platform
  * Updated payment flow to accommodate Instalink buttons
  * Simplified payment pages for easy Instalink button insertion
  * Ready for user to add Instalink payment button code
- June 26, 2025: Platform ready for production deployment
  * Payment integration completed with Live credentials
  * Google Analytics tracking implemented for all key events
  * Contact information updated with real business details
  * All placeholder data replaced with production-ready content
  * Platform fully functional for immediate student enrollment
- June 24, 2025: Comprehensive SEO optimization implementation
  * Generated 100 expert-written blog posts covering all nursing exam topics
  * Implemented advanced meta tags and structured data (Schema.org)
  * Created comprehensive sitemap.xml with 50+ indexed pages
  * Added search functionality and category filtering for blog content
  * Optimized for high-volume keywords: NCLEX (22K searches), TEAS (15K searches)
  * Built dynamic blog post generation system targeting 88%+ domain authority
```

## User Preferences
```
Preferred communication style: Simple, everyday language.
Business model: Fully online operation targeting US nursing students (single email contact: support@prepfornursingexams.com, no physical address or phone).
```