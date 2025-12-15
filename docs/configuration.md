# AdminX Configuration

AdminX is entirely configuration-driven. This document covers all configuration options.

## Configuration File

Create `adminx.config.ts` in your project root:

```typescript
import { defineConfig } from "adminx";

export default defineConfig({
  // Configuration options
});
```

## Full Configuration Reference

```typescript
import { defineConfig } from "adminx";

export default defineConfig({
  // ===================
  // DATABASE
  // ===================
  database: {
    // Database provider
    provider: "postgresql", // "postgresql" | "mysql" | "sqlite" | "mongodb"

    // Connection URL
    url: process.env.DATABASE_URL,

    // Connection pool settings
    pool: {
      min: 2,
      max: 10,
    },

    // SSL configuration
    ssl: {
      enabled: true,
      rejectUnauthorized: true,
    },

    // Logging
    logging: ["query", "error"], // "query" | "error" | "info" | "warn"
  },

  // ===================
  // EXTENSIONS
  // ===================
  extensions: [
    // Simple extension (no config)
    "@adminx/auth-basic",

    // Extension with configuration
    ["@adminx/auth-rbac", {
      jwtSecret: process.env.JWT_SECRET,
      sessionDuration: "7d",
      roles: ["admin", "editor", "viewer"],
    }],

    // Extension with full options
    {
      name: "@adminx/analytics-mixpanel",
      enabled: process.env.NODE_ENV === "production",
      config: {
        projectToken: process.env.MIXPANEL_TOKEN,
      },
    },
  ],

  // ===================
  // RESOURCES
  // ===================
  resources: [
    {
      name: "users",
      label: "Users",
      labelPlural: "Users",
      icon: "users",

      // Database table/collection
      table: "users",

      // Field definitions
      fields: [
        {
          name: "id",
          type: "uuid",
          primary: true,
          generated: true,
        },
        {
          name: "email",
          type: "string",
          required: true,
          unique: true,
          validation: {
            type: "email",
          },
        },
        {
          name: "name",
          type: "string",
          required: true,
          validation: {
            minLength: 2,
            maxLength: 100,
          },
        },
        {
          name: "role",
          type: "enum",
          options: ["admin", "user", "guest"],
          default: "user",
        },
        {
          name: "avatar",
          type: "image",
          storage: "s3",
        },
        {
          name: "metadata",
          type: "json",
        },
        {
          name: "createdAt",
          type: "datetime",
          auto: "create",
        },
        {
          name: "updatedAt",
          type: "datetime",
          auto: "update",
        },
      ],

      // List view configuration
      list: {
        columns: ["id", "name", "email", "role", "createdAt"],
        defaultSort: { field: "createdAt", order: "desc" },
        searchable: ["name", "email"],
        filterable: ["role", "createdAt"],
        pageSize: 25,
        pageSizeOptions: [10, 25, 50, 100],
      },

      // Create/Edit form configuration
      form: {
        fields: ["name", "email", "role", "avatar"],
        layout: "single", // "single" | "tabs" | "wizard"
        sections: [
          {
            title: "Basic Info",
            fields: ["name", "email"],
          },
          {
            title: "Permissions",
            fields: ["role"],
          },
        ],
      },

      // Show/Detail view configuration
      show: {
        fields: ["id", "name", "email", "role", "avatar", "createdAt", "updatedAt"],
        tabs: [
          {
            label: "Details",
            fields: ["name", "email", "role"],
          },
          {
            label: "Activity",
            component: "UserActivityLog",
          },
        ],
      },

      // Permissions
      permissions: {
        list: ["admin", "editor", "viewer"],
        show: ["admin", "editor", "viewer"],
        create: ["admin"],
        edit: ["admin", "editor"],
        delete: ["admin"],
      },

      // Hooks
      hooks: {
        beforeCreate: async (data, context) => {
          // Hash password, etc.
          return data;
        },
        afterCreate: async (record, context) => {
          // Send welcome email, etc.
        },
      },
    },
  ],

  // ===================
  // THEME
  // ===================
  theme: {
    // Color mode
    mode: "dark", // "light" | "dark" | "system"

    // Brand colors
    colors: {
      primary: "#2C6DFF",
      secondary: "#6EE7FF",
      accent: "#FF8EC7",
      success: "#10B981",
      warning: "#F59E0B",
      error: "#EF4444",
    },

    // Typography
    typography: {
      fontFamily: "Inter, system-ui, sans-serif",
      headingFontFamily: "Inter, system-ui, sans-serif",
    },

    // Border radius
    borderRadius: "lg", // "none" | "sm" | "md" | "lg" | "xl" | "full"

    // Spacing scale
    spacing: "default", // "compact" | "default" | "comfortable"

    // Custom CSS
    customCss: `
      .sidebar { backdrop-filter: blur(10px); }
    `,
  },

  // ===================
  // ADMIN SETTINGS
  // ===================
  admin: {
    // Site title
    title: "My Admin Panel",

    // Logo
    logo: {
      light: "/logo-light.svg",
      dark: "/logo-dark.svg",
    },

    // Favicon
    favicon: "/favicon.ico",

    // Login page
    login: {
      title: "Welcome Back",
      subtitle: "Sign in to your account",
      logo: true,
      backgroundImage: "/login-bg.jpg",
    },

    // Dashboard
    dashboard: {
      title: "Dashboard",
      widgets: [
        {
          id: "stats-users",
          type: "stat",
          title: "Total Users",
          resource: "users",
          aggregate: "count",
          size: { width: 1, height: 1 },
        },
        {
          id: "chart-signups",
          type: "chart",
          title: "User Signups",
          resource: "users",
          field: "createdAt",
          chartType: "line",
          size: { width: 2, height: 1 },
        },
      ],
    },

    // Sidebar
    sidebar: {
      items: [
        {
          label: "Dashboard",
          icon: "home",
          path: "/",
        },
        {
          label: "Users",
          icon: "users",
          path: "/users",
        },
        {
          label: "Settings",
          icon: "settings",
          children: [
            { label: "General", path: "/settings/general" },
            { label: "Security", path: "/settings/security" },
          ],
        },
      ],
    },

    // User menu
    userMenu: {
      items: [
        { label: "Profile", path: "/profile" },
        { label: "Settings", path: "/settings" },
        { divider: true },
        { label: "Logout", action: "logout" },
      ],
    },
  },

  // ===================
  // API SETTINGS
  // ===================
  api: {
    // Base URL
    baseUrl: "/api",

    // Prefix for all routes
    prefix: "/v1",

    // CORS
    cors: {
      enabled: true,
      origins: ["http://localhost:3000"],
      methods: ["GET", "POST", "PUT", "DELETE"],
      credentials: true,
    },

    // Rate limiting
    rateLimit: {
      enabled: true,
      windowMs: 60000, // 1 minute
      max: 100, // 100 requests per window
    },

    // Request/Response
    request: {
      maxBodySize: "10mb",
      timeout: 30000, // 30 seconds
    },

    // Documentation
    docs: {
      enabled: true,
      path: "/docs",
      title: "AdminX API",
    },
  },

  // ===================
  // STORAGE
  // ===================
  storage: {
    // Default provider
    default: "local",

    providers: {
      local: {
        driver: "local",
        root: "./uploads",
        publicPath: "/uploads",
      },
      s3: {
        driver: "s3",
        bucket: process.env.S3_BUCKET,
        region: process.env.S3_REGION,
        accessKeyId: process.env.S3_ACCESS_KEY,
        secretAccessKey: process.env.S3_SECRET_KEY,
      },
    },

    // Image processing
    images: {
      thumbnails: {
        small: { width: 100, height: 100 },
        medium: { width: 300, height: 300 },
        large: { width: 800, height: 800 },
      },
      quality: 80,
      format: "webp",
    },
  },

  // ===================
  // CACHE
  // ===================
  cache: {
    // Cache provider
    provider: "redis", // "memory" | "redis"

    // Redis configuration
    redis: {
      url: process.env.REDIS_URL,
      prefix: "adminx:",
    },

    // TTL defaults
    ttl: {
      default: 3600, // 1 hour
      session: 86400, // 24 hours
      query: 300, // 5 minutes
    },
  },

  // ===================
  // LOGGING
  // ===================
  logging: {
    // Log level
    level: "info", // "debug" | "info" | "warn" | "error"

    // Outputs
    outputs: [
      { type: "console" },
      { type: "file", path: "./logs/adminx.log" },
    ],

    // Format
    format: "json", // "json" | "pretty"

    // Audit logging
    audit: {
      enabled: true,
      events: ["create", "update", "delete", "login", "logout"],
    },
  },

  // ===================
  // SECURITY
  // ===================
  security: {
    // Authentication
    auth: {
      provider: "jwt",
      jwt: {
        secret: process.env.JWT_SECRET,
        expiresIn: "7d",
        refreshToken: true,
        refreshExpiresIn: "30d",
      },
    },

    // Password policy
    password: {
      minLength: 8,
      requireUppercase: true,
      requireLowercase: true,
      requireNumbers: true,
      requireSpecial: false,
    },

    // Session
    session: {
      cookie: {
        secure: process.env.NODE_ENV === "production",
        httpOnly: true,
        sameSite: "strict",
      },
    },

    // CSRF protection
    csrf: {
      enabled: true,
    },

    // Content Security Policy
    csp: {
      enabled: true,
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", "data:", "https:"],
      },
    },
  },

  // ===================
  // LOCALIZATION
  // ===================
  localization: {
    // Default locale
    defaultLocale: "en",

    // Available locales
    locales: ["en", "es", "fr", "de"],

    // Date/time format
    dateFormat: "YYYY-MM-DD",
    timeFormat: "HH:mm:ss",
    timezone: "UTC",

    // Number format
    numberFormat: {
      locale: "en-US",
      currency: "USD",
    },
  },

  // ===================
  // NOTIFICATIONS
  // ===================
  notifications: {
    // Email provider
    email: {
      provider: "smtp",
      smtp: {
        host: process.env.SMTP_HOST,
        port: 587,
        secure: false,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      },
      from: "noreply@example.com",
    },

    // Slack integration
    slack: {
      enabled: true,
      webhookUrl: process.env.SLACK_WEBHOOK_URL,
    },
  },

  // ===================
  // DEVELOPMENT
  // ===================
  dev: {
    // Hot reload
    hmr: true,

    // Source maps
    sourceMaps: true,

    // Mock data
    mock: {
      enabled: false,
      delay: 500,
    },

    // Debug tools
    debug: {
      sql: true,
      api: true,
    },
  },
});
```

