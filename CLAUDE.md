# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Tools
Always use Context7 when I need library/API documentation, code generation, setup or configuration steps without me having to explicitly ask.

## Package Manager

Use **Bun** exclusively. Do not use npm, yarn, or pnpm.

```bash
bun install          # install dependencies
bun run dev          # start Next.js dev server
bun run build        # production build
bun run db:init      # initialize SQLite schema (run once)
```

## Stack

- **Next.js 15** (App Router) — pages, server components, route handlers under `app/`
- **Bun** — runtime and package manager; `bun:sqlite` for database (built-in, no install)
- **better-auth** — email/password authentication
- **TipTap** — rich text editor (client components only)
- **TailwindCSS** — styling
- **Zod** — schema validation

## Architecture

### Database (`lib/db.ts`)
Single SQLite file at `data/app.db` via Bun's built-in `bun:sqlite`. Use `dbQuery`, `dbGet`, `dbRun` helpers — never import `bun:sqlite` directly in other files. Initialize with `bun run db:init` (`scripts/init-db.ts`).

### Authentication (`lib/auth.ts`, `lib/auth-client.ts`)
- **Server:** `auth` from `lib/auth.ts` — used in route handlers and middleware
- **Client:** `authClient`, `signIn`, `signUp`, `signOut`, `useSession` from `lib/auth-client.ts` (client components only)
- Auth API handled by `app/api/auth/[...all]/route.ts`
- `middleware.ts` enforces authentication on `/dashboard` and `/notes` routes

### Note Repository (`lib/notes.ts` — to be created)
All note DB operations scoped to `user_id`. See SPEC.md §6.2 for the full function signatures.

### API Routes (`app/api/notes/`)
REST-like route handlers. All require authenticated session (401 otherwise). Public note read at `app/api/public-notes/[slug]/` (or resolved directly in `/p/[slug]` via server component).

## Environment

Copy `.env.local.example` to `.env.local` and fill in:
- `BETTER_AUTH_SECRET` — random 32+ char secret
- `NEXT_PUBLIC_APP_URL` — app base URL (default: `http://localhost:3000`)
