# Project ECHO

## Overview

Project ECHO is a voice-first, gamified language learning platform for multilingual India. Users learn to SPEAK a new language through real AI-powered phone calls (via Vapi), not textbooks. The system uses a "Split-Brain AI" architecture — a Behavioral Layer (how the AI teaches) + Knowledge Layer (what it teaches), injected as JSON context at call start.

Supported language pairs: English-Hindi, English-Tamil, Hindi-English, English-Marathi.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite + TypeScript (PWA), Framer Motion, Tailwind CSS, shadcn/ui
- **Backend**: Express 5, Node.js
- **Database**: PostgreSQL + Drizzle ORM
- **Auth**: Custom JWT with bcryptjs (token stored in localStorage key `echo_token`)
- **Voice Calls**: Vapi (outbound calls to user's phone)
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Architecture

```
artifacts/echo/         # React + Vite frontend (PWA) - served at /
artifacts/api-server/   # Express backend - served at /api
lib/api-spec/           # OpenAPI spec (source of truth)
lib/api-client-react/   # Generated React Query hooks
lib/api-zod/            # Generated Zod validators
lib/db/                 # Drizzle ORM schema + DB client
```

## Pages

- `/` — Landing page (hero, features, how-it-works, language pairs, CTA)
- `/auth` — Login + Signup (JWT stored in localStorage)
- `/dashboard` — XP, streak, level, active courses, recent activity
- `/courses` — Browse & enroll in language courses
- `/courses/:courseId/roadmap` — Zig-zag mission roadmap (Duolingo-style)
- `/missions/:missionId` — Mission detail with vocab preview + Start Call
- `/calls/:callId/active` — Live call status (polls every 3s), animated waveform
- `/calls/:callId/review` — Post-call score, XP, transcript, feedback
- `/profile` — Edit name, phone, Vapi assistant ID, language settings, achievements
- `/leaderboard` — Global XP rankings

## Database Tables

`profiles`, `courses`, `missions`, `vocabulary`, `user_courses`, `user_progress`, `call_sessions`, `call_transcripts`, `achievements`, `user_achievements`

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally
- `pnpm --filter @workspace/echo run dev` — run frontend locally

## Environment Secrets Required

- `SESSION_SECRET` — JWT signing secret
- `DATABASE_URL` — PostgreSQL connection string
- `VAPI_API_KEY` — Vapi API key for outbound calls
- `VAPI_PHONE_NUMBER_ID` — Vapi phone number ID (source of calls)
- `SUPABASE_URL` — Supabase project URL (optional, using built-in DB)
- `SUPABASE_ANON_KEY` — Supabase anon key (optional)
- `SUPABASE_SERVICE_ROLE_KEY` — Supabase service role key (optional)

## Vapi Integration

Calls are initiated server-side via `POST /api/calls/start`. The backend:
1. Looks up the mission's behavioral + knowledge context
2. Builds structured JSON context (Split-Brain architecture)
3. Calls Vapi API to initiate an outbound call to user's phone
4. User's Vapi assistant ID is required (set in Profile settings)
5. Vapi webhooks at `/api/vapi/webhook` update call status + transcript

## Design

- Dark mode primary (deep navy backgrounds)
- Vibrant accents: green (#22c55e), purple (#a855f7), orange (#f97316)
- Glassmorphism cards with `glass-card` class
- Framer Motion animations throughout
- Inter font (Google Fonts)
