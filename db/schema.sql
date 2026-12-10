begin;

create table public.lunch_lah_votes (
  poll_day date not null default ((now() at time zone 'Asia/Singapore')::date),
  browser_id uuid not null,
  choice text not null check (choice in ('chicken-rice', 'laksa', 'nasi-lemak', 'roti-prata')),
  primary key (poll_day, browser_id)
);

alter table public.lunch_lah_votes enable row level security;
revoke all on public.lunch_lah_votes from public, anon, authenticated;
grant select on public.lunch_lah_votes to anon, authenticated;
grant insert (browser_id, choice) on public.lunch_lah_votes to anon, authenticated;

create policy "Read today's votes"
  on public.lunch_lah_votes for select to anon, authenticated
  using (poll_day = (now() at time zone 'Asia/Singapore')::date);

create policy "Vote in today's poll"
  on public.lunch_lah_votes for insert to anon, authenticated
  with check (poll_day = (now() at time zone 'Asia/Singapore')::date);

create view public.lunch_lah_results with (security_invoker = true) as
select choice, count(*) as votes
from public.lunch_lah_votes
where poll_day = (now() at time zone 'Asia/Singapore')::date
group by choice;

revoke all on public.lunch_lah_results from public, anon, authenticated;
grant select on public.lunch_lah_results to anon, authenticated;

alter publication supabase_realtime add table public.lunch_lah_votes;

commit;
