-- ─────────────────────────────────────────────────────────────
-- Baklava Panel · Supabase Cache Schema
-- Kullanım: Supabase Dashboard → SQL Editor → bu dosyayı yapıştır → Run
-- ─────────────────────────────────────────────────────────────

-- 1) Rakip cache tablosu
create table if not exists public.competitor_cache (
  osm_id      text primary key,
  name        text not null,
  lat         double precision,
  lng         double precision,
  region      text,                              -- şehir / mahalle (opsiyonel, ileride filter için)
  data        jsonb not null,                    -- { place: {...}, ai: {...}, status: ... }
  has_ai      boolean generated always as (data ? 'ai') stored,
  rating      double precision generated always as ((data->'place'->>'rating')::double precision) stored,
  review_count integer generated always as ((data->'place'->>'reviewCount')::integer) stored,
  updated_at  timestamptz not null default now(),
  created_at  timestamptz not null default now()
);

-- 2) Performans indeksleri
create index if not exists competitor_cache_updated_at_idx on public.competitor_cache (updated_at desc);
create index if not exists competitor_cache_region_idx on public.competitor_cache (region);
create index if not exists competitor_cache_has_ai_idx on public.competitor_cache (has_ai);
create index if not exists competitor_cache_geo_idx on public.competitor_cache (lat, lng);

-- 3) Otomatik updated_at trigger
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists trg_competitor_cache_touch on public.competitor_cache;
create trigger trg_competitor_cache_touch
  before update on public.competitor_cache
  for each row execute function public.touch_updated_at();

-- 4) Row Level Security — POC için anon read+write açık
alter table public.competitor_cache enable row level security;

drop policy if exists "anon_read"   on public.competitor_cache;
drop policy if exists "anon_insert" on public.competitor_cache;
drop policy if exists "anon_update" on public.competitor_cache;

create policy "anon_read"   on public.competitor_cache for select using (true);
create policy "anon_insert" on public.competitor_cache for insert with check (true);
create policy "anon_update" on public.competitor_cache for update using (true);
-- Not: delete kapalı bırakıldı (anon silemez) — güvenlik için.

-- 5) (Opsiyonel) Eski cache'leri temizleyen view — 30 günden eski olanlar
create or replace view public.competitor_cache_stale as
  select * from public.competitor_cache
  where updated_at < now() - interval '30 days';
