# Veefibe Solutions - Customer Service Portal

## Overview

Veefibe Solutions Customer Service Portal is a React-based web application designed for IT and broadband service customers to submit complaints, report CCTV issues, book new installations, and contact customer support. The application follows a clean, utility-focused design inspired by modern service apps like Uber and Airbnb, prioritizing user task completion with a mobile-first approach.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The application uses a modern React stack with TypeScript, built on Vite for fast development and optimized builds. The frontend follows a component-based architecture with:

- **React 18** with TypeScript for type safety and modern React features
- **Wouter** for lightweight client-side routing instead of React Router
- **TanStack Query** for server state management and API interactions
- **React Hook Form** with Zod validation for form handling and validation
- **Shadcn/ui** component library with Radix UI primitives for consistent, accessible UI components

### Design System
The application implements a comprehensive design system with:

- **Tailwind CSS** for utility-first styling with custom CSS variables for theming
- **Inter font** from Google Fonts for consistent typography
- **Light/dark mode support** with user preference persistence
- **Custom color palette** with deep blue primary colors and semantic color tokens
- **Responsive design** with mobile-first approach and touch-friendly interfaces

### Component Structure
The codebase is organized into reusable components following atomic design principles:

- **Dashboard cards** for main navigation and service selection
- **Form components** for complaints, CCTV reports, and bookings with file upload capabilities
- **Selection components** for multi-step user flows
- **Contact components** with WhatsApp, phone, and email integration

### Data Management
The application currently uses mock data for development but is architected for easy backend integration:

- **Drizzle ORM** configured for PostgreSQL database interactions
- **Zod schemas** for type-safe data validation on both client and server
- **Form state management** with React Hook Form for optimal user experience
- **File upload handling** with drag-and-drop support for attachments

### Routing and Navigation
The application uses a single-page application approach with:

- **Wouter router** for lightweight client-side routing
- **Programmatic navigation** for form completion flows
- **Back button support** throughout multi-step processes
- **404 handling** for undefined routes

### State Management Strategy
The application employs a minimal state management approach:

- **Local component state** for UI interactions and form data
- **TanStack Query** for server state and caching
- **Theme state** persisted in localStorage
- **Toast notifications** for user feedback and success messages

## External Dependencies

### UI and Design
- **Shadcn/ui** - Component library with Radix UI primitives for accessible components
- **Tailwind CSS** - Utility-first CSS framework for styling
- **Lucide React** - Icon library for consistent iconography
- **React Icons** - Additional icons including WhatsApp branding

### Forms and Validation
- **React Hook Form** - Performant form library with minimal re-renders
- **Zod** - TypeScript-first schema validation library
- **@hookform/resolvers** - Integration between React Hook Form and Zod

### Database and Backend
- **Drizzle ORM** - Type-safe SQL ORM for PostgreSQL
- **@neondatabase/serverless** - Serverless PostgreSQL database connection
- **Express.js** - Web framework for API server (currently minimal implementation)

### Development Tools
- **Vite** - Fast build tool and development server
- **TypeScript** - Static type checking for JavaScript
- **ESBuild** - Fast JavaScript bundler for production builds
- **@replit/vite-plugin-runtime-error-modal** - Development error handling

### Deployment Considerations
The application is configured for deployment on Replit with:

- **Environment variable support** for database connections
- **Production build optimization** with asset bundling
- **Static asset serving** through Express.js server
- **Development/production environment detection**