-- Archives de l'ESP : à coller dans Supabase > SQL Editor > Run
-- Si les étudiants n'ont pas une adresse en @esp.mr, remplace "@esp.mr" aux 3 endroits ci-dessous
-- (et ALLOWED_DOMAIN dans index.html).

-- 1. Table des documents (lisible par tous, modifiable seulement par les étudiants ESP)
create table if not exists public.documents (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  course      text not null check (char_length(course) between 3 and 40),   -- ex. s1-he11, s2-irt22
  category    text not null check (category in ('cours','td','tp','devoirs','examens')),
  title       text not null check (char_length(title) between 3 and 140),
  year        text not null check (char_length(year) between 4 and 15),
  author_name text check (char_length(author_name) <= 60),
  author_id   uuid not null default auth.uid(),
  file_path   text not null,
  file_name   text not null,
  file_size   bigint not null check (file_size > 0 and file_size <= 26214400),
  hidden      boolean not null default false
);

create index if not exists documents_course_category_idx on public.documents (course, category);

alter table public.documents enable row level security;

create policy "lecture publique" on public.documents
  for select to anon, authenticated
  using (hidden = false);

create policy "ajout par les etudiants ESP" on public.documents
  for insert to authenticated
  with check (
    lower(auth.jwt() ->> 'email') like '%@esp.mr'
    and author_id = auth.uid()
    and hidden = false
  );

create policy "suppression de ses propres documents" on public.documents
  for delete to authenticated
  using (author_id = auth.uid());

-- 2. Stockage des fichiers (25 Mo maximum, formats courants seulement)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'documents', 'documents', true, 26214400,
  array[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/zip',
    'application/x-zip-compressed',
    'text/plain',
    'image/png',
    'image/jpeg'
  ]
)
on conflict (id) do nothing;

-- Chaque étudiant écrit uniquement dans son propre dossier (nom du dossier = son identifiant)
create policy "envoi de fichiers par les etudiants ESP" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'documents'
    and (storage.foldername(name))[1] = auth.uid()::text
    and lower(auth.jwt() ->> 'email') like '%@esp.mr'
  );

create policy "lecture de ses propres fichiers" on storage.objects
  for select to authenticated
  using (bucket_id = 'documents' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "suppression de ses propres fichiers" on storage.objects
  for delete to authenticated
  using (bucket_id = 'documents' and (storage.foldername(name))[1] = auth.uid()::text);

-- 3. Limite anti-abus : 20 documents par étudiant et par 24 h
create or replace function public.limite_envois()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.documents
      where author_id = new.author_id and created_at > now() - interval '24 hours') >= 20 then
    raise exception 'Limite atteinte : 20 documents par jour.';
  end if;
  return new;
end $$;

drop trigger if exists limite_envois_trg on public.documents;
create trigger limite_envois_trg before insert on public.documents
  for each row execute function public.limite_envois();

-- 4. FACULTATIF (recommandé quand tout fonctionne) : refuser la création de comptes hors @esp.mr
-- Décommente ce bloc seulement après avoir vérifié qu'un étudiant ESP peut se connecter.
-- create or replace function public.refuser_hors_esp()
-- returns trigger language plpgsql security definer set search_path = public as $$
-- begin
--   if lower(new.email) not like '%@esp.mr' then
--     raise exception 'Seules les adresses @esp.mr sont acceptées.';
--   end if;
--   return new;
-- end $$;
-- drop trigger if exists refuser_hors_esp_trg on auth.users;
-- create trigger refuser_hors_esp_trg before insert on auth.users
--   for each row execute function public.refuser_hors_esp();
