# Getting Started with AdminX

This guide will help you set up AdminX and create your first admin panel in minutes.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18.x or higher
- **pnpm** 8.x or higher (recommended) or npm/yarn
- **PostgreSQL** or **MySQL** database
- **Git**

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/BetaVersion-IO/AdminX.git
cd AdminX
```

### 2. Install Dependencies

```bash
pnpm install
```

This will install dependencies for both the core admin panel and the marketing website.

### 3. Environment Setup

Copy the example environment file and configure it:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/adminx"

# Authentication
JWT_SECRET="your-super-secret-jwt-key"
JWT_EXPIRES_IN="7d"

# Redis (optional, for caching)
REDIS_URL="redis://localhost:6379"

# Application
NODE_ENV="development"
PORT=3001
```

### 4. Database Setup

Run the database migrations:

```bash
pnpm db:migrate
```

Seed the database with initial data (optional):

```bash
pnpm db:seed
```

### 5. Start Development Server

```bash
pnpm dev
```

This starts:
- **Admin Panel Frontend**: http://localhost:3000
- **API Server**: http://localhost:3001

## Quick Configuration

Create your admin panel configuration in `adminx.config.ts`:

```typescript
import { defineConfig } from "adminx";

export default defineConfig({
  // Database connection
  database: {
    provider: "postgresql",
    url: process.env.DATABASE_URL,
  },

  // Extensions to load
  extensions: [
    "@adminx/auth-basic",      // Basic authentication
    "@adminx/crud-generator",  // Auto CRUD operations
  ],

  // Theme configuration
  theme: {
    mode: "dark",
    primaryColor: "#2C6DFF",
    accentColor: "#6EE7FF",
  },

  // Admin panel settings
  admin: {
    title: "My Admin Panel",
    logo: "/logo.svg",
  },
});
```

## Your First Resource

Define a resource to manage in your admin panel:

```typescript
// resources/users.ts
import { defineResource } from "adminx";

export const usersResource = defineResource({
  name: "users",
  label: "Users",
  icon: "users",

  // Fields to display
  fields: [
    { name: "id", type: "number", primary: true },
    { name: "name", type: "string", required: true },
    { name: "email", type: "string", required: true, unique: true },
    { name: "role", type: "enum", options: ["admin", "user", "guest"] },
    { name: "createdAt", type: "datetime", auto: true },
  ],

  // List view configuration
  list: {
    columns: ["id", "name", "email", "role", "createdAt"],
    searchable: ["name", "email"],
    sortable: ["id", "name", "createdAt"],
    filters: ["role"],
  },

  // Form configuration
  form: {
    fields: ["name", "email", "role"],
    validation: {
      email: { type: "email" },
      name: { minLength: 2, maxLength: 100 },
    },
  },
});
```

Register the resource in your config:

```typescript
import { defineConfig } from "adminx";
import { usersResource } from "./resources/users";

export default defineConfig({
  // ... other config
  resources: [usersResource],
});
```

## Installing Extensions

AdminX uses a VS Code-like extension system. Install extensions with:

```bash
# Install an authentication extension
pnpm adminx add @adminx/auth-rbac

# Install analytics
pnpm adminx add @adminx/analytics-mixpanel

# Install payment processing
pnpm adminx add @adminx/payments-stripe
```

Then enable in your config:

```typescript
export default defineConfig({
  extensions: [
    "@adminx/auth-rbac",
    "@adminx/analytics-mixpanel",
    "@adminx/payments-stripe",
  ],
});
```

## Project Structure

After setup, your project structure will look like:

```
my-admin/
├── adminx.config.ts       # Main configuration
├── resources/             # Resource definitions
│   ├── users.ts
│   ├── products.ts
│   └── orders.ts
├── extensions/            # Custom extensions
│   └── my-extension/
├── public/                # Static assets
├── .env                   # Environment variables
└── package.json
```

## Development Workflow

### Running in Development

```bash
# Start all services
pnpm dev

# Start only frontend
pnpm dev:web

# Start only API
pnpm dev:api
```

### Building for Production

```bash
# Build all packages
pnpm build

# Build specific package
pnpm build --filter=web
```

### Running Tests

```bash
# Run all tests
pnpm test

# Run with coverage
pnpm test:coverage

# Run E2E tests
pnpm test:e2e
```

## Next Steps

Now that you have AdminX running, explore:

1. **[Architecture](./architecture.md)** - Understand how AdminX is built
2. **[Extensions](./extensions.md)** - Learn about the extension system
3. **[Configuration](./configuration.md)** - Deep dive into configuration options
4. **[API Reference](./api-reference.md)** - Explore the API

## Troubleshooting

### Database Connection Issues

```bash
# Test database connection
pnpm db:test

# Reset database
pnpm db:reset
```

### Port Already in Use

```bash
# Kill process on port 3000
npx kill-port 3000

# Or specify a different port
PORT=3002 pnpm dev
```

### Extension Not Loading

1. Ensure the extension is installed: `pnpm list | grep @adminx`
2. Check it's added to your config file
3. Restart the development server

## Getting Help

- **Documentation**: Check the [docs folder](./docs/)
- **Issues**: Open an issue on [GitHub](https://github.com/BetaVersion-IO/AdminX/issues)
- **Discussions**: Join our [Discord community](https://discord.gg/adminx)
