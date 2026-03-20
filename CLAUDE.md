# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Full-stack monorepo: React + Vite frontend and Node.js/Express backend, connected to Supabase (PostgreSQL).

## Commands

```bash
npm install          # Install all workspace dependencies
npm run dev          # Start both frontend + backend with concurrently
npm run dev:frontend # Frontend only: http://localhost:5173
npm run dev:backend  # Backend only: http://localhost:3000
npm run build        # Build frontend + backend for production
npm run lint         # Lint both frontend and backend
npm run test         # Run tests across all workspaces
npm run clean        # Remove all node_modules
```

## Architecture

### Frontend — Feature-based (React + Vite)

Each feature is self-contained:

```
src/features/{featureName}/
├── api/          # API calls (Axios/TanStack Query)
├── components/   # Feature-specific UI components
├── hooks/        # Feature-specific React hooks
├── types/        # Feature-specific TypeScript types
└── index.ts      # Public exports
```

Shared code lives in `src/components/` (ui, layout, common) and `src/lib/`.

Supabase client is initialized in `src/lib/supabase.ts` — use hooks from `@tanstack/react-query` for data fetching.

### Backend — Layered / Clean Architecture (Node.js + Express)

```
src/
├── config/       # env.ts — typed environment variables
├── controllers/  # HTTP request/response handlers
├── db/          # Supabase client initialization
├── middlewares/ # Auth, error handling, validation
├── routes/      # Express route definitions
├── services/    # Business logic
└── utils/       # Shared utilities
```

Request flow: `routes → controllers → services → db/Supabase`

## Conventions

- **ESLint flat config** (`eslint.config.js`) on both frontend and backend — no legacy `.eslintrc`.
- **TypeScript strict mode** enabled.
- **Feature isolation**: Add new features under `frontend/src/features/` and `backend/src/services/`, not scattered across shared folders.
- **Backend routes**: All routes are prefixed with `/api` via `backend/src/app.ts`.
- **Frontend env vars**: Prefix public vars with `VITE_` (Vite convention).
- **Backend env vars**: Never prefix (standard Node convention).
