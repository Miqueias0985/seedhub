# Seedhub

Seedhub is a calm, AI-ready operating system for marketing agencies. This repository contains the product foundation—not business workflows—so the application can grow without losing clarity.

## Stack

- Next.js App Router, React, TypeScript, and Tailwind CSS
- shadcn/ui-compatible component conventions
- Supabase Auth with SSR-aware route protection
- Prisma + PostgreSQL data model prepared for agency tenancy
- React Query, Zod, and React Hook Form available for future features

## Get started

1. Copy `.env.example` to `.env.local` and provide Supabase and PostgreSQL credentials.
2. Install dependencies with `npm install`.
3. Generate the Prisma client with `npx prisma generate`.
4. Start the app with `npm run dev`.

## Project map

- `app/` — routes and layouts
- `components/` — reusable UI and shell components
- `features/` — future product modules, isolated by domain
- `services/`, `lib/`, `supabase/` — infrastructure adapters
- `prisma/` — relational schema

Read [PRODUCT.md](./PRODUCT.md) before adding functionality and [ARCHITECTURE.md](./ARCHITECTURE.md) before changing boundaries.
