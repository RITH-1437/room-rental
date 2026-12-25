# Room Rental Management System

pnpm monorepo: a NestJS modular monolith, a Next.js web app and a shared types package.

| Path              | What it is                                                  |
| ----------------- | ----------------------------------------------------------- |
| `apps/api`        | NestJS API, one module per domain                           |
| `apps/web`        | Next.js App Router, TypeScript, Tailwind CSS                |
| `packages/shared` | Types and enums used by both apps                           |
| `database`        | `schema.sql` (source of truth) and `seed.sql` (sample data) |

## Requirements

- Node.js 22.13+ or 24.11+
- pnpm 12
- MySQL 8.0.16+, running locally

## Setup

1. Install dependencies:

   ```sh
   pnpm install
   ```

2. Create the database and tables. This needs a MySQL admin account. On Ubuntu, `root` usually
   needs `sudo mysql` in place of `mysql -u root -p`.

   ```sh
   mysql -u root -p < database/schema.sql
   ```

   `schema.sql` never drops anything, so it stops with an error if the tables already exist.

3. Create the app's MySQL user. Open a client with `mysql -u root -p`, then run:

   ```sql
   CREATE USER 'room_rental'@'localhost' IDENTIFIED BY 'change_me';
   GRANT SELECT, INSERT, UPDATE, DELETE ON room_rental.* TO 'room_rental'@'localhost';
   ```

4. Optional: load sample data. The sample owner is `owner@example.com` / `password123`.

   ```sh
   mysql -u root -p < database/seed.sql
   ```

5. Create your `.env`, then set `DATABASE_URL` and both JWT secrets. The API will not start with
   the example secrets.

   ```sh
   cp .env.example .env
   node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
   ```

## Run

Use two terminals:

```sh
pnpm dev:api   # http://localhost:4000/api
pnpm dev:web   # http://localhost:3000
```

| Command       | What it does         |
| ------------- | -------------------- |
| `pnpm build`  | Build all packages   |
| `pnpm lint`   | Lint the repo        |
| `pnpm format` | Format with Prettier |

Both dev commands build `packages/shared` once at startup. After changing it, run
`pnpm --filter @room-rental/shared build`.

## Status

This is the V1 skeleton. Every API service throws `501 Not Implemented`, and the web pages show
empty states. Every API route except `POST /api/auth/login` requires a bearer token.

When you change an ENUM in `database/schema.sql`, change it in `packages/shared/src/index.ts` too.
