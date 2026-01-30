# Food Ordering Frontend

This Next.js app provides a lightweight dashboard to exercise the RBAC features of the NestJS GraphQL backend.

## Prerequisites

- Node.js 18+
- Backend running on http://localhost:4000/graphql

## Setup

```bash
npm install
```

### Environment

Optionally set the backend URL (defaults to http://localhost:4000/graphql):

```
NEXT_PUBLIC_GRAPHQL_URL=http://localhost:4000/graphql
```

## Run

```bash
npm run dev
```

Open http://localhost:3000 to access the dashboard.

## Test Logins

- admin@slooze.com / admin123
- captain.marvel@slooze.com / manager123
- captain.america@slooze.com / manager123
- thanos@slooze.com / member123
- thor@slooze.com / member123
- travis@slooze.com / member123
