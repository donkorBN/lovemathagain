-- Run this once in the Supabase SQL editor, then set NEXT_PUBLIC_SUPABASE_URL and
-- NEXT_PUBLIC_SUPABASE_ANON_KEY for the build. Each learner can only read and write their own row.
create table if not exists public.progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.progress enable row level security;

create policy "Learners read their own progress" on public.progress
  for select using (auth.uid() = user_id);
create policy "Learners insert their own progress" on public.progress
  for insert with check (auth.uid() = user_id);
create policy "Learners update their own progress" on public.progress
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
