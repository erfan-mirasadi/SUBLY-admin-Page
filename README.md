# Subly Admin Panel

Private panel for [sably.ir](https://www.sably.ir): orders, prices, exchange rates, settings and catalog.
Next.js (pages router), Supabase, TanStack Query, Tailwind CSS.

The panel talks to Supabase from the browser with the signed-in user's session. Access is enforced by
the database: only accounts listed in `public.admins` can read or change anything.

## Setup

```bash
yarn install
cp .env.example .env.local
yarn dev
```

| Variable | Value |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL |
| `NEXT_PUBLIC_SUPABASE_KEY` | Publishable key (`sb_publishable_…`). Never put the service role key in this project |
| `NEXT_PUBLIC_SHOP_URL` | Shop address without a trailing slash, for example `https://www.sably.ir` |

The database schema and migrations live in the shop repository, under `supabase/`.

## Who can sign in

1. In Supabase, open Authentication → URL Configuration and add `<panel address>/reset-password` to the redirect URLs.
2. On the sign-in page choose «رمز عبور را فراموش کرده‌ام» and follow the link in the email.
3. Make the account an admin once, in the SQL editor:

```sql
insert into public.admins (user_id)
select id from auth.users where email = 'you@example.com';
```

To remove an admin, delete the row. Keep public sign-ups turned off (Authentication → Sign In / Providers).

## Pages

| Page | What it does |
| --- | --- |
| `/dashboard/pricing` | Official price, cost, fees, selling price, profit and status of every plan |
| `/dashboard/currencies` | USD and TRY rates, source, last error, manual refresh and manual override |
| `/dashboard/settings` | Markup, buffer, fees, rounding, rate limits and payment instructions |
| `/customers/orders` | Orders, receipts, payment confirmation and status |
| `/product/*` | Products, categories and companies |

Price, rate and settings changes are pushed to the shop straight away. Catalog text appears within five minutes.
