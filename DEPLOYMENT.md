# Deployment Guide — Cloudflare Pages + Resend (`nauffal.code;`)

This guide prepares `nauffal.code;` for **$0/month production hosting** on **Cloudflare Pages + Pages Functions** with transactional inquiry delivery through **Resend** (free tier).

> **Note:** No deployment has been triggered automatically. Follow the steps below only after approving the final URL and environment variables.

---

## 1. Architecture Summary

```
Visitor Browser
  │
  ├─► Cloudflare Edge CDN (unlimited static bandwidth)
  │     ├── React 19 + Vite 8 SPA (`dist/`)
  │     ├── Security headers & caching (`public/_headers`)
  │     ├── 301 legacy redirects & SPA fallback (`public/_redirects`)
  │     └── `robots.txt` & `sitemap.xml`
  │
  └─► Cloudflare Pages Functions (`functions/api/*`, 100k req/day free)
        ├── GET  /api/projects         (reads bundled portfolio data)
        ├── POST /api/contact          (Zod + honeypot + Resend email + signed WA token)
        └── POST /api/contact/whatsapp (verifies stateless HMAC-SHA256 token -> wa.me URL)
              │
              └─► Resend REST API (free: 100/day, 3,000/month) ──► nauffal2005@gmail.com
```

**No database is required.** Contact inquiries are forwarded immediately to your inbox, and WhatsApp handoff uses stateless HMAC-SHA256 expiring tokens (no in-memory state lost across serverless isolates).

---

## 2. Hosting & Cost Summary

| Service | Plan | Ongoing Cost | Key Limits |
| --- | --- | --- | --- |
| **Cloudflare Pages** | Free | **$0/mo** | Unlimited static bandwidth & requests, 500 builds/mo, 1 concurrent build, 25 MiB/file |
| **Cloudflare Pages Functions** | Workers Free | **$0/mo** | 100,000 req/day, 10 ms CPU/invocation, 128 MB memory |
| **Resend** | Free | **$0/mo** | 3,000 emails/mo, 100 emails/day; `onboarding@resend.dev` sends only to your Resend account email |
| **Domain / Subdomain** | `*.pages.dev` (or optional `*.is-a.dev`) | **$0/mo** | Free automated HTTPS/SSL, no renewal fees |

---

## 3. Environment Variables (Cloudflare Pages → Settings → Environment variables)

Configure these as **Production** (and optionally **Preview**) **encrypted secrets** in the Cloudflare dashboard — never commit real values to Git.

| Variable | Type | Value / Guidance |
| --- | --- | --- |
| `VITE_SITE_URL` | Build-time (public) | Final canonical origin, e.g. `https://nauffal-code.pages.dev` (or `https://naufal.is-a.dev`) |
| `RESEND_API_KEY` | Secret (server-only) | Your Resend API key |
| `CONTACT_FROM_EMAIL` | Plaintext/Secret | `Portfolio <onboarding@resend.dev>` (free without a custom domain) or verified sender |
| `CONTACT_TO_EMAIL` | Plaintext/Secret | `nauffal2005@gmail.com` |
| `WHATSAPP_NUMBER` | Secret (server-only) | Digits only with country code, no `+` (never committed or exposed in HTML) |
| `WHATSAPP_TOKEN_SECRET` | Secret (server-only) | Random 32+ character string (`openssl rand -hex 32`) |

---

## 4. Step-by-Step Deployment Instructions

1. Push the repository to GitHub (`nauffal-rizky/<repo-name>`).
2. In the **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Select your repository and configure build settings:
   - **Framework preset:** `Vite` (or `None`)
   - **Build command:** `npx vite build`
   - **Build output directory:** `dist`
4. Add the environment variables from Section 3 (note: `VITE_SITE_URL` must be present at build time).
5. **Before or right after first deploy**, update the canonical URL if you pick a different subdomain from `nauffal-code.pages.dev` in:
   - `index.html` (`canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD `url`)
   - `public/robots.txt` (`Sitemap:`)
   - `public/sitemap.xml` (`<loc>`)
   - `src/data/portfolio.ts` (`liveUrl` on the portfolio case study)
6. Deploy and verify:
   - `GET /`, `/projects`, `/experience`, `/contact`, `/privacy`, `/invitations/1`, `/invitations/2`, `/sandbox/snake`
   - `GET /work` returns `301` → `/projects`
   - `POST /api/contact/whatsapp` with `{}` returns `403` JSON (no phone number exposed)
   - Submit one real test inquiry on `/contact`, confirm email arrives in `nauffal2005@gmail.com`, and verify the unlocked **Continue on WhatsApp** button works.
7. *(Optional)* **Add a free `is-a.dev` subdomain later:** check availability in `github.com/is-a-dev/register/tree/main/domains`, open a PR pointing `CNAME` to `nauffal-code.pages.dev`, add the custom domain inside Cloudflare Pages, update `VITE_SITE_URL` + `index.html` + `robots.txt` + `sitemap.xml`, and redeploy.
8. *(Optional)* **Extra anti-spam hardening:** add **Cloudflare Turnstile** (free tier) to `/contact` if you ever receive automated spam beyond the honeypot and Resend's 100/day cap.

---

## 5. Rollback & Recovery Plan

- **Instant rollback:** Cloudflare Pages keeps every prior deployment immutable. In **Workers & Pages → Deployments**, open the last known healthy deployment and select **Rollback to this deployment** (takes seconds, zero rebuild).
- **DNS / Old URL safety:** Keep `https://nauffal-code.vercel.app/` live until the new Cloudflare Pages URL is verified end-to-end; then update links on your CV, GitHub, and LinkedIn.
- **Secret rotation:** If any key is exposed (including historical Git commits like the removed `NOTES.txt`), rotate `RESEND_API_KEY` and `WHATSAPP_TOKEN_SECRET` in the provider dashboard and update Cloudflare Pages secrets, then trigger a redeploy.
