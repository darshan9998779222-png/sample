# Kaya — Tyre Pyrolysis Oil & Recovered Carbon Black

This repository is organized into `frontend/` (React + TypeScript + Vite) and `backend/` (Supabase Postgres migration + Edge Function).

## Structure

- `frontend/` — Responsive website frontend
- `backend/` — Supabase database migrations (`backend/supabase/migrations/`) and Edge Functions (`backend/supabase/functions/submit-inquiry/`, `backend/supabase/functions/manage-projects/`)

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

To build for production:

```bash
cd frontend
npm run build
```

All editable company facts, specification tables, logistics placeholders, process stage placeholders, and contact details are centralized in `frontend/src/data/kayaData.ts`.

## Backend Setup (Supabase)

### 1. Database Migration
Run the migrations in `backend/supabase/migrations/` via the Supabase CLI or SQL Editor:

```bash
cd backend
supabase link --project-ref <your-project-ref>
supabase db push
```

### 2. Edge Function Deployment
```bash
cd backend
supabase functions deploy submit-inquiry --no-verify-jwt
supabase functions deploy manage-projects --no-verify-jwt
supabase secrets set ALLOWED_ORIGIN=https://your-kaya-domain.com
supabase secrets set ADMIN_SECRET=your-strong-admin-passphrase
```

### 3. Environment Variables
- `frontend/.env.example`: `VITE_INQUIRY_API_URL`, `VITE_PROJECTS_API_URL`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`
- `backend/.env.example`: `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `ALLOWED_ORIGIN`, `ADMIN_SECRET`