## Environment Variables

Create `.env` file:

```env
# Application
NODE_ENV=development
PORT=3001

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/adminx

# Authentication
JWT_SECRET=your-super-secret-key-change-in-production
JWT_EXPIRES_IN=7d

# Redis
REDIS_URL=redis://localhost:6379

# Storage (S3)
S3_BUCKET=my-bucket
S3_REGION=us-east-1
S3_ACCESS_KEY=your-access-key
S3_SECRET_KEY=your-secret-key

# Email
SMTP_HOST=smtp.example.com
SMTP_USER=user@example.com
SMTP_PASS=password

# Analytics
MIXPANEL_TOKEN=your-mixpanel-token

# Payments
STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_PUBLISHABLE_KEY=pk_test_xxx
```

## Configuration Validation

AdminX validates your configuration at startup:

```bash
# Validate configuration
pnpm adminx validate

# Output configuration (with secrets redacted)
pnpm adminx config --print
```

## Configuration in Code

Access configuration programmatically:

```typescript
import { getConfig } from "adminx";

// Get full config
const config = getConfig();

// Get specific value
const dbUrl = config.database.url;

// Type-safe access
const primaryColor = config.theme.colors.primary;
```

## Extending Configuration

Create custom configuration schemas:

```typescript
import { defineConfig, z } from "adminx";

// Define custom schema
const myConfigSchema = z.object({
  myFeature: z.object({
    enabled: z.boolean(),
    apiKey: z.string(),
  }),
});

export default defineConfig({
  // Standard config
  database: { /* ... */ },

  // Custom config (type-safe)
  custom: {
    myFeature: {
      enabled: true,
      apiKey: process.env.MY_API_KEY,
    },
  },
}, myConfigSchema);
```

## Configuration Best Practices

1. **Use environment variables** for sensitive data
2. **Validate early** - catch errors at startup
3. **Document custom config** - help future developers
4. **Use TypeScript** - get autocomplete and type checking
5. **Split by environment** - use different configs for dev/prod
6. **Version control** - commit config templates, not secrets
