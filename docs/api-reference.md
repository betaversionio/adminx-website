# AdminX API Reference

This document provides a comprehensive reference for the AdminX API.

## API Overview

AdminX automatically generates RESTful APIs based on your resource definitions. The API follows REST conventions and returns JSON responses.

### Base URL

```
http://localhost:3001/api/v1
```

### Authentication

Most endpoints require authentication via JWT token:

```bash
Authorization: Bearer <token>
```

## Core Endpoints

### Authentication

#### Login

```http
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "admin@example.com",
      "name": "Admin User",
      "role": "admin"
    },
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
    "expiresIn": 604800
  }
}
```

#### Refresh Token

```http
POST /api/v1/auth/refresh
Content-Type: application/json

{
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

#### Logout

```http
POST /api/v1/auth/logout
Authorization: Bearer <token>
```

#### Get Current User

```http
GET /api/v1/auth/me
Authorization: Bearer <token>
```

### Resource CRUD

For each resource defined in your configuration, AdminX generates these endpoints:

#### List Resources

```http
GET /api/v1/:resource
Authorization: Bearer <token>
```

**Query Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `page` | number | Page number (default: 1) |
| `limit` | number | Items per page (default: 25) |
| `sort` | string | Sort field (prefix with `-` for desc) |
| `search` | string | Search query |
| `filter[field]` | string | Filter by field value |
| `fields` | string | Comma-separated fields to return |

**Example:**

```http
GET /api/v1/users?page=1&limit=10&sort=-createdAt&filter[role]=admin
```

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": "uuid-1",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "admin",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "meta": {
    "total": 100,
    "page": 1,
    "limit": 10,
    "totalPages": 10
  }
}
```

#### Get Single Resource

```http
GET /api/v1/:resource/:id
Authorization: Bearer <token>
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": "uuid-1",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "admin",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-02T00:00:00.000Z"
  }
}
```

#### Create Resource

```http
POST /api/v1/:resource
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "role": "user"
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": "uuid-new",
    "name": "Jane Doe",
    "email": "jane@example.com",
    "role": "user",
    "createdAt": "2024-01-15T00:00:00.000Z"
  }
}
```

#### Update Resource

```http
PUT /api/v1/:resource/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Jane Smith"
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": "uuid-1",
    "name": "Jane Smith",
    "email": "jane@example.com",
    "role": "user",
    "updatedAt": "2024-01-16T00:00:00.000Z"
  }
}
```

#### Delete Resource

```http
DELETE /api/v1/:resource/:id
Authorization: Bearer <token>
```

**Response:**

```json
{
  "success": true,
  "message": "Resource deleted successfully"
}
```

#### Bulk Delete

```http
DELETE /api/v1/:resource
Authorization: Bearer <token>
Content-Type: application/json

{
  "ids": ["uuid-1", "uuid-2", "uuid-3"]
}
```

### File Upload

#### Upload File

```http
POST /api/v1/upload
Authorization: Bearer <token>
Content-Type: multipart/form-data

file: <binary>
folder: "avatars"
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": "file-uuid",
    "filename": "avatar.jpg",
    "path": "/uploads/avatars/avatar.jpg",
    "url": "https://cdn.example.com/avatars/avatar.jpg",
    "size": 102400,
    "mimeType": "image/jpeg"
  }
}
```

### Export/Import

#### Export to CSV

```http
GET /api/v1/:resource/export?format=csv
Authorization: Bearer <token>
```

#### Export to Excel

```http
GET /api/v1/:resource/export?format=xlsx
Authorization: Bearer <token>
```

#### Import from CSV

```http
POST /api/v1/:resource/import
Authorization: Bearer <token>
Content-Type: multipart/form-data

file: <csv-file>
```

## Client SDK

### Installation

```bash
pnpm add @adminx/client
```

### Usage

```typescript
import { AdminXClient } from "@adminx/client";

const client = new AdminXClient({
  baseUrl: "http://localhost:3001/api/v1",
  token: "your-jwt-token",
});

// List resources
const users = await client.list("users", {
  page: 1,
  limit: 10,
  sort: "-createdAt",
  filter: { role: "admin" },
});

// Get single resource
const user = await client.get("users", "uuid-1");

// Create resource
const newUser = await client.create("users", {
  name: "John Doe",
  email: "john@example.com",
});

// Update resource
const updatedUser = await client.update("users", "uuid-1", {
  name: "John Smith",
});

// Delete resource
await client.delete("users", "uuid-1");
```

