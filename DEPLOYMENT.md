# Deployment

## Detected Stack

- Package manager: pnpm workspace
- Frontend: `artifacts/palm-grove`, Vite + React
- Backend/API: `artifacts/api-server`, Express
- Supporting workspace packages: `lib/api-client-react`, `lib/api-zod`, `lib/db`
- Frontend build output: `artifacts/palm-grove/dist/public`
- Backend production entrypoint: `artifacts/api-server/dist/index.mjs`
- Health check: `GET /api/health` and `GET /api/healthz`

`artifacts/mockup-sandbox` is a separate Vite mockup tool and is not assumed to be the production frontend.

## Vercel

- Root directory: repository root
- Install command: `pnpm install --frozen-lockfile`
- Build command: `pnpm --filter @workspace/palm-grove build`
- Output directory: `artifacts/palm-grove/dist/public`
- Framework preset: Vite

The Vercel root should stay at the repository root because the frontend imports workspace packages from `lib/*`.

### Required Vercel Environment Variables

- `VITE_API_URL`: Railway API origin, for example `https://your-api.up.railway.app`

### Optional Vercel Environment Variables

- `BASE_PATH`: defaults to `/`

## Railway

- Root directory: repository root
- Build command: `pnpm --filter @workspace/api-server build`
- Start command: `pnpm --filter @workspace/api-server start`
- Health check path: `/api/health`

The Railway root should stay at the repository root because the API imports workspace packages from `lib/*`.

### Required Railway Environment Variables

- `NODE_ENV=production`
- `CORS_ORIGINS`: Vercel frontend origin, for example `https://your-frontend.vercel.app`

Railway provides `PORT` automatically. The server defaults to `3000` locally and binds to `0.0.0.0`.

### Conditional Railway Environment Variables

- `DATABASE_URL`: required by `lib/db` and Drizzle commands if database access is enabled.
- `FRONTEND_URL`: optional single-origin alternative to `CORS_ORIGINS`.

## Local Development

Install dependencies:

```sh
pnpm install --frozen-lockfile
```

Run the frontend:

```sh
pnpm --filter @workspace/palm-grove dev
```

Run the API:

```sh
pnpm --filter @workspace/api-server build
pnpm --filter @workspace/api-server start
```

For local cross-origin API calls, set `artifacts/palm-grove/.env`:

```sh
VITE_API_URL=http://localhost:3000
```

## Validation Commands

```sh
pnpm run typecheck
pnpm --filter @workspace/palm-grove build
pnpm --filter @workspace/api-server build
```

## Production Checklist

- Set Vercel root directory to the repository root.
- Set Railway root directory to the repository root.
- Set `VITE_API_URL` in Vercel to the Railway API origin.
- Set `CORS_ORIGINS` in Railway to the Vercel frontend origin.
- Keep real `.env` files and secrets out of git.
- Deploy Railway first or use its generated domain before the final Vercel production deploy.
- Confirm `GET https://your-api.up.railway.app/api/health` returns `{ "status": "ok" }`.
