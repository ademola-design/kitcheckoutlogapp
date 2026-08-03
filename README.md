# Kit Checkout Log

Track shared equipment (cameras, laptops, tools) as staff check items out and back in.

## Stack

- React + Vite
- Supabase (Postgres backend)
- Deployed on Vercel

## Local setup

```bash
npm install
cp .env.local.example .env.local
# fill in VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local
npm run dev
```

## Environment variables

| Variable | Description |
| --- | --- |
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase project's anon/public API key |

Set the same two variables in the Vercel project settings (Production, Preview, and Development) before deploying.
