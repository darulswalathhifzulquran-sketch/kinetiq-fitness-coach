-- Apply only to a dedicated Kinetiq Supabase project.
create table if not exists public.kinetiq_sessions (
  user_id uuid not null references auth.users(id) on delete cascade,
  id uuid not null,
  performed_at timestamptz not null,
  seconds integer not null check (seconds between 1 and 86400),
  primary key(user_id,id)
);
alter table public.kinetiq_sessions enable row level security;
revoke all on public.kinetiq_sessions from anon;
grant select,insert,delete on public.kinetiq_sessions to authenticated;
create policy "Read own sessions" on public.kinetiq_sessions for select to authenticated using ((select auth.uid())=user_id);
create policy "Insert own sessions" on public.kinetiq_sessions for insert to authenticated with check ((select auth.uid())=user_id);
create policy "Delete own sessions" on public.kinetiq_sessions for delete to authenticated using ((select auth.uid())=user_id);

create table if not exists public.kinetiq_profiles (
 user_id uuid primary key references auth.users(id) on delete cascade,
 preferences jsonb not null default '{}'::jsonb,
 updated_at timestamptz not null default now()
);
alter table public.kinetiq_profiles enable row level security;
revoke all on public.kinetiq_profiles from anon;
grant select,insert,update,delete on public.kinetiq_profiles to authenticated;
create policy "Read own profile" on public.kinetiq_profiles for select to authenticated using ((select auth.uid())=user_id);
create policy "Insert own profile" on public.kinetiq_profiles for insert to authenticated with check ((select auth.uid())=user_id);
create policy "Update own profile" on public.kinetiq_profiles for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create policy "Delete own profile" on public.kinetiq_profiles for delete to authenticated using ((select auth.uid())=user_id);

-- Atomic per-account AI quota. Invoke only from server using the service role.
create table if not exists public.kinetiq_coach_quota (
 user_id uuid not null references auth.users(id) on delete cascade,
 day date not null,
 calls integer not null default 0,
 primary key(user_id,day)
);
alter table public.kinetiq_coach_quota enable row level security;
revoke all on public.kinetiq_coach_quota from anon,authenticated;
grant select,insert,update on public.kinetiq_coach_quota to service_role;
create or replace function public.kinetiq_take_coach_quota(p_user uuid)
returns boolean language plpgsql security invoker set search_path = '' as $$
declare n integer;
begin
 insert into public.kinetiq_coach_quota(user_id,day,calls) values(p_user,(now() at time zone 'UTC')::date,1)
 on conflict(user_id,day) do update set calls=public.kinetiq_coach_quota.calls+1
 where public.kinetiq_coach_quota.calls < 20 returning calls into n;
 return n is not null;
end; $$;
revoke all on function public.kinetiq_take_coach_quota(uuid) from public,anon,authenticated;
grant execute on function public.kinetiq_take_coach_quota(uuid) to service_role;
