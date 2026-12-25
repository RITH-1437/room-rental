# Room Rental Management System

pnpm monorepo: a NestJS modular monolith, a Next.js web app and a shared types package.

| Path              | What it is                                                        |
| ----------------- | ----------------------------------------------------------------- |
| `apps/api`        | NestJS API, one module per domain                                 |
| `apps/web`        | Next.js App Router, TypeScript, Tailwind CSS                      |
| `packages/shared` | Types and enums used by both apps                                 |
| `database`        | `schema.sql` (V1 baseline), `seed.sql` (sample data), `setup.mjs` |

## Requirements

- Node.js 22.13+ or 24.11+
- pnpm 12
- MySQL 8.0.16+, running locally

## Setup

1. Install dependencies:

   ```sh
   pnpm install
   ```

2. Create your `.env`, then set a database password in `DATABASE_URL` and both JWT secrets. The
   API will not start with the example secrets.

   ```sh
   cp .env.example .env
   node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
   ```

3. Create the database and the app's MySQL user. The script reads the name and password from
   `.env`, and running it again resets the password to match. Run whichever one of these fits your
   MySQL admin login:

   ```sh
   node database/setup.mjs | sudo mysql
   node database/setup.mjs | mysql -u root -p
   ```

4. Create the tables, and optionally load sample data. The sample owner is in `database/seed.sql`.

   ```sh
   pnpm db:migrate
   pnpm db:seed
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

## Database changes

| Command                                           | What it does                      |
| ------------------------------------------------- | --------------------------------- |
| `pnpm db:migrate`                                 | Run pending migrations            |
| `pnpm db:status`                                  | List migrations; `[X]` means run  |
| `pnpm db:revert`                                  | Undo the most recent migration    |
| `pnpm db:create src/database/migrations/AddThing` | Create an empty migration         |
| `pnpm db:seed`                                    | Load sample data if there is none |

Migrations live in `apps/api/src/database/migrations`. To change the schema, create one, write the
SQL for `up` and `down`, then run `pnpm db:migrate`. Never edit a migration, or `schema.sql`, after
it has been applied. MySQL can't roll back table changes, so keep each migration small.

If the tables were loaded by hand from `schema.sql`, the first `pnpm db:migrate` detects them and
leaves the data alone.

## Status

Login, the lists and the dashboard read from the database. Properties, rooms and tenants
can be added and edited in the app; the rest is read-only. Every API route except `POST /api/auth/login` requires a bearer token.

When a migration changes an ENUM, change it in `packages/shared/src/index.ts` too.
