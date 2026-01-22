# Enoch Sam Portfolio Website

## Overview

A professional personal portfolio website for Enoch Sam, an IT professional seeking roles in Software Development, QA, and Automation. The site is built as a modern single-page application with a clean, recruiter-friendly design featuring smooth animations, a contact form with database persistence, and responsive mobile-first styling.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style)
- **Animations**: Framer Motion for page transitions and scroll animations
- **Smooth Scrolling**: react-scroll for navigation anchor links
- **Forms**: React Hook Form with Zod validation
- **State Management**: TanStack React Query for server state

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript with ESM modules
- **Build Tool**: esbuild for server bundling, Vite for client
- **API Design**: RESTful endpoints defined in shared routes file with Zod schemas

### Data Storage
- **Database**: PostgreSQL via node-postgres (pg)
- **ORM**: Drizzle ORM with drizzle-zod for schema-to-validation integration
- **Schema Location**: `shared/schema.ts` contains all table definitions
- **Migrations**: Drizzle Kit with `db:push` command

### Project Structure
```
├── client/           # React frontend application
│   ├── src/
│   │   ├── components/   # UI components including shadcn/ui
│   │   ├── hooks/        # Custom React hooks
│   │   ├── lib/          # Utilities and query client
│   │   └── pages/        # Route page components
├── server/           # Express backend
│   ├── routes.ts     # API route handlers
│   ├── storage.ts    # Database access layer
│   └── db.ts         # Database connection
├── shared/           # Shared code between client/server
│   ├── schema.ts     # Drizzle database schemas
│   └── routes.ts     # API route definitions with Zod
└── attached_assets/  # Static images and assets
```

### Key Design Patterns
- **Shared Types**: Database schemas and API contracts defined once in `/shared` and imported by both client and server
- **Type-Safe API**: Routes defined with Zod schemas for input validation and response types
- **Component Composition**: Reusable UI components (ExperienceCard, ProjectCard, SectionHeading) for consistent design
- **Single Page App**: All content renders on Home page with smooth scroll navigation between sections

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via `DATABASE_URL` environment variable
- **connect-pg-simple**: Session storage (available but not currently used)

### UI Component Libraries
- **shadcn/ui**: Complete component library with Radix UI primitives
- **Radix UI**: Accessible component primitives (dialogs, dropdowns, tooltips, etc.)
- **Lucide React**: Icon library

### Development Tools
- **Vite**: Frontend dev server with HMR
- **Drizzle Kit**: Database migration tooling
- **TypeScript**: Full type safety across stack

### Fonts
- Inter: Primary body font
- Space Grotesk: Heading font
- Loaded via Google Fonts CDN