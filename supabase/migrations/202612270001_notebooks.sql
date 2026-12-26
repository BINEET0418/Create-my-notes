-- Run once in a dedicated project. No shared notebook or public file reads.
begin;
create table public.my_notebooks (
  owner_id uuid primary key references auth.users(id) on delete cascade,
  revision bigint not null check (revision > 0),
  salt text not null check (length(salt) = 24),
  iv text not null check (length(iv) = 16),
  ciphertext text not null check (length(ciphertext) between 24 and 8388608)
);
alter table public.my_notebooks enable row level security;
revoke all on public.my_notebooks from public, anon, authenticated;
grant select, insert on public.my_notebooks to authenticated;
grant update (revision, iv, ciphertext) on public.my_notebooks to authenticated;
create policy own_notebook_read on public.my_notebooks for select to authenticated
  using ((select auth.uid()) = owner_id);
create policy own_notebook_insert on public.my_notebooks for insert to authenticated
  with check ((select auth.uid()) = owner_id and revision = 1);
create policy own_notebook_update on public.my_notebooks for update to authenticated
  using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);

insert into storage.buckets(id, name, public, file_size_limit, allowed_mime_types)
values ('my-notes-files','my-notes-files',false,20971548,array['application/octet-stream']);
create policy own_attachments_read on storage.objects for select to authenticated
  using (bucket_id='my-notes-files' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy own_attachments_add on storage.objects for insert to authenticated
  with check (bucket_id='my-notes-files' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy own_attachments_remove on storage.objects for delete to authenticated
  using (bucket_id='my-notes-files' and (storage.foldername(name))[1] = (select auth.uid())::text);
commit;
