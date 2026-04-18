# Vault

> Intelligence for luxury collections.
> Marketing site + waitlist + investor contact flow.

Next.js 14 App Router · TypeScript · Tailwind · Framer Motion · Prisma · PostgreSQL · Resend.

---

## Quick start

```bash
# 1. Install
npm install

# 2. Configure env
cp .env.example .env
# Fill in DATABASE_URL and RESEND_API_KEY

# 3. Generate Prisma client + push schema
npx prisma generate
npx prisma db push

# 4. Run
npm run dev
```

Open <http://localhost:3000>.

---

## Architecture

```
vault/
├── app/
│   ├── layout.tsx              Fonts, metadata, cursor, modal provider
│   ├── page.tsx                Homepage — composes all 11 sections
│   ├── globals.css             Design tokens, base styles, animations
│   ├── opengraph-image.tsx     Dynamic OG image (1200×630 PNG at runtime)
│   ├── robots.ts · sitemap.ts  SEO metadata routes
│   ├── not-found.tsx           Brand-aligned 404
│   └── api/
│       ├── waitlist/route.ts   POST — save + email confirmation
│       ├── contact/route.ts    POST — investor/partner/press enquiries
│       └── analytics/route.ts  POST — privacy-first event tracking
├── components/
│   ├── layout/   Nav, Footer
│   ├── sections/ Hero, TheGap, DataProblem, Product, HardPart,
│   │             BusinessModel, Traction, FatalFlaws, Market, Ask, Close
│   └── ui/       Cursor, Counter, RevealText, ProgressBar,
│                 WaitlistForm, ContactModal, ModalProvider,
│                 GrainOverlay, AnalyticsBeacon
├── lib/
│   ├── db.ts          Prisma singleton
│   ├── email.ts       Resend client — 4 email fns
│   ├── analytics.ts   Server-side event tracker
│   ├── track.ts       Client beacon (sendBeacon + fetch fallback)
│   ├── animations.ts  Shared Framer variants + easing
│   ├── validations.ts Zod schemas for all forms
│   └── utils.ts       cn() helper
├── prisma/schema.prisma
└── public/
    ├── favicon.svg
    └── vault-og.svg
```

---

## Environment variables

| Key                    | Purpose                                   | Example                            |
| ---------------------- | ----------------------------------------- | ---------------------------------- |
| `DATABASE_URL`         | PostgreSQL connection (Neon/Supabase/…)   | `postgresql://user:pw@host:5432/…` |
| `RESEND_API_KEY`       | Resend transactional email                | `re_xxxxxxxx`                      |
| `EMAIL_FROM`           | From address (must be a verified domain)  | `vault@vaultcollection.ai`         |
| `EMAIL_TO_NOTIFY`      | Team inbox for waitlist/contact alerts    | `team@vaultcollection.ai`          |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin (used in OG, robots, …)  | `https://vaultcollection.ai`       |

---

## Design system

Color and typography tokens live in `app/globals.css` (CSS variables) and
`tailwind.config.ts` (Tailwind utilities). Both must stay in sync.

Rules encoded throughout:

- No rounded corners anywhere. Tailwind's `rounded` utilities are overridden to `0`.
- No shadows, except a whisper of `0 0 0 1px rgba(255,255,255,0.04)` on dark cards.
- No gradient bleeds between sections — hard cuts only.
- Sections alternate dark/light in a fixed rhythm.
- Section padding is `py-32 md:py-40` universally.

---

## Animations

- Entry: all sections use `fadeUp` inside a `stagger()` container triggered by
  `useInView` with `threshold: 0.15` and `triggerOnce: true`.
- Headlines: `<RevealText>` word-by-word, with optional italic-gold `emphasis`
  matchers.
- Numbers: `<Counter>` spring-animates on first view.
- Parallax: Hero + Close ghost wordmarks move with `useScroll` + `useTransform`.
- Cursor: two elements — exact-tracking dot + spring-lagged ring.
  Auto-disables on touch devices and under `prefers-reduced-motion`.

---

## Forms

`WaitlistForm` and `ContactModal` both use `react-hook-form` + Zod + a hidden
honeypot input. States cycle through `idle → loading → success | error` with
`AnimatePresence` transitions.

The API routes never block on email delivery — user-visible success is gated
only on the database write. Email + analytics are fired inside
`Promise.allSettled` so a Resend blip can't fail a signup.

---

## Analytics

Privacy-first. No cookies, no PII, no IP logging. Client fires via
`navigator.sendBeacon` (falls back to `fetch({keepalive: true})`); server
writes to the `PageEvent` table. Failures are always swallowed.

Events: `page_view`, `cta_click`, `section_view`, `form_submit`.

---

## Deploy

One-click to Vercel:

1. Import the repo.
2. Add the env vars from `.env.example`.
3. Vercel auto-runs `prisma generate && next build` (configured in `vercel.json`).
4. Set up the custom domain and re-deploy.

For PostgreSQL, the lowest-friction options are Neon, Supabase, or Vercel Postgres.

---

## Scripts

| Command              | What it does                        |
| -------------------- | ----------------------------------- |
| `npm run dev`        | Local dev server                    |
| `npm run build`      | `prisma generate && next build`     |
| `npm run start`      | Production server                   |
| `npm run lint`       | ESLint                              |
| `npm run db:push`    | Push schema to the database         |
| `npm run db:studio`  | Open Prisma Studio                  |

---

© Vault Collection Inc.
