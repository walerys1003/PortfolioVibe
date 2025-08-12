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

## SEO Implementation (January 2025) - COMPLETE OPTIMIZATION

### Comprehensive SEO Optimization for Target Keywords
The application has been fully optimized for maximum search engine visibility, specifically targeting: **"tomasz kotliński"**, **"tomek kotlinski"**, and **"tomaszkotlinski"**.

#### Enhanced Meta Tags & HTML Structure
- **Target keyword integration**: Primary keywords in title, description, and throughout content
- **Comprehensive meta tags**: title, description, keywords with target variations, author, robots, googlebot
- **Open Graph tags**: Complete social media sharing optimization with keyword-rich titles
- **Twitter Card tags**: Enhanced social media preview with SEO-optimized descriptions
- **Canonical URLs**: Proper URL canonicalization to prevent duplicate content
- **Language targeting**: Polish language (lang="pl") with hreflang attributes
- **Enhanced structured data (JSON-LD)**: Complete schema.org implementation including Person, WebSite, Organization, Service, and BreadcrumbList schemas

#### Advanced Heading Structure (H1-H3 Hierarchy)
- **H1**: "Tomasz Kotliński" (primary target keyword)
- **H2**: "Kim jestem i co robię" / "Projekty Tomasza Kotlińskiego" / "Kontakt z Tomaszem Kotlińskim"
- **H3**: "Tomasz Kotliński - Historia i doświadczenie" / "Dlaczego Tomek Kotlinski?" / subsections
- **Natural keyword distribution**: Target keywords integrated organically throughout content

#### SEO Endpoints & URL Structure
- **/robots.txt**: Enhanced search engine crawling directives with specific bot instructions
- **/sitemap.xml**: Dynamic XML sitemap with image metadata and proper priority structure
- **/sitemap**: HTML sitemap page for user navigation and internal linking
- **/tomasz-kotlinski**: Dedicated keyword-rich profile page (900+ words of SEO content)
- **PWA manifest.json**: Complete Progressive Web App configuration with keywords

#### Content Optimization & Keyword Strategy
- **Target keyword density**: Natural integration of "tomasz kotliński", "tomek kotlinski", "tomaszkotlinski"
- **LSI keywords**: "AI Project Creator", "VIBE Coding", "MVP development", "aplikacje webowe", "startupy"
- **Long-tail optimization**: "Tomasz Kotliński projekty AI", "Tomek Kotlinski VIBE Coding"
- **Content depth**: 500+ words per main section, 900+ words dedicated profile page
- **Internal linking**: Comprehensive link structure with descriptive anchor texts

#### Advanced Technical SEO
- **Core Web Vitals optimization**: Optimized image loading, performance-first approach
- **Mobile-first responsive design**: iPhone compatibility maintained, touch-friendly navigation
- **Structured internal linking**: Breadcrumb navigation and contextual links
- **Service schema**: Detailed service offerings with pricing and availability
- **Enhanced image optimization**: WebP format, lazy loading, descriptive alt texts
- **Performance optimization**: CSS compression, font optimization, CDN integration

#### Image & Media Optimization
- **SEO-optimized alt texts**: "Tomasz Kotliński - AI Project Creator" and variations
- **Responsive image delivery**: Multiple formats and sizes via Cloudinary CDN
- **Performance attributes**: Critical images preloaded, non-critical lazy-loaded
- **Structured image data**: Image metadata in XML sitemap

#### Local SEO & Geographic Targeting
- **Location targeting**: Poland-focused content and schema markup
- **Polish language optimization**: Native Polish content with proper language attributes
- **Regional keywords**: Integration of local development market terminology

#### Analytics & Indexation Readiness
- **Google Search Console ready**: Complete sitemap and robots.txt configuration
- **Social media optimization**: Rich preview cards for all social platforms
- **Crawlability**: All content accessible without JavaScript dependencies
- **Index optimization**: Strategic noindex for API endpoints, full index for content pages

The application follows a monorepo structure with clear separation between client and server code, enabling efficient development and deployment workflows while maintaining excellent SEO performance.