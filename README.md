# Fitgen

Fitgen is a React + TypeScript web app for generating personalized fitness and nutrition plans, tracking wellness, and chatting with a fitness trainer bot.

## Features

- Fitness onboarding flow
- Plan generation (genetic algorithm)
- Plan dashboard + progress UI
- Wellness tracking and health dashboards
- Fitness Trainer chatbot (Supabase Edge Function)

## Tech stack

- Frontend: React, TypeScript, Vite, Tailwind CSS, shadcn/ui (Radix UI)
- Data/Backend: Supabase (database/auth as configured)
- Serverless: Supabase Edge Functions (Deno)

## Prerequisites

- Node.js 18+ (recommended)
- npm
- A Supabase project (for chatbot + any backend features you enable)

## Getting started (local)

```sh
npm install
npm run dev
```

The app runs at `http://localhost:8080/` by default.

## Environment variables

Create a `.env` file in the project root (or update the existing one):

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`
- `VITE_SUPABASE_PROJECT_ID` (optional, used by some tooling)

## Chatbot (Supabase Edge Function)

The chatbot UI calls:

- `POST {VITE_SUPABASE_URL}/functions/v1/fitness-chat`

On your Supabase project, deploy the Edge Function located at:

- `supabase/functions/fitness-chat`

Then configure **Edge Function secrets** in Supabase:

- `AI_GATEWAY_API_KEY` (required)
- `AI_GATEWAY_URL` (optional)

## Scripts

- `npm run dev` - start dev server
- `npm run build` - production build
- `npm run preview` - preview the production build
- `npm run lint` - lint the codebase

## Deployment

Build and deploy the `dist/` output using your preferred hosting provider (Netlify, Vercel, Cloudflare Pages, etc.).
