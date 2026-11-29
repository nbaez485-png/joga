drop policy if exists avatars_insert_own on storage.objects;
drop policy if exists avatars_update_own on storage.objects;
drop policy if exists avatars_delete_own on storage.objects;
create policy avatars_insert_own on storage.objects for insert to authenticated
with check (
  bucket_id='avatars'
  and (storage.foldername(name))[1]=(select auth.uid())::text
  and name ~ (('^' || ((select auth.uid())::text)) || '/avatar(-[0-9]+)?[.](jpg|png|webp|gif)$')
);
create policy avatars_update_own on storage.objects for update to authenticated
using (
  bucket_id='avatars'
  and (storage.foldername(name))[1]=(select auth.uid())::text
  and name ~ (('^' || ((select auth.uid())::text)) || '/avatar(-[0-9]+)?[.](jpg|png|webp|gif)$')
)
with check (
  bucket_id='avatars'
  and (storage.foldername(name))[1]=(select auth.uid())::text
  and name ~ (('^' || ((select auth.uid())::text)) || '/avatar(-[0-9]+)?[.](jpg|png|webp|gif)$')
);
create policy avatars_delete_own on storage.objects for delete to authenticated
using (
  bucket_id='avatars'
  and (storage.foldername(name))[1]=(select auth.uid())::text
  and name ~ (('^' || ((select auth.uid())::text)) || '/avatar(-[0-9]+)?[.](jpg|png|webp|gif)$')
);