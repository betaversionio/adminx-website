# AdminX Extensions

Extensions are the core of AdminX's flexibility. Like VS Code extensions, they allow you to add functionality without modifying the core codebase.

## Extension Philosophy

AdminX follows the "VS Code model" for extensions:

1. **Self-contained** - Each extension is a complete package
2. **Declarative** - Extensions declare their capabilities
3. **Sandboxed** - Extensions run in isolation
4. **Vendor-agnostic** - Swap providers by changing extensions

## Quick Start

### Installing an Extension

```bash
# Using AdminX CLI
pnpm adminx add @adminx/auth-rbac

# Or install directly
pnpm add @adminx/auth-rbac
```

### Enabling in Config

```typescript
// adminx.config.ts
import { defineConfig } from "adminx";

export default defineConfig({
  extensions: [
    "@adminx/auth-rbac",
    ["@adminx/analytics-mixpanel", { projectToken: "xxx" }],
  ],
});
```

## Creating an Extension

### Extension Structure

```
my-extension/
├── src/
│   ├── index.ts          # Main entry point
│   ├── client/           # Client-side code (React)
│   │   ├── components/
│   │   └── hooks/
│   ├── server/           # Server-side code (NestJS)
│   │   ├── controllers/
│   │   └── services/
│   └── shared/           # Shared types and utils
├── package.json
├── tsconfig.json
└── README.md
```

### Defining an Extension

```typescript
// src/index.ts
import { defineExtension } from "adminx";

export default defineExtension({
  // Metadata
  name: "my-extension",
  version: "1.0.0",
  displayName: "My Extension",
  description: "Adds amazing features to AdminX",
  author: "Your Name",
  license: "MIT",

  // Dependencies
  dependencies: ["@adminx/core"],

  // Configuration schema
  configSchema: {
    apiKey: { type: "string", required: true },
    region: { type: "string", default: "us-east-1" },
  },

  // Lifecycle hooks
  hooks: {
    onInstall: async (context) => {
      // Run migrations, create tables
      await context.db.runMigration("my-extension");
    },

    onActivate: async (context, config) => {
      // Initialize the extension
      context.registerService("myService", new MyService(config));
    },

    onDeactivate: async (context) => {
      // Cleanup
      context.unregisterService("myService");
    },

    onUninstall: async (context) => {
      // Remove data, cleanup
      await context.db.dropTables("my-extension");
    },
  },

  // Server-side contributions
  server: {
    // Add API routes
    routes: [
      {
        method: "GET",
        path: "/my-extension/status",
        handler: "statusController.getStatus",
      },
    ],

    // Add middleware
    middleware: [
      {
        path: "*",
        handler: "loggingMiddleware",
        order: 100,
      },
    ],

    // Database models
    models: [
      {
        name: "MyModel",
        fields: {
          id: { type: "uuid", primary: true },
          name: { type: "string" },
          createdAt: { type: "datetime", auto: true },
        },
      },
    ],
  },

  // Client-side contributions
  client: {
    // Add pages
    pages: [
      {
        path: "/my-extension",
        component: "MyExtensionPage",
      },
    ],

    // Add sidebar items
    sidebar: [
      {
        label: "My Extension",
        icon: "puzzle",
        path: "/my-extension",
        order: 100,
      },
    ],

    // Add dashboard widgets
    widgets: [
      {
        id: "my-widget",
        component: "MyWidget",
        defaultSize: { width: 2, height: 1 },
      },
    ],

    // Add field types
    fields: [
      {
        type: "my-field",
        component: "MyFieldComponent",
        validator: "myFieldValidator",
      },
    ],
  },
});
```

## Extension Types

### Authentication Extensions

Handle user authentication and authorization.

```typescript
// @adminx/auth-rbac
export default defineExtension({
  name: "@adminx/auth-rbac",
  type: "authentication",

  configSchema: {
    jwtSecret: { type: "string", required: true },
    sessionDuration: { type: "string", default: "7d" },
    roles: { type: "array", default: ["admin", "user"] },
  },

  server: {
    middleware: [
      { path: "*", handler: "authMiddleware", order: 0 },
    ],
    routes: [
      { method: "POST", path: "/auth/login", handler: "authController.login" },
      { method: "POST", path: "/auth/logout", handler: "authController.logout" },
      { method: "GET", path: "/auth/me", handler: "authController.me" },
    ],
  },

  client: {
    pages: [
      { path: "/login", component: "LoginPage", public: true },
    ],
    guards: ["AuthGuard"],
  },
});
```

### Analytics Extensions

Integrate with analytics providers.

```typescript
// @adminx/analytics-mixpanel
export default defineExtension({
  name: "@adminx/analytics-mixpanel",
  type: "analytics",

  configSchema: {
    projectToken: { type: "string", required: true },
    trackPageViews: { type: "boolean", default: true },
  },

  client: {
    scripts: [
      { src: "https://cdn.mxpnl.com/libs/mixpanel-2-latest.min.js" },
    ],
    init: `mixpanel.init('{{projectToken}}')`,
    hooks: {
      onPageView: "mixpanel.track('Page View', { page: location.pathname })",
      onAction: "mixpanel.track(action.type, action.payload)",
    },
  },
});
```

### Payment Extensions

Handle payment processing.

