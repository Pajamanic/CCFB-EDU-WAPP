# Chester County Food Bank Web Application

## Overview

A community-focused web application designed to help Chester County residents discover anti-inflammatory eating resources, healthy recipes, and local food assistance programs. The application emphasizes accessibility, mobile-first design, and clarity for users with varying digital literacy levels.

**Purpose**: Provide accessible nutrition education and connect community members with local food resources through an easy-to-use recipe database and resource locator.

**Target Audience**: Chester County, PA residents seeking healthy eating guidance and food assistance, with emphasis on anti-inflammatory nutrition education.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript using Vite as the build tool

**Routing**: Wouter for lightweight client-side routing with the following page structure:
- Home (`/`) - Hero section with quick navigation to recipes and learning materials
- Recipes (`/recipes`) - Filterable recipe catalog with search functionality
- Recipe Detail (`/recipes/:id`) - Individual recipe view with ingredients, instructions, and nutrition benefits
- Learn (`/learn`) - Educational content hub about anti-inflammatory eating with integrated health condition guides
- Condition Pages (`/conditions/:slug`) - Individual condition guides with educational content, food guidance, and interactive learning elements
- Medically Tailored Search (`/medically-tailored`) - Filter foods and recipes by health condition and dietary preferences

**Medically Tailored Search Feature**:
- Filters by 5 health conditions: Type 2 Diabetes, High Blood Pressure, Heart & Cholesterol, Weight & Metabolic Health, Inflammation & Joint Pain
- Optional dietary filters: Vegetarian, Vegan, Gluten-Free
- Shows recommended foods (green cards) and foods to limit (amber cards) for selected condition
- Displays matching recipes fetched from API with condition filtering
- All content marked as placeholder for RD (Registered Dietitian) review

**UI Component System**: shadcn/ui components with Radix UI primitives, customized for the "New York" style variant. Design follows Material Design 3 principles adapted for community health accessibility.

**Design Principles**:
- Accessibility-first with high contrast, large touch targets (minimum 48px), and clear labels
- Mobile-first responsive design with breakpoints at 768px (tablet) and 1024px (desktop)
- Inter font family for exceptional screen readability
- Generous spacing using Tailwind's 4-point spacing scale
- Maximum content width of 7xl (80rem) for optimal reading

**State Management**: 
- TanStack Query (React Query) for server state and API data caching
- Local component state for UI interactions (filters, search, modals)

**Styling**: 
- Tailwind CSS with custom design tokens defined in CSS variables
- Theme system supporting light/dark modes with HSL color values
- Custom utility classes for elevation effects (`hover-elevate`, `active-elevate-2`)

### Backend Architecture

**Server Framework**: Express.js with TypeScript running on Node.js

**API Structure**: RESTful endpoints organized by resource type:
- `/api/recipes` - Recipe CRUD operations with query parameter filtering
- `/api/recipes/:id` - Individual recipe retrieval
- `/api/resources` - Food assistance location queries with search/filter support
- `/api/resources/:id` - Individual resource details

**Middleware Stack**:
- JSON body parsing with raw body preservation for webhooks
- URL-encoded form data parsing
- Request logging with timestamps and duration tracking
- Static file serving for production builds

**Development Server**: Vite dev server in middleware mode with HMR over WebSocket at `/vite-hmr` path

**Build Process**: 
- Client built with Vite to `dist/public`
- Server bundled with esbuild to `dist/index.cjs` with selective dependency bundling for faster cold starts
- Allowlist of dependencies bundled into server output to reduce file system calls

### Data Layer

**Database**: PostgreSQL accessed via Neon serverless driver with WebSocket connections

**ORM**: Drizzle ORM for type-safe database operations with schema-driven development

**Schema Structure**:

```typescript
users {
  id: UUID (primary key)
  username: text (unique)
  password: text (hashed)
}

recipes {
  id: UUID (primary key)
  title: text
  image: text (URL)
  prepTime: text
  cookTime: text
  servings: integer
  tags: text[] (array for multiple classifications)
  mealType: text (breakfast/lunch/dinner/snack)
  budgetLevel: text (budget-friendly/moderate)
  dietaryTags: text[] (vegetarian/vegan/gluten-free)
  timeCategory: text
  isAntiInflammatory: boolean
  conditions: text[] (health conditions: diabetes, high-blood-pressure)
  ingredients: text[] (ordered list)
  instructions: text[] (ordered steps)
  equipment: text[]
  benefits: text (nutrition information)
  tips: text (cooking suggestions)
}

resources {
  id: UUID (primary key)
  name: text
  type: text (food-pantry/farmers-market/community-garden/meal-program)
  address: text
  city: text
  phone: text
  hours: text
  distance: text (calculated or stored)
}
```

**Storage Layer**: `DatabaseStorage` class implementing `IStorage` interface provides:
- User authentication queries
- Recipe filtering by multiple criteria (meal type, budget, dietary restrictions, cooking style, nutrition tags)
- Resource filtering by type and location with text search support
- CRUD operations for all entities

**Query Patterns**: 
- Uses Drizzle's `eq`, `ilike`, `or`, and `sql` operators for flexible filtering
- Array column filtering for tags and dietary restrictions
- Text search across multiple fields for recipes and resources

### External Dependencies

**Core Runtime Dependencies**:
- `@neondatabase/serverless` - PostgreSQL database driver with WebSocket support
- `drizzle-orm` - Type-safe ORM with PostgreSQL dialect
- `express` - Web server framework
- `react` + `react-dom` - UI rendering
- `@tanstack/react-query` - Server state management
- `wouter` - Client-side routing

**UI Component Libraries**:
- `@radix-ui/*` - Unstyled accessible component primitives (accordion, dialog, dropdown, popover, etc.)
- `tailwindcss` - Utility-first CSS framework
- `class-variance-authority` - Type-safe variant styling
- `lucide-react` - Icon library

**Form & Validation**:
- `react-hook-form` - Form state management
- `@hookform/resolvers` - Form validation resolvers
- `zod` - Schema validation
- `drizzle-zod` - Drizzle schema to Zod validation converters

**Development Tools**:
- `vite` - Build tool and dev server
- `tsx` - TypeScript execution for development
- `esbuild` - Production server bundling
- `@replit/vite-plugin-*` - Replit-specific development plugins

**Database Tooling**:
- `drizzle-kit` - Database migrations and schema management
- `ws` - WebSocket implementation for Neon serverless connections

**Planned Integrations** (not yet implemented):
- User authentication system (session management infrastructure present)
- Image storage service for recipe photos
- Geolocation services for resource distance calculation
- Print stylesheet optimization for recipe printing