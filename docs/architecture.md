# AdminX Architecture

This document describes the high-level architecture of AdminX, explaining how the different components work together.

## Overview

AdminX follows a modular, plugin-based architecture inspired by VS Code. The system is designed around three core principles:

1. **Configuration over Code** - Define your admin panel through configuration
2. **Extension-First** - Every feature is an extension that can be swapped
3. **Data Sovereignty** - Your data stays in your database

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Client (Browser)                        │
│  ┌─────────────────────────────────────────────────────┐    │
│  │              React + Vite Frontend                   │    │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────────────┐    │    │
│  │  │   Core   │ │    UI    │ │    Extensions    │    │    │
│  │  │  Module  │ │ Library  │ │     (Client)     │    │    │
│  │  └──────────┘ └──────────┘ └──────────────────┘    │    │
│  └─────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP/WebSocket
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                     NestJS API Server                        │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────┐   │
│  │   Auth   │ │   CRUD   │ │  Config  │ │  Extension   │   │
│  │  Module  │ │  Module  │ │  Module  │ │    Loader    │   │
│  └──────────┘ └──────────┘ └──────────┘ └──────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │                  Prisma ORM Layer                     │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   Your Database (Self-Hosted)                │
│            PostgreSQL / MySQL / SQLite / MongoDB             │
└─────────────────────────────────────────────────────────────┘
```

## Monorepo Structure

AdminX uses Turborepo for managing the monorepo:

```
AdminX/
├── apps/
│   ├── web/                    # React + Vite frontend
│   │   ├── src/
│   │   │   ├── components/     # UI components
│   │   │   ├── pages/          # Page components
│   │   │   ├── hooks/          # React hooks
│   │   │   ├── stores/         # State management
│   │   │   └── extensions/     # Client-side extensions
│   │   └── vite.config.ts
│   │
│   └── api/                    # NestJS backend
│       ├── src/
│       │   ├── modules/        # Feature modules
│       │   ├── core/           # Core services
│       │   ├── extensions/     # Server-side extensions
│       │   └── prisma/         # Database layer
│       └── nest-cli.json
│
├── packages/
│   ├── core/                   # Shared core functionality
│   │   ├── src/
│   │   │   ├── config/         # Configuration system
│   │   │   ├── types/          # TypeScript types
│   │   │   └── utils/          # Utility functions
│   │   └── package.json
│   │
│   ├── ui/                     # Shared UI components
│   │   ├── src/
│   │   │   ├── components/     # React components
│   │   │   ├── hooks/          # Shared hooks
│   │   │   └── styles/         # CSS/Tailwind
│   │   └── package.json
│   │
│   ├── config/                 # Configuration schemas
│   │   ├── src/
│   │   │   ├── schemas/        # Zod schemas
│   │   │   └── validators/     # Validation logic
│   │   └── package.json
│   │
│   └── extensions/             # Extension SDK
│       ├── src/
│       │   ├── types/          # Extension types
│       │   ├── hooks/          # Extension lifecycle
│       │   └── registry/       # Extension registry
│       └── package.json
│
├── extensions/                 # Official extensions
│   ├── auth-basic/
│   ├── auth-rbac/
│   ├── analytics-mixpanel/
│   └── payments-stripe/
│
└── turbo.json                  # Turborepo configuration
```

## Core Components

### 1. Configuration System

The configuration system is the heart of AdminX. It processes `adminx.config.ts` and generates the runtime configuration.

```typescript
// packages/config/src/config-loader.ts
export class ConfigLoader {
  async load(configPath: string): Promise<AdminXConfig> {
    const rawConfig = await import(configPath);
    const validated = await this.validate(rawConfig);
    const resolved = await this.resolveExtensions(validated);
    return resolved;
  }
}
```

### 2. Extension System

Extensions are loaded dynamically and can modify both client and server behavior.

```typescript
// packages/extensions/src/extension-host.ts
export class ExtensionHost {
  private extensions: Map<string, Extension> = new Map();

  async loadExtension(name: string): Promise<void> {
    const extension = await this.resolve(name);
    await extension.activate(this.context);
    this.extensions.set(name, extension);
  }

  async callHook(hookName: string, ...args: unknown[]): Promise<void> {
    for (const extension of this.extensions.values()) {
      await extension.hooks?.[hookName]?.(...args);
    }
  }
}
```

### 3. Resource System

Resources define the data models and their UI representation:

```typescript
// packages/core/src/resource.ts
export interface Resource {
  name: string;
  label: string;
  fields: Field[];

  // Generated from fields
  list: ListConfig;
  form: FormConfig;

  // Hooks
  hooks?: {
    beforeCreate?: (data: unknown) => Promise<unknown>;
    afterCreate?: (data: unknown) => Promise<void>;
    // ... more hooks
  };
}
```

### 4. API Layer

The NestJS backend provides a RESTful API with automatic CRUD generation:

```typescript
// apps/api/src/modules/crud/crud.controller.ts
@Controller(':resource')
export class CrudController {
  @Get()
  async list(@Param('resource') resource: string) {
    return this.crudService.list(resource);
  }

