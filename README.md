# Project ECHO — Voice-First Language Learning Platform

A voice-first, gamified language learning platform for multilingual India. Users learn to **speak** a new language through real AI-powered phone calls (via Vapi), not textbooks.

## Supported Language Pairs

- English → Hindi
- English → Tamil
- Hindi → English
- English → Marathi

...and vice versa

## Tech Stack

- **Monorepo**: pnpm workspaces
- **Frontend**: React + Vite + TypeScript, Framer Motion, Tailwind CSS, shadcn/ui
- **Backend**: Express 5, Node.js
- **Database**: PostgreSQL + Drizzle ORM
- **Auth**: Custom JWT with bcryptjs
- **Voice Calls**: Vapi (outbound calls to user's phone)
- **Validation**: Zod, drizzle-zod

## Project Structure

```
artifacts/echo/         # React + Vite frontend (PWA)
artifacts/api-server/   # Express backend API
lib/api-spec/           # OpenAPI spec (source of truth)
lib/api-client-react/   # Generated React Query hooks
lib/api-zod/            # Generated Zod validators
lib/db/                 # Drizzle ORM schema + DB client
```

## Getting Started

### Prerequisites

- Node.js 24+
- pnpm (`npm install -g pnpm`)
- PostgreSQL database

### Setup

1. **Install dependencies**
   ```bash
   pnpm install
   ```

2. **Configure environment** — fill in your values in `.env`:
   ```
   DATABASE_URL=postgresql://user:pass@localhost:5432/echo
   SESSION_SECRET=your-secret-key
   VAPI_API_KEY=your-vapi-key
   VAPI_PHONE_NUMBER_ID=your-phone-id
   VAPI_ASSISTANT_ENGLISH_HINDI=your-assistant-id
   VAPI_ASSISTANT_HINDI_ENGLISH=your-assistant-id
   VAPI_ASSISTANT_ENGLISH_TAMIL=your-assistant-id
   VAPI_ASSISTANT_ENGLISH_MARATHI=your-assistant-id
   ```

3. **Push database schema**
   ```bash
   pnpm --filter @workspace/db run push
   ```

4. **Seed the database** (courses, missions, vocabulary, achievements)
   ```bash
   pnpm --filter @workspace/scripts run seed
   ```

5. **Start the backend** (Terminal 1)
   ```bash
   pnpm --filter @workspace/api-server run dev
   ```

6. **Start the frontend** (Terminal 2)
   ```bash
   pnpm --filter @workspace/echo run dev
   ```

7. Open `http://localhost:5173` in your browser.

## Seed Data

The learning content lives in `scripts/src/data/`:

| File | Status | Missions |
|---|---|---|
| `english-hindi.ts` | ✅ Complete | 10 missions, 60 vocab items |
| `hindi-english.ts` | ✅ Complete | 10 missions, 60 vocab items |
| `english-tamil.ts` | 📝 Placeholder | Coming soon |
| `english-marathi.ts` | 📝 Placeholder | Coming soon |

Each course has 10 situational missions: Greetings → Market → Transport → Food → Directions → Friends → Doctor → Phone → Emergency → Celebration.

Each mission includes:
- **Behavioral Context** — How the AI teaches (persona, correction style, pacing, phases)
- **Knowledge Context** — What to teach (vocab, grammar, cultural notes, success criteria)
- **Vocabulary** — 6 key words/phrases per mission with pronunciations and examples

## Pages

| Route | Description |
|---|---|
| `/` | Landing page |
| `/auth` | Login & Signup |
| `/dashboard` | XP, streak, level, active courses |
| `/courses` | Browse & enroll in courses |
| `/courses/:id/roadmap` | Zig-zag mission roadmap |
| `/missions/:id` | Mission detail + Start Call |
| `/calls/:id/active` | Live call status |
| `/calls/:id/review` | Post-call score & feedback |
| `/profile` | User settings |
| `/leaderboard` | Global XP rankings |

## Useful Commands

| Command | Description |
|---|---|
| `pnpm install` | Install all dependencies |
| `pnpm --filter @workspace/db run push` | Push DB schema |
| `pnpm --filter @workspace/api-server run dev` | Start backend |
| `pnpm --filter @workspace/echo run dev` | Start frontend |
| `pnpm run typecheck` | Full typecheck |
| `pnpm run build` | Typecheck + build all |

## License

MIT
