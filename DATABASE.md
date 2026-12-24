# Shared Database Conventions

All projects that need PostgreSQL share **one Supabase project**:
`https://your-project-ref.supabase.co` (region eu-west-1, free tier)

## The rule: one schema per app, never touch another app's schema

Each app owns exactly one Postgres schema, named after the app (lowercase). An app never reads or writes outside its own schema. Two apps never share a table name in the same schema, because they never share a schema.

| Role folder | App | Schema |
|---|---|---|
| 01 | queuekit, filedrop, pressapi | `queuekit`, `filedrop`, `pressapi` |
| 02 | taskboard, formforge | `taskboard`, `formforge` |
| 04 | pricewatch, csvclean, examprep | `pricewatch`, `csvclean`, `examprep` |
| 05 | restaurantly, evently | `restaurantly`, `evently` |
| 06 | orderflow, confighub | `orderflow`, `confighub` |
| 07 | librarydb, querylab, migratekit | `librarydb`, `querylab` (+ `querylab_sandbox`), `migratekit_demo` |
| 08 | flakywatch | `flakywatch` |
| 09 | mailsort, feedbot, sheetsync | `mailsort`, `feedbot`, `sheetsync` |
| 10 | paydemo, apiportal | `paydemo`, `apiportal` |
| 11 | photovault, cronhub | `photovault`, `cronhub` |
| 12 | gymlog, scanmenu (API) | `gymlog`, `scanmenu` |

The browser-only apps (recipebox, speedtype, markdownlive, newslens) and the tooling projects (apitester, shopcheck, staticship) don't need a database. Blogsphere uses MongoDB because the plan says so. Hookcatcher uses Redis (Upstash). PhotoVault stores metadata in Postgres instead of DynamoDB (see FREE_STACK.md).

## How each app connects

- **Server apps** (Node / Python) connect with the Postgres connection string in `DATABASE_URL`, taken from Supabase → Project Settings → Database → Connection string. Use the **Session pooler** (port 5432) for long-lived servers, or the Transaction pooler (port 6543) for serverless.
- Every app ships its own `db/migrations/*.sql` (or equivalent) that starts with `create schema if not exists <app>;` and creates only tables inside it. All statements are idempotent (`if not exists`), so re-running them is safe.
- Every app sets `search_path` to its own schema on connect (`options=-c search_path=<app>` or `SET search_path TO <app>`), and qualifies table names in migrations.
- **Supabase JS client apps** (taskboard, evently, gymlog) use `SUPABASE_URL` + `SUPABASE_ANON_KEY` with `db: { schema: '<app>' }`. The schema must be added to Supabase → Settings → API → **Exposed schemas**, and every table has Row Level Security enabled with explicit policies.
- Keep schemas simple: a handful of tables, clear foreign keys, `id uuid default gen_random_uuid()` or `bigint generated always as identity`, and `created_at timestamptz default now()`.

## Secrets

Never commit real keys. Each project has a `.env.example`; copy it to `.env` and fill it in. The root `.env.example` lists the shared values once.
