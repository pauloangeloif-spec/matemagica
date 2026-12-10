create table if not exists public.progress (
    user_id uuid primary key references auth.users(id) on delete cascade,
    xp integer not null default 0 check (xp >= 0),
    wins integer not null default 0 check (wins >= 0)
);
alter table public.progress enable row level security;
drop policy if exists own_progress on public.progress;
create policy own_progress on public.progress for all to authenticated
using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update on public.progress to authenticated;
