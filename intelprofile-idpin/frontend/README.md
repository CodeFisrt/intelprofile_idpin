# IntelProfile IDPIN – Angular Frontend

Angular 19 standalone app for the IntelProfile (IDPIN) platform.

## Prerequisites

- Node.js 18+
- Backend API running at `http://localhost:3000` (see project root)

## Setup

```bash
npm install
```

## Development

```bash
npm start
```

Runs at **http://localhost:4200**. API requests to `/api` are proxied to `http://localhost:3000` (see `proxy.conf.json`).

## Build

```bash
npm run build
```

Output in `dist/frontend/`.

## Features

- **Auth:** Login, Register (Company / BVA / RA / Candidate)
- **Dashboard:** Welcome and quick links
- **Candidates:** Search by candidate number (IDP-000001-2026)
- **Profile:** View own candidate profile (when logged in as candidate)
- **Layout:** Header with nav and logout

## Project structure

- `src/app/core` – auth service, API service, JWT interceptor, auth guard
- `src/app/features` – auth (login/register), dashboard, candidates, profile
- `src/app/layout` – main layout with header and router outlet
