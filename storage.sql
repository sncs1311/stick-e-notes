-- Run once in the Supabase SQL Editor: private-by-folder image storage.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('board-images', 'board-images', true, 5242880, array['image/webp','image/png','image/jpeg','image/gif'])
on conflict (id) do nothing;

create policy "upload own images" on storage.objects for insert to authenticated
  with check (bucket_id = 'board-images' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "delete own images" on storage.objects for delete to authenticated
  using (bucket_id = 'board-images' and (storage.foldername(name))[1] = auth.uid()::text);