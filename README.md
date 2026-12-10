# Lunch Lah

Lunch Lah is a daily Singapore hawker food poll. Pick one of four dishes and watch the shared tally move as others vote. The board resets at midnight Singapore time, and each browser gets one ballot per day.

The same app includes seven browser tools: lunch roulette, a bill splitter, a break timer, a kopi order builder, a walk-time estimate, an order checklist, and a queue counter.

The frontend uses Vite and Supabase JS. Supabase Postgres stores ballots, enforces one vote per browser ID per day, and returns aggregate results. Supabase Realtime refreshes the tally when a new vote is recorded.

## Run it

1. Run `db/schema.sql` in a Supabase project's SQL editor.
2. Copy `.env.example` to `.env.local`, then set the project's URL and publishable key.
3. Run `npm ci` followed by `npm run dev`. Run `npm run build` for a production build.

For Vercel, use the Vite preset and set the same two variables for Production.
