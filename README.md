# ResumeCraft — Full Next.js Resume Builder

A production-ready, 3D resume builder with AI writing, Stripe payments, and Supabase auth.

---

## Tech Stack
- **Frontend**: Next.js 14 + TypeScript + Tailwind CSS
- **3D**: Three.js (interactive hero with floating resume cards)
- **Database + Auth**: Supabase (PostgreSQL + Row Level Security)
- **Payments**: Stripe (subscriptions + one-time payments)
- **AI**: Claude API (AI bullet point improvement)
- **Deploy**: Vercel (free tier)

---

## Setup in 7 steps

### Step 1 — Install dependencies
```bash
npm install
```

### Step 2 — Create Supabase project
1. Go to https://supabase.com → New project
2. Copy your **Project URL** and **anon key** from Settings > API
3. Go to **SQL Editor** → paste and run `supabase-schema.sql`
4. Go to **Authentication > Providers** → enable Google and GitHub OAuth
   - For Google: create credentials at https://console.cloud.google.com
   - For GitHub: create OAuth app at https://github.com/settings/developers

### Step 3 — Create Stripe account
1. Go to https://dashboard.stripe.com
2. Create two products:
   - **Pro Monthly** — $9/month recurring → copy the Price ID
   - **Lifetime** — $49 one-time → copy the Price ID
3. Copy your **Publishable key** and **Secret key** from Developers > API keys
4. Set up webhook: Developers > Webhooks → add endpoint:
   - URL: `https://yourdomain.com/api/webhooks/stripe`
   - Events: `checkout.session.completed`, `customer.subscription.deleted`, `invoice.payment_failed`
   - Copy the **Webhook signing secret**

### Step 4 — Set environment variables
```bash
cp .env.example .env.local
# Fill in all values in .env.local
```

### Step 5 — Add Claude API key (for AI writing feature)
```bash
# In .env.local add:
ANTHROPIC_API_KEY=sk-ant-your-key-here
```
Get your key at https://console.anthropic.com

### Step 6 — Run locally
```bash
npm run dev
# Open http://localhost:3000
```

### Step 7 — Deploy to Vercel (free)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add all environment variables in Vercel dashboard:
# Project Settings > Environment Variables
```

---

## Security features built in

| Feature | How |
|---|---|
| No passwords stored | Google/GitHub OAuth only via Supabase |
| SQL injection protected | Supabase RLS + parameterized queries |
| XSS prevented | CSP headers in next.config.js |
| CSRF protected | Next.js built-in + Supabase sessions |
| Stripe webhook verified | Signature check with `stripe.webhooks.constructEvent` |
| Route protection | Middleware redirects unauthenticated users |
| Secrets never exposed | All keys in .env.local, never in client code |
| HTTPS enforced | HSTS header + Vercel auto-SSL |
| User data isolated | Row Level Security on all Supabase tables |

---

## Project structure

```
src/
├── app/
│   ├── page.tsx              ← 3D landing page
│   ├── login/page.tsx        ← Login (OAuth)
│   ├── signup/page.tsx       ← Sign up
│   ├── dashboard/page.tsx    ← User dashboard
│   ├── builder/[id]/page.tsx ← Resume editor
│   ├── auth/callback/        ← OAuth callback handler
│   └── api/
│       ├── checkout/         ← Stripe checkout session
│       ├── webhooks/stripe/  ← Stripe webhook handler
│       ├── ai/improve/       ← AI writing endpoint
│       └── auth/signout/     ← Sign out
├── components/
│   └── Hero3D.tsx            ← Three.js 3D hero
├── lib/
│   ├── supabase/
│   │   ├── client.ts         ← Browser Supabase client
│   │   └── server.ts         ← Server Supabase + admin client
│   └── stripe.ts             ← Stripe instance + plan config
└── middleware.ts              ← Auth guard for protected routes
```

---

## Revenue model
- **Free**: 1 resume, 3 templates, PNG export
- **Pro ($9/mo)**: Unlimited resumes, all templates, PDF, AI writing
- **Lifetime ($49)**: Pro forever, one-time payment

---

## Grow your revenue
1. SEO — write "resume tips for [role]" blog posts
2. Reddit — post in r/resumes, r/jobs genuinely helping people
3. Product Hunt — launch with friends to upvote
4. Build in public on Twitter/X
5. Partner with bootcamps for bulk licenses
