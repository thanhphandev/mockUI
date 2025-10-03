# KPIPilot Development Guide

## Project Architecture

**KPIPilot** is a monorepo KPI Management System built with Express backend and React (Vite) frontend, designed for Vietnamese business users.

### Tech Stack
- **Frontend**: React 18 + Vite + Wouter (routing) + TanStack Query + Framer Motion
- **Backend**: Express + TypeScript (ESM modules)
- **Database**: PostgreSQL via Drizzle ORM (currently using MemStorage stub)
- **UI**: Shadcn UI (New York style) + TailwindCSS + Radix UI primitives
- **Language**: Vietnamese UI text throughout

### Key Directory Structure
```
client/src/          # React frontend
  pages/             # Route components (Dashboard, KPIList, etc.)
  components/        # Reusable UI components
  components/ui/     # Shadcn UI primitives
  components/examples/ # Reference implementations (not in use)
server/              # Express backend
  index.ts           # Server entry + middleware setup
  routes.ts          # API route definitions (minimal stub)
  storage.ts         # Database abstraction layer (MemStorage)
shared/              # Shared between client/server
  schema.ts          # Drizzle schema + Zod validation
  mockData.ts        # Vietnamese mock data for UI
```

## Critical Development Patterns

### Path Aliases (Vite)
Always use these import aliases:
- `@/` → `client/src/`
- `@shared/` → `shared/`
- `@assets/` → `attached_assets/`

Example: `import { kpis } from "@shared/mockData";`

### Data Flow Pattern
Currently **frontend-only** with mock data. Backend routes are stubbed:
1. Pages import from `@shared/mockData` directly
2. No API calls implemented yet in `server/routes.ts`
3. Storage layer exists but only has User schema

When adding API integration:
- Define schemas in `shared/schema.ts` (Drizzle + Zod)
- Add methods to `IStorage` interface in `server/storage.ts`
- Implement in both `MemStorage` and future DB storage
- Use TanStack Query in components with `apiRequest` helper

### UI Component Pattern
All pages follow this structure:
```tsx
import { motion } from "framer-motion";

export default function PageName() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-name"
    >
      {/* Page header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Vietnamese Title</h1>
        <p className="text-muted-foreground mt-1">Vietnamese description</p>
      </div>
      {/* Content */}
    </motion.div>
  );
}
```

### Routing (Wouter)
- Routes defined in `client/src/App.tsx` using `<Route>` components
- Navigation: `const [, setLocation] = useLocation(); setLocation("/path")`
- No Next.js despite requirement doc - this is Vite + Express

### Styling Conventions
- Use Shadcn UI components from `@/components/ui/`
- TailwindCSS for spacing/layout: `p-4 md:p-8 space-y-6`
- Responsive: mobile-first (`md:`, `lg:` breakpoints)
- Vietnamese-specific: all user-facing text in Vietnamese

## Development Workflow

### Running the App
```bash
npm run dev          # Start Express + Vite dev server (port 5000)
npm run build        # Build both frontend and backend
npm run check        # TypeScript check
npm run db:push      # Push Drizzle schema to database
```

### Database Setup
1. Set `DATABASE_URL` environment variable (required by `drizzle.config.ts`)
2. Update schema in `shared/schema.ts`
3. Run `npm run db:push` to sync
4. Replace `MemStorage` with actual DB implementation in `server/storage.ts`

### Adding New Features
1. **New Page**: Create in `client/src/pages/`, add route in `App.tsx`
2. **New Component**: Add to `client/src/components/`, use Shadcn patterns
3. **New API**: Define schema in `shared/schema.ts`, add route in `server/routes.ts`, implement in `storage.ts`
4. **New Mock Data**: Add to `shared/mockData.ts` with Vietnamese text

### Shadcn UI Integration
Config in `components.json`:
- Style: `new-york`
- Base color: `neutral`
- CSS variables enabled
- Install new components: `npx shadcn@latest add <component-name>`

## Important Notes

- **Port 5000 only**: Other ports are firewalled (see `server/index.ts`)
- **ESM modules**: All imports use `.js` extensions or omit them
- **Vietnamese first**: UI text, mock data, comments all in Vietnamese
- **No authentication yet**: Login page exists but routes are stubbed
- **Examples folder**: `client/src/components/examples/` contains reference code, not actively used
- **Session setup**: Express-session configured but passport routes not implemented

## Testing Patterns
- Use `data-testid` attributes on key elements (e.g., `data-testid="page-dashboard"`)
- Examples: `button-create-kpi`, `input-search-kpi`, `table-kpi`

## Common Tasks

**Add a new KPI field:**
1. Update `mockData.ts` kpis array
2. Update `KPITable` component props/interface
3. Add table column in `KPITable.tsx`
4. Later: add to `shared/schema.ts` when implementing backend

**Create a new page:**
1. Create `client/src/pages/NewPage.tsx` with motion wrapper
2. Add route in `App.tsx`: `<Route path="/new" component={NewPage} />`
3. Add sidebar link in `AppSidebar.tsx` menuItems array
