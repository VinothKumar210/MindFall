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
- RESTful API with 4 main endpoints for game functionality
- Vite middleware integration for development with HMR support
- Static file serving for production builds
- Request/response logging middleware for API monitoring

**API Endpoints:**
- `POST /api/generate-questions` - Generate questions from text and create game session
- `POST /api/validate-answer` - Validate user answers (with AI semantic checking for typing mode)
- `GET /api/session/:id` - Retrieve game session data
- `POST /api/end-game/:id` - Calculate and return final game statistics

**Development vs Production:**
- Development: Vite dev server with middleware mode and HMR
- Production: Static file serving from dist/public directory

### Data Storage

**Current Implementation:**
- In-memory storage using MemStorage class
- Shared schema defined using Zod for validation in `shared/schema.ts`
- Session-based game state management

**Data Models:**
- **Question**: id, question text, options array (4 for option mode, 0 for typing mode), answer, explanation
- **GameSession**: id, textInput, questions array, gameMode (option/typing), score, lives, combo, maxCombo, xp, coins, answeredCount, correctCount, createdAt
- **ValidateAnswer**: sessionId, questionId, userAnswer, gameMode
- **AnswerResult**: correct, score, streak, xp, coins, correctAnswer (optional), explanation (optional)

**Game Logic:**
- Base score: 10 points per correct answer
- Combo multiplier: increases every 3 consecutive correct answers
- XP gain: 10 XP × combo multiplier
- Coins gain: combo multiplier ÷ 2 (rounded down)
- Lives: start with 3, lose 1 per wrong answer
- Accuracy: calculated from correctCount / answeredCount

### AI Integration

**Google Gemini Integration:**
- Using Gemini 1.5 Flash model for question generation and semantic answer validation
- JSON response format for structured output
- GEMINI_API_KEY environment variable for secure API key management

**AI Services:**
- **Question Generation**: Generates 15 questions from input text
  - Option mode: 4 multiple-choice options (A, B, C, D)
  - Typing mode: Short-answer questions with semantic validation
- **Semantic Answer Validation**: AI-powered similarity checking for typing mode
  - Accepts alternative phrasings and minor spelling mistakes
  - Fallback to exact match if AI validation fails

### Authentication & Authorization

**Current State:**
- No authentication system implemented
- Cookie-based session management prepared (credentials: "include" in fetch)
- Ready for integration of authentication middleware

### External Dependencies

**Backend:**
- OpenAI SDK for AI-powered question generation and validation
- Zod for runtime validation and type safety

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

### Recent Changes (October 6, 2025)

**Backend Implementation:**
- Implemented complete backend API for MindFall game
- Added OpenAI integration for AI-powered question generation and semantic answer validation
- Created data models and storage system for game sessions
- Built RESTful API with proper error handling and validation
- Implemented game logic with combo system, XP, and coins
- Fixed accuracy calculation to use correct answer count (not score-based)
- Added tracking for maxCombo and answeredCount to prevent client spoofing

**Frontend Implementation (Latest):**
- Fixed question generation from user-provided text (no longer showing only demo questions)
- Added game mode selection UI to TextInput page (Multiple Choice vs Short Answer)
- Implemented actual API integration in TextInput page to call /api/generate-questions
- Updated Game page to fetch questions from API using sessionId from URL
- Added loading state and error handling with fallback to demo questions
- Fixed query key format to properly include sessionId in API requests
- Added comprehensive error handling for session fetch failures

**AI Integration Update:**
- Migrated from OpenAI to Google Gemini AI (Gemini 1.5 Flash model)
- Updated all AI service calls to use Gemini API
- Configured GEMINI_API_KEY for API authentication
- Maintained full compatibility with existing question generation and validation features