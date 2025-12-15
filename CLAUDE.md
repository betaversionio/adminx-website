# CLAUDE.md - Claude Code Instructions

This file provides specific context for Claude Code when working on the AdminX project.

## Project Context

AdminX is the "VS Code of Admin Panels" - a configuration-based, extensible admin panel framework. This repository contains:

1. **AdminX Core** (`AdminX/`) - The main admin panel (React + Vite frontend, NestJS backend)
2. **Marketing Website** (`website/`) - Landing page built with Next.js 16

## Current Directory: Website

You are currently in the `website/` directory - the marketing/landing page for AdminX.

### Key Technologies
- Next.js 16 with App Router
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion for animations
- shadcn/ui + Aceternity UI components

### Directory Structure
```
website/
├── src/
│   ├── app/
│   │   ├── layout.tsx      # Root layout
│   │   ├── page.tsx        # Landing page
│   │   └── globals.css     # Global styles
│   ├── components/
│   │   ├── aceternity/     # Aceternity UI (glowing effects, text flip)
│   │   ├── brand/          # Logo, brand assets
│   │   ├── landing/        # Page sections (Hero, Features, etc.)
│   │   └── ui/             # shadcn/ui components
│   ├── hooks/              # Custom React hooks
│   └── lib/
│       └── utils.ts        # Utility functions (cn helper)
├── public/                 # Static assets
└── tailwind.config.ts      # Tailwind configuration
```

## Build & Run Commands

```bash
# Development
pnpm dev          # Start dev server at localhost:3000

# Production
pnpm build        # Build for production
pnpm start        # Start production server

# Quality
pnpm lint         # Run ESLint
```

## Code Style Guidelines

### Component Pattern
All landing page sections follow this pattern:

```typescript
"use client";
import { motion } from "framer-motion";

export function ComponentName() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section content */}
      </div>
    </section>
  );
}
```

### Animation Pattern
Use Framer Motion with these conventions:

```typescript
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.5, delay: index * 0.1 }}
>
```

### Styling Conventions
- Use Tailwind CSS exclusively
- Dark mode: Use `dark:` variants
- Responsive: Mobile-first with `sm:`, `md:`, `lg:` breakpoints
- Spacing: Follow the established patterns (`py-24 sm:py-32` for sections)

### Color Palette
```css
Primary Blue:    #2C6DFF / rgb(44, 109, 255)
Accent Cyan:     #6EE7FF / rgb(110, 231, 255)
Accent Pink:     #FF8EC7
Background:      neutral-50 (light) / neutral-950 (dark)
Text Primary:    neutral-900 (light) / white (dark)
Text Secondary:  neutral-600 (light) / neutral-400 (dark)
```

## Common Modifications

### Adding a New Section
1. Create `src/components/landing/new-section.tsx`
2. Export from `src/components/landing/index.tsx`
3. Import and add to `src/app/page.tsx`

### Adding a UI Component
```bash
npx shadcn@latest add button
```
Components are automatically placed in `src/components/ui/`.

### Modifying Theme
Edit `tailwind.config.ts` for:
- Colors
- Fonts
- Animations
- Custom utilities

## Important Patterns to Maintain

### Gradient Backgrounds
```typescript
// Spotlight effect
<div className="bg-[radial-gradient(ellipse_at_top,rgba(44,109,255,0.12),transparent_55%)]" />

// Grid background
<div className="bg-[linear-gradient(to_right,rgba(0,0,0,0.04)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
```

### Card Pattern
```typescript
<div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xl dark:border-neutral-800 dark:bg-neutral-900">
```

### Button Pattern
```typescript
// Primary
<button className="rounded-lg bg-neutral-900 px-8 py-3 text-white dark:bg-white dark:text-neutral-900">

// Secondary
<button className="rounded-lg border border-neutral-200 bg-white px-8 py-3 dark:border-white/20 dark:bg-white/10">
```

## Files to Reference

When making changes, check these files for consistency:
- `tailwind.config.ts` - Theme configuration
- `src/components/landing/hero.tsx` - Main design patterns
- `src/components/landing/features.tsx` - Card/grid patterns
- `src/lib/utils.ts` - Utility functions (cn helper)

## Extension System Context

AdminX uses a VS Code-like extension model:

```typescript
import { defineExtension } from "adminx";

export const extension = defineExtension({
  name: "extension-name",
  provider: "provider",
  features: ["feature1", "feature2"],
});
```

Key extension categories:
- Authentication (OTP, SSO, RBAC)
- Analytics (Mixpanel, PostHog, Amplitude)
- Payments (Stripe, LemonSqueezy)
- Logging
- Database adapters

## Testing Locally

1. Run `pnpm dev`
2. Open http://localhost:3000
3. Test both light and dark modes
4. Check responsive design at various breakpoints

## Don't Forget

- Always use TypeScript strictly
- Maintain dark mode compatibility
- Ensure animations are smooth (use `will-change` sparingly)
- Keep bundle size in mind - use dynamic imports for heavy components
- Follow existing code patterns for consistency