  @Post()
  async create(@Param('resource') resource: string, @Body() data: unknown) {
    return this.crudService.create(resource, data);
  }

  // ... other CRUD operations
}
```

## Data Flow

### 1. Configuration Loading

```
adminx.config.ts
       │
       ▼
┌─────────────────┐
│  Config Loader  │
└─────────────────┘
       │
       ├──▶ Validate schema (Zod)
       ├──▶ Resolve extensions
       └──▶ Generate runtime config
              │
              ▼
       Runtime Config (JSON)
```

### 2. Request Flow

```
Client Request
       │
       ▼
┌─────────────────┐
│  API Gateway    │ ◄── Authentication
└─────────────────┘
       │
       ▼
┌─────────────────┐
│  Extension      │ ◄── Pre-hooks
│  Middleware     │
└─────────────────┘
       │
       ▼
┌─────────────────┐
│  CRUD Service   │ ◄── Business logic
└─────────────────┘
       │
       ▼
┌─────────────────┐
│  Prisma ORM     │ ◄── Database access
└─────────────────┘
       │
       ▼
    Database
```

### 3. Extension Lifecycle

```
Extension Install
       │
       ▼
┌─────────────────┐
│   onInstall()   │ ◄── Run migrations, setup
└─────────────────┘
       │
       ▼
┌─────────────────┐
│   activate()    │ ◄── Register hooks, routes
└─────────────────┘
       │
       ▼
    Running
       │
       ▼
┌─────────────────┐
│  deactivate()   │ ◄── Cleanup
└─────────────────┘
       │
       ▼
┌─────────────────┐
│  onUninstall()  │ ◄── Remove data, cleanup
└─────────────────┘
```

## Extension Points

AdminX provides numerous extension points:

| Extension Point | Description |
|-----------------|-------------|
| `routes` | Add custom API routes |
| `middleware` | Add request middleware |
| `hooks` | Lifecycle hooks (beforeCreate, afterUpdate, etc.) |
| `ui.components` | Add custom UI components |
| `ui.pages` | Add custom pages |
| `ui.widgets` | Dashboard widgets |
| `fields` | Custom field types |
| `validators` | Custom validation rules |
| `formatters` | Data formatters |

## State Management

### Client State

The frontend uses a combination of:

- **Zustand** for global state
- **React Query** for server state
- **React Context** for extension state

```typescript
// apps/web/src/stores/admin.store.ts
export const useAdminStore = create<AdminState>((set) => ({
  config: null,
  currentResource: null,
  sidebarOpen: true,

  setConfig: (config) => set({ config }),
  setResource: (resource) => set({ currentResource: resource }),
}));
```

### Server State

The backend maintains minimal state, relying on:

- Database for persistent data
- Redis for caching and sessions
- In-memory for extension state

## Security Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Security Layers                           │
├─────────────────────────────────────────────────────────────┤
│  Layer 1: Authentication                                     │
│  - JWT tokens                                                │
│  - Session management                                        │
│  - OAuth providers                                           │
├─────────────────────────────────────────────────────────────┤
│  Layer 2: Authorization                                      │
│  - Role-based access control (RBAC)                         │
│  - Resource-level permissions                                │
│  - Field-level permissions                                   │
├─────────────────────────────────────────────────────────────┤
│  Layer 3: Data Validation                                    │
│  - Input validation (Zod)                                    │
│  - SQL injection prevention (Prisma)                         │
│  - XSS protection                                           │
├─────────────────────────────────────────────────────────────┤
│  Layer 4: Audit Logging                                      │
│  - Action logging                                            │
│  - Change tracking                                           │
│  - Security events                                           │
└─────────────────────────────────────────────────────────────┘
```

## Performance Considerations

1. **Lazy Loading** - Extensions and resources are loaded on demand
2. **Code Splitting** - Frontend bundles are split by route
3. **Caching** - Redis caching for frequently accessed data
4. **Database Optimization** - Prisma query optimization
5. **CDN** - Static assets served via CDN

## Deployment Architecture

```
┌─────────────────┐     ┌─────────────────┐
│   CDN (Vercel)  │     │  Load Balancer  │
│   Static Assets │     │                 │
└─────────────────┘     └─────────────────┘
                               │
                    ┌──────────┴──────────┐
                    │                     │
              ┌─────▼─────┐         ┌─────▼─────┐
              │  API Pod  │         │  API Pod  │
              │    #1     │         │    #2     │
              └───────────┘         └───────────┘
                    │                     │
                    └──────────┬──────────┘
                               │
                    ┌──────────▼──────────┐
                    │      Database       │
                    │   (Primary + Read   │
                    │      Replicas)      │
                    └─────────────────────┘
```

## Next Steps

- [Extensions](./extensions.md) - Deep dive into the extension system
- [Configuration](./configuration.md) - Configuration reference
- [API Reference](./api-reference.md) - API documentation
