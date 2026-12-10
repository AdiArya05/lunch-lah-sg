# Lunch Lah and seven standalone apps

Each app runs at its own Vercel URL. All source is in this repository.

| App | Source | Production |
| --- | --- | --- |
| Lunch Lah | Repository root | [Open](https://lunch-lah-sg.vercel.app/) |
| Lunch Roulette | `apps/lunch-roulette-lah` | [Open](https://lunch-roulette-lah.vercel.app/) |
| Split Bill Lah | `apps/split-bill-lah` | [Open](https://split-bill-lah.vercel.app/) |
| Break Timer | `apps/break-timer-lah` | [Open](https://break-timer-lah.vercel.app/) |
| Kopi Order Builder | `apps/kopi-order-lah` | [Open](https://kopi-order-lah.vercel.app/) |
| Walk Time | `apps/walk-time-lah` | [Open](https://walk-time-lah.vercel.app/) |
| Order Checklist | `apps/order-list-lah` | [Open](https://order-list-lah.vercel.app/) |
| Queue Tally | `apps/queue-tally-lah` | [Open](https://queue-tally-lah.vercel.app/) |

## Lunch Lah

Pick one of four hawker favourites and watch the shared tally move as others vote. Supabase Postgres stores ballots and Supabase Realtime updates the tally. The poll resets daily at midnight Singapore time, with one ballot per browser per day.

1. Run `db/schema.sql` in a Supabase project's SQL editor.
2. Copy `.env.example` to `.env.local`, then set the project's URL and publishable key.
3. Run `npm ci` and `npm run dev`. Run `npm run build` for the production output.
4. For Vercel, use the Vite preset and set the two variables for Production.

## Standalone apps

The seven directories under `apps/` contain independent static apps. The small shared stylesheet and favicon are copied into the build output. No database or environment variables are needed.

Run `npm run build:app -- <slug>` to prepare the app's Vercel build output. To publish an existing project, run `vercel link --cwd apps/<slug> --project <slug>`, then `vercel deploy --cwd apps/<slug> --prebuilt --prod`.
