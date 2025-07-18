# Replit.md

## Overview
This is a modern web application showcasing Tomasz Kotliński's portfolio as an AI Project Creator and VIBE Coding Specialist. The project demonstrates his innovative approach to creating MVPs and startups using AI-powered development tools.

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

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints with Zod validation
- **Development**: tsx for TypeScript execution in development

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

The application follows a monorepo structure with clear separation between client and server code, enabling efficient development and deployment workflows.