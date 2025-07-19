# SciNote - Pop Science Video Note-Taking App

## Overview

SciNote is a full-stack web application that transforms Pop Science videos into smart, structured notes. The app allows users to submit YouTube video URLs and generates comprehensive notes with key concepts, main points, quotes, and study tips using AI processing.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **UI Library**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: React Hook Form for form handling, TanStack Query for server state
- **Build Tool**: Vite with hot module replacement for development

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **API Style**: RESTful endpoints with JSON responses
- **Data Storage**: In-memory storage with interface for future database integration
- **Session Management**: Mock authentication system (production-ready authentication not implemented)

### Mobile-First Design
- Responsive design optimized for mobile devices
- Bottom navigation bar for mobile app-like experience
- Gradient headers and card-based layouts
- Touch-friendly UI components

## Key Components

### Authentication System
- Mock login/signup functionality with form validation
- Zod schema validation for user input
- Session-based user state (currently mock implementation)
- User profiles with basic information storage

### Video Processing Pipeline
- YouTube URL input and validation
- Mock video analysis and transcript extraction
- AI-powered note generation (currently simulated)
- Progress tracking during processing

### Note Management
- Structured note format with key concepts, main points, quotes, and study tips
- Category-based organization (Physics, Biology, Chemistry, etc.)
- Color-coded concept cards for visual learning
- Search and filter functionality across all notes

### User Interface Components
- **GradientHeader**: Reusable header component with gradient backgrounds
- **BottomNav**: Mobile navigation with active state indicators
- **Card-based layouts**: Consistent design pattern throughout the app
- **Form components**: React Hook Form integration with Shadcn/ui

## Data Flow

1. **User Authentication**: Login/signup forms validate input and create user sessions
2. **Video Submission**: Users paste YouTube URLs which are validated and queued for processing
3. **Processing Pipeline**: Videos are analyzed (currently mocked) and notes are generated
4. **Note Display**: Structured notes are presented with categorized sections and visual elements
5. **Data Persistence**: Currently uses in-memory storage with interface ready for database integration

## External Dependencies

### Database Integration (Ready for Implementation)
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Migrations**: Drizzle Kit for database schema management
- **Schema**: Defined user, video, and note tables with proper relationships

### Development Tools
- **Replit Integration**: Cartographer plugin for development environment
- **Error Handling**: Runtime error overlay for development
- **Type Safety**: Full TypeScript coverage across frontend and backend

### UI and Styling
- **Component Library**: Extensive Shadcn/ui component collection
- **Icons**: Lucide React icon library
- **Styling**: PostCSS with Tailwind CSS and Autoprefixer
- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox

## Deployment Strategy

### Development Environment
- Vite development server with HMR
- Express server with middleware for API routes
- Concurrent development setup serving both frontend and backend

### Production Build
- Frontend: Vite build pipeline outputting to `dist/public`
- Backend: ESBuild bundling server code to `dist/index.js`
- Static file serving through Express in production mode

### Database Setup
- Drizzle configuration ready for PostgreSQL deployment
- Environment variable-based database URL configuration
- Migration system prepared for schema deployment

### Key Features Ready for Enhancement
- Video processing can be connected to real AI services
- Database layer is fully configured and ready for activation
- Authentication system can be upgraded to production-ready solution
- Mobile app deployment capabilities through PWA features

The application follows a clean separation of concerns with shared TypeScript schemas, making it easy to maintain and extend functionality.