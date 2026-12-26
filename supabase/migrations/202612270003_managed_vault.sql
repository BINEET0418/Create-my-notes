-- Only for a new dedicated managed-account deployment. No credentials in this script.
begin;
create schema if not exists notes_private;
revoke all on schema notes_private from public, anon, authenticated;
create table notes_private.site_owner (
  singleton boolean primary key default true check(singleton),
  owner_id uuid not null unique references auth.users(id) on delete cascade
);
revoke all on notes_private.site_owner from public, anon, authenticated;
alter table notes_private.site_owner enable row level security;

-- Generate the key inside the database. Never display its value in SQL Editor.
do $$
begin
  perform vault.create_secret(encode(extensions.gen_random_bytes(32),'base64'),
    'my_notes_wrapping_key_v1','Master key for managed notebooks. Preserve while any notebooks exist.');
end;
$$;

-- No client may call either function. The server checks the exact user UUID
-- from Supabase Auth before allowing any administrator operation.
create function public.notes_owner_id()
returns uuid language sql stable security definer set search_path = '' as $$
  select owner_id from notes_private.site_owner where singleton;
$$;
create function public.notes_vault_key()
returns text language sql stable security definer set search_path = '' as $$
  select decrypted_secret from vault.decrypted_secrets where name='my_notes_wrapping_key_v1';
$$;
revoke all on function public.notes_owner_id(), public.notes_vault_key() from public, anon, authenticated;
grant execute on function public.notes_owner_id(), public.notes_vault_key() to service_role;
commit;
