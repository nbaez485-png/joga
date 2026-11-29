-- JOGA media storage and user-content reports (additive; existing project)
update storage.buckets
set public = true,
    file_size_limit = 5242880,
    allowed_mime_types = array['image/jpeg','image/png','image/webp','image/gif']
where id = 'avatars';

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('joga-public-media','joga-public-media',true,8388608,array['image/jpeg','image/png','image/webp','image/gif'])
on conflict (id) do update set public=excluded.public,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;

alter table public.cosmetic_catalog
  add column if not exists asset_path text,
  add column if not exists asset_mime text;

-- Avatar uploads are confined to the authenticated user's own folder.
drop policy if exists avatars_insert_own on storage.objects;
drop policy if exists avatars_update_own on storage.objects;
drop policy if exists avatars_delete_own on storage.objects;
create policy avatars_insert_own on storage.objects for insert to authenticated
with check (
  bucket_id='avatars'
  and (storage.foldername(name))[1]=(select auth.uid())::text
  and name ~ (('^' || ((select auth.uid())::text)) || '/avatar[.](jpg|png|webp|gif)$')
);
create policy avatars_update_own on storage.objects for update to authenticated
using (
  bucket_id='avatars'
  and (storage.foldername(name))[1]=(select auth.uid())::text
  and name ~ (('^' || ((select auth.uid())::text)) || '/avatar[.](jpg|png|webp|gif)$')
)
with check (
  bucket_id='avatars'
  and (storage.foldername(name))[1]=(select auth.uid())::text
  and name ~ (('^' || ((select auth.uid())::text)) || '/avatar[.](jpg|png|webp|gif)$')
);
create policy avatars_delete_own on storage.objects for delete to authenticated
using (
  bucket_id='avatars'
  and (storage.foldername(name))[1]=(select auth.uid())::text
  and name ~ (('^' || ((select auth.uid())::text)) || '/avatar[.](jpg|png|webp|gif)$')
);

create table if not exists public.content_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references auth.users(id) on delete cascade,
  reported_user_id uuid not null references public.profiles(id) on delete cascade,
  content_type text not null check (content_type in ('profile','avatar')),
  reason text not null check (reason in ('sexual_content','nudity','harassment','violence','hate','spam','other')),
  details text null check (details is null or char_length(details) <= 500),
  status text not null default 'pending' check (status in ('pending','reviewing','resolved','dismissed')),
  created_at timestamptz not null default now(),
  unique (reporter_id,reported_user_id,content_type)
);
create index if not exists content_reports_pending_created_idx
  on public.content_reports(status,created_at desc);
create index if not exists content_reports_target_idx
  on public.content_reports(reported_user_id,created_at desc);
alter table public.content_reports enable row level security;
drop policy if exists content_reports_insert_self on public.content_reports;
drop policy if exists content_reports_read_self on public.content_reports;
create policy content_reports_insert_self on public.content_reports
  for insert to authenticated
  with check ((select auth.uid())=reporter_id and reporter_id<>reported_user_id);
create policy content_reports_read_self on public.content_reports
  for select to authenticated
  using ((select auth.uid())=reporter_id);
grant select,insert on public.content_reports to authenticated;
