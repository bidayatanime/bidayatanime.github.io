-- Bidayat Anime — studio backend schema (Supabase / Postgres)
-- Run once in the Supabase SQL editor.

create extension if not exists "pgcrypto";

create table if not exists public.episodes (
  id           uuid primary key default gen_random_uuid(),
  slug         text unique not null,
  title_ar     text default '',
  title_en     text default '',
  desc_ar      text default '',
  desc_en      text default '',
  series_ar    text default '',
  series_en    text default '',
  duration     text default '',
  youtube_ar   text default '',
  youtube_en   text default '',
  poster       text default '',
  thumb        text default '',
  poster_wide  text default '',
  channels     text[] default '{ar}',
  published_at date,
  is_new       boolean default false,
  featured     boolean default false,
  is_published boolean default true,
  sort_order   int default 100,
  created_at   timestamptz default now(),
  updated_at   timestamptz default now()
);

create table if not exists public.site_settings (
  id         int primary key default 1,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz default now(),
  constraint site_settings_single check (id = 1)
);

create or replace function public.touch_updated_at() returns trigger as $$
begin new.updated_at = now(); return new; end;
$$ language plpgsql;

drop trigger if exists episodes_touch on public.episodes;
create trigger episodes_touch before update on public.episodes
  for each row execute function public.touch_updated_at();

alter table public.episodes enable row level security;
alter table public.site_settings enable row level security;

-- anyone may read published episodes and the settings; only signed-in studio users write
drop policy if exists "episodes public read" on public.episodes;
create policy "episodes public read" on public.episodes for select using (is_published = true);

drop policy if exists "episodes auth read" on public.episodes;
create policy "episodes auth read" on public.episodes for select to authenticated using (true);

drop policy if exists "episodes auth write" on public.episodes;
create policy "episodes auth write" on public.episodes for all to authenticated using (true) with check (true);

drop policy if exists "settings public read" on public.site_settings;
create policy "settings public read" on public.site_settings for select using (true);

drop policy if exists "settings auth write" on public.site_settings;
create policy "settings auth write" on public.site_settings for all to authenticated using (true) with check (true);

-- artwork bucket
insert into storage.buckets (id, name, public) values ('artwork','artwork', true)
on conflict (id) do nothing;

drop policy if exists "artwork public read" on storage.objects;
create policy "artwork public read" on storage.objects for select using (bucket_id = 'artwork');

drop policy if exists "artwork auth write" on storage.objects;
create policy "artwork auth write" on storage.objects for insert to authenticated with check (bucket_id = 'artwork');

drop policy if exists "artwork auth update" on storage.objects;
create policy "artwork auth update" on storage.objects for update to authenticated using (bucket_id = 'artwork');

drop policy if exists "artwork auth delete" on storage.objects;
create policy "artwork auth delete" on storage.objects for delete to authenticated using (bucket_id = 'artwork');
