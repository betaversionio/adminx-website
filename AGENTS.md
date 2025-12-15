# AGENTS.md - AI Agent Instructions for AdminX

This file provides context and guidelines for AI coding assistants (Cursor, GitHub Copilot, Codeium, Continue, etc.) working on the AdminX codebase.

## Project Overview

**AdminX** is an extensible, configuration-based admin panel framework - think "VS Code for admin panels". It allows developers to build admin interfaces through configuration rather than code, with a rich extension ecosystem.

### Repository Structure

```
AdminX/
├── AdminX/                 # Core admin panel (Turborepo)
│   ├── apps/
│   │   ├── web/           # React + Vite frontend
│   │   └── api/           # NestJS backend
│   └── packages/
│       ├── core/          # Core functionality
│       ├── ui/            # Shared UI components
│       ├── config/        # Configuration schemas
│       └── extensions/    # Extension system
│
└── website/               # Marketing website (Next.js 16)
    ├── src/
    │   ├── app/           # App router pages
    │   └── components/    # UI components
    │       ├── aceternity/   # Aceternity UI components
    │       ├── brand/        # Brand assets
    │       ├── landing/      # Landing page sections
    │       └── ui/           # shadcn/ui components
    └── public/            # Static assets
```

## Tech Stack

### Core Admin Panel
- **Frontend**: React 19, Vite, TypeScript
- **Backend**: NestJS, TypeScript
- **Database**: PostgreSQL, MySQL (via Prisma)
- **Styling**: Tailwind CSS

### Marketing Website
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **UI**: shadcn/ui, Aceternity UI

## Code Conventions

### TypeScript
- Use strict TypeScript with `strict: true`
- Prefer interfaces over types for object shapes
- Use explicit return types on exported functions
- Avoid `any` - use `unknown` and type guards instead

### React Components
- Use functional components with hooks
- Prefer named exports for components
- Use `"use client"` directive only when necessary
- Co-locate component styles with Tailwind

### File Naming
- Components: PascalCase (`MyComponent.tsx`)
- Utilities: camelCase (`utils.ts`)
- Constants: SCREAMING_SNAKE_CASE for values
- Directories: kebab-case

### Import Order
1. React/Next.js imports
2. Third-party libraries
3. Internal packages (`@adminx/*`)
4. Local imports (relative paths)
5. Type imports (with `type` keyword)

## Key Patterns

### Extension System
Extensions follow a standard interface:

```typescript
import { defineExtension } from "adminx";

export const myExtension = defineExtension({
  name: "my-extension",
  version: "1.0.0",
  provider: "provider-name",
  features: ["feature1", "feature2"],
  hooks: {
    onInstall: async () => { /* ... */ },
    onUninstall: async () => { /* ... */ },
  },
});
```

### Configuration Schema
Configuration uses Zod for validation:

```typescript
import { z } from "zod";

export const configSchema = z.object({
  database: z.object({
    provider: z.enum(["postgresql", "mysql"]),
    url: z.string().url(),
  }),
  extensions: z.array(z.string()),
  theme: z.object({
    mode: z.enum(["light", "dark"]),
    primaryColor: z.string(),
  }),
});
```

### Component Structure (Website)
Landing page components follow this pattern:

```typescript
"use client";
import { motion } from "framer-motion";

export function SectionName() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Content */}
      </div>
    </section>
  );
}
```

## Common Tasks

### Adding a New Landing Page Section
1. Create component in `src/components/landing/`
2. Export from `src/components/landing/index.tsx`
3. Add to page in `src/app/page.tsx`

### Adding a New UI Component
1. Use shadcn/ui CLI: `npx shadcn@latest add <component>`
2. Components go to `src/components/ui/`
3. Export from `src/components/ui/index.ts`

### Creating an Extension
1. Create directory in `packages/extensions/`
2. Implement `defineExtension` interface
3. Add to extension registry
4. Write tests

## Testing

- Unit tests: Jest/Vitest
- Component tests: React Testing Library
- E2E tests: Playwright
- Run tests: `pnpm test`

## Environment Variables

```bash
# Website
NEXT_PUBLIC_API_URL=     # API endpoint

# Core Admin
DATABASE_URL=            # Database connection string
JWT_SECRET=              # Authentication secret
REDIS_URL=               # Cache/session store
```

## Do's and Don'ts

### Do
- Follow existing code patterns
- Write type-safe code
- Use semantic HTML elements
- Ensure responsive design (mobile-first)
- Add proper accessibility attributes
- Use Tailwind's design system
- Implement proper error boundaries

### Don't
- Don't use inline styles
- Don't ignore TypeScript errors
- Don't hardcode strings (use constants)
- Don't skip error handling
- Don't add unused dependencies
- Don't commit `.env` files
- Don't break existing tests

## Important Files

| File | Purpose |
|------|---------|
| `adminx.config.ts` | Main configuration file |
| `turbo.json` | Turborepo pipeline config |
| `tailwind.config.ts` | Tailwind theme customization |
| `tsconfig.json` | TypeScript configuration |
| `.env.example` | Environment variables template |

## Design System

### Colors
- Primary: `#2C6DFF` (Blue)
- Accent: `#6EE7FF` (Cyan)
- Success: Emerald
- Error: Red
- Background: Neutral scale

### Typography
- Headings: `tracking-tight`, `font-bold`
- Body: `text-neutral-600` (light), `text-neutral-400` (dark)

### Spacing
- Sections: `py-24 sm:py-32`
- Container: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- Cards: `p-6` or `p-8`

## Getting Help

- README.md - Project overview
- CONTRIBUTING.md - Contribution guidelines
- docs/ - Detailed documentation
- CLAUDE.md - Claude-specific instructions

## Performance Considerations

- Use dynamic imports for heavy components
- Implement proper code splitting
- Optimize images with Next.js Image
- Use React.memo() for expensive renders
- Implement virtual scrolling for long lists
