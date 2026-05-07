POC Scope (Minimal but Real)
3 Core Pieces

Payload Backend + Admin — define collections, manage content
Next.js User Web — display events publicly
REST API — verify native app compatibility (just test via Postman, no actual app)


Collections to Build (Keep it Simple)
1. Events

Title, Description (rich text), Start Date, End Date, Location, Status (draft/published), Cover Image

2. Users (Payload built-in, just configure)

Email, Password, Role (admin / member)

3. Subscriptions (lightweight)

User (relation → Users), Event (relation → Events), Subscribed At


Frontend Pages (User Web)

/events — list all published events
/events/[slug] — single event detail page
/login — basic auth (Payload handles this)


Admin Panel Features to Validate

Create / edit / delete Events
Publish / draft toggle
Manage subscriptions (view who subscribed to what)
User management


Tech Stack for POC
project/
├── app/                  ← Next.js frontend pages
├── collections/
│   ├── Events.ts
│   ├── Users.ts
│   └── Subscriptions.ts
├── payload.config.ts
└── .env                  ← DB connection string

Framework: Next.js 15 + Payload CMS 3.x
Database: PostgreSQL (via Supabase — free tier)
Deployment: Vercel (one click)
Styling: Tailwind CSS


POC Phases
Phase 1 — Setup (Day 1)

Scaffold project with create-payload-app
Connect to Neon PostgreSQL
Verify admin panel loads

Phase 2 — Collections (Day 1–2)

Define Events, Users, Subscriptions collections
Configure access control (public can read events, only admin can write)
Test REST API via Postman (GET /api/events, POST /api/events)

Phase 3 — Frontend (Day 2–3)

Build /events list page
Build /events/[slug] detail page
Basic subscribe button (creates a Subscription record)

Phase 4 — Validate (Day 3)

Content manager creates an event in admin → appears on frontend ✅
User subscribes to event → record appears in admin ✅
REST API returns events JSON → Native app ready ✅


What This POC Proves
QuestionAnswered ByCan Payload replace wp-admin?Admin panel managing EventsCan it serve the Native App?REST API tested via PostmanCan frontend live in same project?Next.js pages in same repoIs auth workable?Login + role-based accessIs migration realistic?Data shape maps cleanly to WP