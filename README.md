# e-commerce-website-speqs

Premium eyewear e-commerce website **SPEQS** — Next.js, glassmorphism UI, Supabase auth & admin panel.

## Tech Stack

- Next.js 16 (App Router)
- Tailwind CSS + Framer Motion
- Zustand (cart)
- Supabase (auth, products, orders, profiles)

## Getting Started

1. Copy `.env.example` to `.env.local` and add your Supabase keys
2. Run SQL migrations in `supabase/` (schema, orders, profile)
3. Install and run:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Scripts

```bash
npm run dev          # Start dev server
npm run build        # Production build
npm run seed:users   # Seed admin/user test accounts
npm run seed:orders  # Seed sample orders
```

## Routes

- `/` — Homepage
- `/shop` — Product listing
- `/shop/[slug]` — Product detail
- `/cart` / `/checkout` — Cart & checkout
- `/login` / `/signup` — Auth
- `/profile` — User profile & purchase history
- `/admin` — Admin dashboard (products, users, billing)
