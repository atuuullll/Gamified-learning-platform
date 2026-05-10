# Architecture

This repository is a small pnpm monorepo with a Next.js frontend and an Express API.

## Apps

- `web/` - Next.js app router frontend.
- `api/` - Express API backed by a local JSON file store for development.

## API Layout

- `api/src/server.ts` - process entrypoint; creates the app and listens on `PORT`.
- `api/src/app/app.ts` - Express app composition: middleware, routes, health/root response, and error handling.
- `api/src/config/` - environment, CORS, Firebase Admin configuration.
- `api/src/routes/` - route definitions and API router mounting.
- `api/src/controllers/` - HTTP handlers.
- `api/src/services/` - provider/business integrations such as Gemini and Cloudinary.
- `api/src/db/` - local file-backed development data store.
- `api/src/middleware/` - cross-cutting Express middleware.
- `api/src/utils/` - small utilities that do not own app state.

## Web Layout

- `web/app/` - route segments, pages, layouts, and route-specific UI.
- `web/src/components/` - reusable UI and layout components.
- `web/src/lib/api/` - browser API client and shared API response types.
- `web/src/lib/firebase/` - Firebase web SDK setup.
- `web/src/lib/utils.ts` - shared UI utilities.

## Environment

Use ignored local env files for real values:

- `api/.env`
- `web/.env.local`

Tracked examples live in:

- `api/.env.sample`
- `web/.env.example`
- `web/.env.sample`

Do not commit real service account keys, API keys, reCAPTCHA secrets, or Cloudinary secrets.
