# SiteGreeter

Next.js 16 (Webpack build) + Supabase + Gemini. Hosted on Hostinger Node.js Web App.

## Hostinger settings
Framework: Next.js · Node 22 · Build `npm run build` (runs `next build --webpack`) · Start `npm run start` · Output `.next`.
Set every variable from `.env.example` in the Hostinger dashboard.

## Setup
1. Create a Supabase project; run `supabase/schema.sql`.
2. In Supabase Auth, set Site URL to your domain and add `<domain>/auth/callback` as a redirect URL.
3. In Stripe, add a webhook to `https://<domain>/api/webhooks/stripe` for `checkout.session.completed`; copy the signing secret to `STRIPE_WEBHOOK_SECRET`. Plans activate only from this verified webhook, matched by customer email and amount ($47/$57/$97).
4. Custom domain: Hostinger → Domains → connect, then update `NEXT_PUBLIC_SITE_URL`.
