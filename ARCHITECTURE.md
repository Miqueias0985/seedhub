# Architecture

## Boundaries

Seedhub uses a feature-oriented structure on top of the Next.js App Router. Route files compose pages; `features/` owns domain-facing UI and future use cases; `components/` contains reusable presentation; `services/` and `supabase/` isolate external integrations; `lib/` hosts shared infrastructure.

Keep business rules out of route components. Future server actions or route handlers should validate inputs with Zod, establish agency context from Supabase Auth, invoke a feature use case, and return typed results. React Query is reserved for client-side server state; React Hook Form is reserved for form state.

## Tenancy and identity

Supabase Auth is the identity provider. The Prisma `User.id` is the corresponding Supabase user ID. Every owned business record includes `agencyId`, with indexed foreign keys. Every data access path must derive an `AgencyContext` from the authenticated user and filter by its `agencyId`; never accept a tenant identifier as trusted client input.

## Data model

An `Agency` owns users, clients, projects, tasks, documents, checklists, and activities. A client owns projects; a project owns tasks and may contain documents/checklists. Optional activity references make an audit timeline extensible without encoding product behavior now.

## Authentication flow

`middleware.ts` refreshes Supabase sessions and protects all application routes. Unauthenticated visitors are redirected to `/login`; authenticated visitors are redirected away from that page. The Supabase browser and server client factories are kept separate to preserve Next.js cookie semantics.

## Extending safely

1. Start with the smallest user decision the feature must support.
2. Create or extend one feature folder with its UI, schemas, hooks, and use cases.
3. Keep the Prisma relation model agency-scoped.
4. Add a focused test before expanding a workflow.
5. Do not introduce global state or generic abstractions until repeated use proves they are needed.