```typescript
// @adminx/payments-stripe
export default defineExtension({
  name: "@adminx/payments-stripe",
  type: "payments",

  configSchema: {
    secretKey: { type: "string", required: true, sensitive: true },
    publishableKey: { type: "string", required: true },
    webhookSecret: { type: "string", required: true, sensitive: true },
  },

  server: {
    routes: [
      { method: "POST", path: "/payments/create-intent", handler: "paymentController.createIntent" },
      { method: "POST", path: "/payments/webhook", handler: "paymentController.handleWebhook" },
    ],
    services: ["PaymentService"],
  },

  client: {
    components: ["PaymentForm", "PaymentHistory"],
    pages: [
      { path: "/payments", component: "PaymentsPage" },
    ],
  },
});
```

## Extension Hooks

### Lifecycle Hooks

| Hook | When Called |
|------|-------------|
| `onInstall` | When extension is first installed |
| `onActivate` | When extension is loaded at startup |
| `onDeactivate` | When extension is being unloaded |
| `onUninstall` | When extension is being removed |
| `onConfigChange` | When configuration changes |

### Data Hooks

| Hook | When Called |
|------|-------------|
| `beforeCreate` | Before a record is created |
| `afterCreate` | After a record is created |
| `beforeUpdate` | Before a record is updated |
| `afterUpdate` | After a record is updated |
| `beforeDelete` | Before a record is deleted |
| `afterDelete` | After a record is deleted |
| `beforeQuery` | Before a query is executed |
| `afterQuery` | After a query returns results |

### UI Hooks

| Hook | When Called |
|------|-------------|
| `onRender` | When a component renders |
| `onNavigate` | When navigation occurs |
| `onFormSubmit` | When a form is submitted |
| `onError` | When an error occurs |

## Extension Context

Extensions receive a context object with useful utilities:

```typescript
interface ExtensionContext {
  // Configuration
  config: ExtensionConfig;
  adminConfig: AdminXConfig;

  // Database
  db: {
    query: (sql: string) => Promise<unknown>;
    runMigration: (name: string) => Promise<void>;
    dropTables: (prefix: string) => Promise<void>;
  };

  // Services
  registerService: (name: string, service: unknown) => void;
  unregisterService: (name: string) => void;
  getService: <T>(name: string) => T;

  // Events
  emit: (event: string, data: unknown) => void;
  on: (event: string, handler: Function) => void;

  // Storage
  storage: {
    get: (key: string) => Promise<unknown>;
    set: (key: string, value: unknown) => Promise<void>;
    delete: (key: string) => Promise<void>;
  };

  // Logging
  logger: {
    info: (message: string) => void;
    warn: (message: string) => void;
    error: (message: string) => void;
  };
}
```

## Publishing Extensions

### Package.json Setup

```json
{
  "name": "@your-org/adminx-my-extension",
  "version": "1.0.0",
  "main": "dist/index.js",
  "types": "dist/index.d.ts",
  "keywords": ["adminx", "adminx-extension"],
  "peerDependencies": {
    "adminx": "^1.0.0"
  },
  "adminx": {
    "type": "extension",
    "displayName": "My Extension",
    "icon": "puzzle"
  }
}
```

### Publishing to npm

```bash
# Build the extension
pnpm build

# Publish to npm
npm publish --access public
```

### Publishing to AdminX Marketplace

```bash
# Validate extension
pnpm adminx validate

# Submit to marketplace
pnpm adminx publish
```

## Official Extensions

### Available Now

| Extension | Description |
|-----------|-------------|
| `@adminx/auth-basic` | Basic email/password authentication |
| `@adminx/auth-rbac` | Role-based access control |
| `@adminx/auth-oauth` | OAuth providers (Google, GitHub, etc.) |
| `@adminx/crud-generator` | Auto-generate CRUD operations |

### Coming Soon

| Extension | Description |
|-----------|-------------|
| `@adminx/analytics-mixpanel` | Mixpanel integration |
| `@adminx/analytics-posthog` | PostHog integration |
| `@adminx/payments-stripe` | Stripe payments |
| `@adminx/payments-lemonsqueezy` | LemonSqueezy integration |
| `@adminx/logging-winston` | Winston logging |
| `@adminx/audit-log` | Audit logging |
| `@adminx/export-csv` | CSV export functionality |
| `@adminx/import-csv` | CSV import functionality |

## Best Practices

1. **Keep extensions focused** - One extension, one responsibility
2. **Use TypeScript** - Full type safety
3. **Handle errors gracefully** - Don't crash the host
4. **Clean up on uninstall** - Remove all created data
5. **Document configuration** - Use clear config schemas
6. **Test thoroughly** - Unit and integration tests
7. **Version correctly** - Follow semver
8. **Minimize dependencies** - Keep extensions lean

## Troubleshooting

### Extension Not Loading

```bash
# Check if installed
pnpm list | grep my-extension

# Verify in config
cat adminx.config.ts | grep my-extension

# Check logs
pnpm adminx logs --extension my-extension
```

### Configuration Errors

```bash
# Validate config
pnpm adminx validate-config

# Check extension schema
pnpm adminx schema @adminx/my-extension
```

### Debugging

```typescript
// Enable debug mode in extension
export default defineExtension({
  debug: true,
  // ...
});
```
