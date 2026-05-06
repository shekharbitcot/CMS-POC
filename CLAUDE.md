# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Proof of Concept using **Payload CMS 3.x** embedded inside a **Next.js 15** project, demonstrating a modern alternative to a client's WordPress platform. It is a demo, not a production build.

**Goal:** Show a working admin panel and public-facing events page to the client.

## Tech Stack

- **Framework:** Next.js 15 + Payload CMS 3.x (installed directly into `/app` folder)
- **Database:** PostgreSQL via [Supabase](https://supabase.com) (free tier)
- **Deployment:** Vercel
- **Styling:** Tailwind CSS
- **Language:** TypeScript throughout

## Intended Project Structure

```
project/
├── app/                  ← Next.js frontend pages
├── collections/
│   ├── Events.ts
│   ├── Users.ts
│   └── Subscriptions.ts
├── payload.config.ts
└── .env                  ← DB connection string (DATABASE_URI)
```

## Collections

### Events
Fields: `title`, `description` (rich text), `startDate`, `endDate`, `location`, `status` (draft/published), `coverImage`

### Users (Payload built-in)
Fields: `email`, `password`, `role` (admin | member)

### Subscriptions
Fields: `user` (relation → Users), `event` (relation → Events), `subscribedAt`

## Access Control Rules
- Public can **read** published events
- Only admins can **write** (create/edit/delete) events
- Subscriptions are created by authenticated users

## Frontend Pages

| Route | Purpose |
|-------|---------|
| `/events` | List all published events |
| `/events/[slug]` | Single event detail page |
| `/login` | Auth page (Payload handles this) |

## APIs

Payload exposes REST, GraphQL, and Local APIs automatically from collection config. REST endpoints follow the pattern `/api/<collection-slug>`. Verify with Postman:
- `GET /api/events` — list published events
- `POST /api/events` — create event (admin only)

## Setup Commands (once scaffolded)

```bash
# Scaffold (one-time)
npx create-payload-app@latest

# Development
npm run dev

# Build
npm run build

# Start production
npm run start
```

## Database Table Naming

This POC shares a single Supabase project with other projects (cost reasons). All tables use the `cms_` prefix inside the `public` schema to avoid collisions:

| Collection slug | Table name |
|----------------|------------|
| `events` | `cms_events` |
| `users` | `cms_users` |
| `subscriptions` | `cms_subscriptions` |

Set this via `dbName` on each collection in `payload.config.ts` and on the `postgresAdapter`. Do not let Payload use default table names.

## Environment Variables

```
DATABASE_URI=postgresql://...   # Supabase connection string (Project Settings → Database → URI)
PAYLOAD_SECRET=...              # Random secret for Payload auth
```

## POC Validation Checklist

- Content manager creates an event in admin → appears on frontend
- User subscribes to event → record appears in admin
- REST API returns events JSON (test via Postman)
- Login + role-based access works
