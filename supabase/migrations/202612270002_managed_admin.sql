-- Optional. Run after 202612270001_notebooks.sql, only in a dedicated project.
begin;
create table public.notes_managed (
  owner_id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique check (char_length(username) between 1 and 40),
  sealed_key text not null check (length(sealed_key)=64),
  nonce text not null check (length(nonce)=16),
  enrolled_at timestamptz not null default now(),
  reset_hash text unique check (length(reset_hash)=64),
  valid_until timestamptz,
  reset_at timestamptz,
  check ((reset_hash is null) = (valid_until is null))
);
create table public.notes_admin_events (
  id uuid primary key default gen_random_uuid(),
  occurred_at timestamptz not null default now(),
  actor_id uuid not null,
  target_id uuid,
  action text not null check (action in ('authorize','list','open','file','issue','redeem','enroll'))
);
alter table public.notes_managed enable row level security;
alter table public.notes_admin_events enable row level security;
revoke all on public.notes_managed, public.notes_admin_events from public, anon, authenticated;
grant select, insert, update on public.notes_managed to service_role;
grant insert on public.notes_admin_events to service_role;
grant select on public.my_notebooks to service_role;

-- Spend the ticket in one transaction. Two simultaneous requests cannot both win.
create function public.notes_spend_code(p_name text, p_hash text, p_admin uuid)
returns table (account_id uuid)
language sql volatile security invoker set search_path = '' as $$
  update public.notes_managed
    set reset_hash = null, valid_until = null
    where username = p_name and reset_hash = p_hash
      and valid_until > clock_timestamp() and owner_id <> p_admin
    returning owner_id;
$$;
revoke all on function public.notes_spend_code(text,text,uuid) from public, anon, authenticated;
grant execute on function public.notes_spend_code(text,text,uuid) to service_role;
commit;
