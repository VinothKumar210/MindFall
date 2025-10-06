# MindFall - AI-Powered Gamified Learning Platform

## Overview

MindFall is a gamified learning application that transforms study materials into an interactive arcade-style game. Users paste their study notes or educational content, and the application generates AI-powered questions that fall down the screen in a fast-paced game format. The application combines education with entertainment through a cyberpunk-themed gaming experience.

**Core Functionality:**
- Text input for study materials (minimum 50 characters)
- AI-powered question generation from user-provided content
- Arcade-style falling game mechanics with multiple-choice questions
- Score tracking, combo system, and lives counter
- Cyberpunk/neon aesthetic with gaming UI elements

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management
- Tailwind CSS with custom cyberpunk/gaming theme

**UI Component System:**
- Shadcn/ui component library built on Radix UI primitives
- Custom design system defined in CSS variables with HSL color format
- Cyberpunk gaming theme with neon colors (cyan primary, magenta secondary, lime accent)
- Custom button variants (hero, game, neon) for gaming aesthetic
- Glow effects and gradient utilities for visual enhancement

**Application Structure:**
- Single Page Application (SPA) with three main routes:
  - `/` - Landing page with hero section and call-to-action
  - `/input` - Text input page for study material submission
  - `/game` - Interactive game interface with falling questions
- Path aliases configured for clean imports (@/, @shared/, @assets/)

**State Management Approach:**
- React Query for API data fetching and caching
- Local component state for game mechanics (lives, score, combo)
- No global state management library (Redux/Zustand) currently implemented

### Backend Architecture

**Server Framework:**
- Express.js 5 server with TypeScript
- Development mode uses tsx with watch mode for hot reloading
- Production mode compiles and runs optimized build

**Architecture Pattern:**
- Minimal backend currently implemented - routes registered but not yet populated
- Vite middleware integration for development with HMR support
- Static file serving for production builds
- Prepared for API route expansion in `/server/routes.ts`

**Development vs Production:**
- Development: Vite dev server with middleware mode and HMR
- Production: Static file serving from dist/public directory
- Request/response logging middleware for API monitoring

### Data Storage

**Current Implementation:**
- No database configured yet
- Shared schema defined using Zod for validation (currently empty)
- Application ready for database integration (likely Postgres with an ORM)

**Expected Data Models:**
- User study materials/notes
- Generated questions with answers and explanations
- User game sessions and scores
- Potentially user profiles and progress tracking

### Authentication & Authorization

**Current State:**
- No authentication system implemented
- Cookie-based session management prepared (credentials: "include" in fetch)
- Ready for integration of authentication middleware

### External Dependencies

**UI & Styling:**
- Radix UI component primitives for accessible, unstyled components
- Tailwind CSS with autoprefixer for cross-browser compatibility
- class-variance-authority (CVA) for variant-based component styling
- Lucide React for icon system

**Form Management:**
- React Hook Form with Hookform Resolvers for form validation
- Zod for schema validation

**Development Tools:**
- ESLint with TypeScript support
- React-specific linting rules (react-hooks, react-refresh)
- Lovable Tagger for development component tracking

**Date & Carousel:**
- date-fns for date manipulation
- Embla Carousel for carousel functionality
- cmdk for command menu implementation

**Theming:**
- next-themes for dark/light mode support (cyberpunk theme as base)

**Expected Future Integrations:**
- AI/LLM API for question generation (OpenAI, Anthropic, or similar)
- Database system (likely Postgres based on typical stack patterns)
- Potential real-time features for multiplayer or leaderboards