### React Hooks

```typescript
import { useList, useGet, useCreate, useUpdate, useDelete } from "@adminx/react";

function UsersList() {
  const { data, loading, error, refetch } = useList("users", {
    page: 1,
    limit: 10,
  });

  const { mutate: createUser } = useCreate("users");
  const { mutate: updateUser } = useUpdate("users");
  const { mutate: deleteUser } = useDelete("users");

  // ...
}
```

## Server SDK

### Controllers

```typescript
import { Controller, Get, Post, Put, Delete } from "@nestjs/common";
import { AdminXService } from "@adminx/server";

@Controller("custom")
export class CustomController {
  constructor(private adminx: AdminXService) {}

  @Get("stats")
  async getStats() {
    const users = await this.adminx.count("users");
    const orders = await this.adminx.count("orders");
    return { users, orders };
  }
}
```

### Services

```typescript
import { Injectable } from "@nestjs/common";
import { AdminXService, HookContext } from "@adminx/server";

@Injectable()
export class UserService {
  constructor(private adminx: AdminXService) {}

  async createUserWithDefaults(data: CreateUserDto) {
    return this.adminx.create("users", {
      ...data,
      role: "user",
      settings: { theme: "dark" },
    });
  }

  // Register hooks
  @Hook("users", "beforeCreate")
  async hashPassword(data: any, context: HookContext) {
    if (data.password) {
      data.password = await bcrypt.hash(data.password, 10);
    }
    return data;
  }
}
```

## Error Handling

### Error Response Format

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": [
      {
        "field": "email",
        "message": "Invalid email format"
      }
    ]
  }
}
```

### Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| `UNAUTHORIZED` | 401 | Missing or invalid token |
| `FORBIDDEN` | 403 | Insufficient permissions |
| `NOT_FOUND` | 404 | Resource not found |
| `VALIDATION_ERROR` | 400 | Invalid input data |
| `CONFLICT` | 409 | Resource already exists |
| `INTERNAL_ERROR` | 500 | Server error |

## Rate Limiting

The API implements rate limiting:

- **Default**: 100 requests per minute
- **Auth endpoints**: 10 requests per minute

Rate limit headers:

```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1609459200
```

## Webhooks

Configure webhooks to receive notifications:

```typescript
// adminx.config.ts
export default defineConfig({
  webhooks: [
    {
      url: "https://your-server.com/webhook",
      events: ["user.created", "user.updated", "user.deleted"],
      secret: process.env.WEBHOOK_SECRET,
    },
  ],
});
```

### Webhook Payload

```json
{
  "event": "user.created",
  "timestamp": "2024-01-15T00:00:00.000Z",
  "data": {
    "id": "uuid-new",
    "name": "John Doe",
    "email": "john@example.com"
  },
  "signature": "sha256=..."
}
```

### Verifying Webhooks

```typescript
import { verifyWebhookSignature } from "@adminx/webhooks";

const isValid = verifyWebhookSignature(
  payload,
  signature,
  process.env.WEBHOOK_SECRET
);
```

## GraphQL (Optional)

Enable GraphQL API:

```typescript
// adminx.config.ts
export default defineConfig({
  api: {
    graphql: {
      enabled: true,
      path: "/graphql",
      playground: true,
    },
  },
});
```

### GraphQL Schema

```graphql
type Query {
  users(page: Int, limit: Int, sort: String, filter: UserFilter): UserList!
  user(id: ID!): User
}

type Mutation {
  createUser(input: CreateUserInput!): User!
  updateUser(id: ID!, input: UpdateUserInput!): User!
  deleteUser(id: ID!): Boolean!
}

type User {
  id: ID!
  name: String!
  email: String!
  role: Role!
  createdAt: DateTime!
  updatedAt: DateTime!
}

type UserList {
  data: [User!]!
  meta: ListMeta!
}
```

## OpenAPI/Swagger

Access API documentation:

```
http://localhost:3001/api/docs
```

Export OpenAPI spec:

```bash
pnpm adminx export-openapi > openapi.json
```

## Best Practices

1. **Use pagination** - Always paginate large lists
2. **Select fields** - Only request needed fields
3. **Cache responses** - Use ETags and cache headers
4. **Handle errors** - Implement proper error handling
5. **Use webhooks** - For real-time updates instead of polling
6. **Rate limit awareness** - Respect rate limits
7. **Validate input** - Validate on client before sending
