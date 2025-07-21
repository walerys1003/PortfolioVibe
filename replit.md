# Replit.md

## Overview
This is a modern, SEO-optimized web application showcasing Tomasz Kotliński's portfolio as an AI Project Creator and VIBE Coding Specialist. The project demonstrates his innovative approach to creating MVPs and startups using AI-powered development tools, featuring comprehensive SEO implementation for maximum visibility in Google search results.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18+ with TypeScript
- **Styling**: Tailwind CSS with custom Neural Nexus design system
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **State Management**: TanStack Query for server state management
- **Build Tool**: Vite for fast development and optimized builds
- **SEO**: react-helmet-async for dynamic meta tag management
- **Performance**: Image lazy loading and Core Web Vitals optimization

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints with Zod validation
- **Development**: tsx for TypeScript execution in development
- **SEO Endpoints**: Dynamic sitemap.xml and robots.txt generation

### Design System
- **Theme**: Neural Nexus - AI-inspired dark theme with cyberpunk aesthetics
- **Colors**: Deep neural blacks, electric cyans, neural purples, matrix greens
- **Typography**: Inter, Space Grotesk, and JetBrains Mono fonts
- **Effects**: Glassmorphism, holographic elements, particle backgrounds

## Key Components

### Navigation System
- Responsive navbar with smooth scrolling navigation
- Mobile hamburger menu with slide-out functionality
- Fixed positioning with background blur effects

### Page Sections
- **Hero**: Animated typewriter effects, gradient text, CTA buttons
- **About**: Animated counters, intersection observer animations
- **Methodology**: Comparison tables, feature highlights
- **Projects**: Category-based project showcases
- **Contact**: Form validation with Zod, toast notifications

### UI Enhancements
- Particle background animation system
- Smooth scroll behavior
- Intersection observer animations
- Responsive typography scaling
- Custom CSS classes for neural/cyber effects

## Data Flow

### Contact Form Processing
1. Client-side form validation using Zod schemas
2. Form submission to `/api/contact` endpoint
3. Server-side validation and processing
4. Success/error feedback via toast notifications

### Content Management
- Static content defined in component files
- Polish language content for Polish market
- Responsive design for mobile-first approach

## External Dependencies

### Core Libraries
- **React Ecosystem**: React, React DOM, React Router (Wouter)
- **UI Components**: Radix UI primitives, shadcn/ui
- **Styling**: Tailwind CSS, class-variance-authority, clsx
- **Forms**: React Hook Form, @hookform/resolvers
- **HTTP Client**: TanStack Query for API state management
- **Validation**: Zod for schema validation

### Development Tools
- **Build**: Vite with React plugin
- **TypeScript**: Full TypeScript support
- **ESLint/Prettier**: Code quality tools
- **Fonts**: Google Fonts integration

### Database Integration
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Database**: Neon Database (serverless PostgreSQL)
- **Migrations**: Drizzle Kit for schema management

## Deployment Strategy

### Build Process
1. Frontend build with Vite (outputs to `dist/public`)
2. Backend compilation with esbuild (outputs to `dist`)
3. Single production bundle with static file serving

### Environment Configuration
- Development: Hot module replacement with Vite dev server
- Production: Express server serving static assets and API routes
- Database: Environment variable configuration for DATABASE_URL

### File Structure
```
├── client/          # Frontend React application
├── server/          # Backend Express server
├── shared/          # Shared types and schemas
├── dist/            # Build output directory
└── migrations/      # Database migration files
```

### Hosting Requirements
- Node.js runtime environment
- PostgreSQL database (Neon Database recommended)
- Environment variables for database connection
- Static file serving capability

## SEO Implementation (July 2025)

### Complete SEO Optimization
The application has been fully optimized for search engine visibility and technical SEO:

#### Meta Tags & HTML Structure
- **Comprehensive meta tags**: title, description, keywords, author, robots, googlebot
- **Open Graph tags**: Complete Facebook/LinkedIn sharing optimization
- **Twitter Card tags**: Enhanced social media preview
- **Canonical URLs**: Proper URL canonicalization to prevent duplicate content
- **Structured data (JSON-LD)**: schema.org compliant data for WebSite, Organization, Person, Service, and BreadcrumbList

#### Heading Structure (SEO-compliant H1-H3 hierarchy)
- **H1**: "Tomasz Kotliński" (main page title with primary keyword)
- **H2**: "Kim jestem i co robię" (About section)
- **H2**: "Projekty" (Projects section with 40+ AI projects)
- **H3**: Individual project names and section subsections

#### SEO Endpoints
- **/robots.txt**: Search engine crawling directives
- **/sitemap.xml**: Dynamic XML sitemap with all sections and proper priorities
- **PWA manifest.json**: Progressive Web App configuration

#### Image Optimization
- **Descriptive alt texts**: All images have SEO-optimized alt attributes
- **Performance attributes**: loading="eager" for hero image, lazy loading ready for other images
- **CDN optimization**: Cloudinary integration for optimized image delivery

#### Technical SEO
- **Core Web Vitals optimization**: Performance-focused loading strategies
- **Mobile-first responsive design**: Optimized for Mobile First indexing
- **Clean URL structure**: SEO-friendly routing with wouter
- **Language targeting**: Polish language (lang="pl") for local SEO
- **Theme color and PWA**: Full Progressive Web App support

#### Keywords & Content Strategy
Primary keywords: "AI Project Creator", "VIBE Coding", "MVP development", "aplikacje webowe", "startupy", "sztuczna inteligencja", "Tomasz Kotliński"

The application follows a monorepo structure with clear separation between client and server code, enabling efficient development and deployment workflows while maintaining excellent SEO performance.