# PostgreSQL & Next.js Porting Guide (`nauffal.code;`)

This preview app runs on **React 19 + Vite 8 + Tailwind CSS v4 + Express** inside AI Studio Build Mode. All data models, Zod validators, API contracts, and components are structured to port directly into your **Next.js (App Router) + Tailwind CSS v4 + Node.js + PostgreSQL (Drizzle ORM)** repository on Vercel.

## Quick Port Checklist

1. **Apply schema:** Run `db/schema.sql` against your PostgreSQL database (Neon, Supabase, or Railway), or mirror the tables in Drizzle ORM (`drizzle-kit push`).
2. **Environment variables:** Configure `DATABASE_URL`, `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL=nauffal2005@gmail.com`, and server-only `WHATSAPP_NUMBER` in Vercel Project Settings (never prefix `WHATSAPP_NUMBER` or `RESEND_API_KEY` with `NEXT_PUBLIC_`).
3. **API Routes:** Move `/api/projects`, `/api/contact`, and `/api/contact/whatsapp` from `server.ts` into Next.js `app/api/*/route.ts` Route Handlers, keeping the shared schemas in `src/utils/validators.ts`.
4. **Legacy Redirects:** Add permanent redirects in `next.config.ts`:
   - `/work` → `/projects`
   - `/about` → `/experience`
   - `/project/wedInv_1/wedInv_1` → `/invitations/1`
   - `/project/wedInv_2/wedInv_2` → `/invitations/2`
   - `/project/tictactoe` → `/sandbox/tictactoe`
   - `/project/snake_game` → `/sandbox/snake`
   - `/project/memory_game` → `/sandbox/memory`
   - `/project/color_flipper` → `/sandbox/color-flipper`
   - `/project/grocery_bud` → `/sandbox/grocery-bud`
5. **Vector Logos:** Replace the PNG logo paths inside `src/data/portfolio.ts` with your original `.svg` files in `public/images/logo/`.
6. **Public Repo Hygiene:** `NOTES.txt` was removed from `nauffal-rizky/dapurku` — ensure any keys/passwords that ever appeared in its git history are rotated and purged before sharing publicly.
