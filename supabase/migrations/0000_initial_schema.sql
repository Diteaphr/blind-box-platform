-- Phase 2: 初始 Schema（可先作為 Supabase Migration 骨架）
-- 注意：目前僅建立表與外鍵 + 基本 index；RLS 政策會在 Phase 2/7 補齊細節。

create extension if not exists "uuid-ossp";

-- Brands
create table if not exists public.brands (
  id text primary key,
  name text not null,
  display_name text,
  created_at timestamptz not null default now()
);

-- Series
create table if not exists public.series (
  id text primary key,
  brand_id text not null references public.brands (id) on delete cascade,
  name text not null,
  cover_image_url text,
  created_at timestamptz not null default now()
);
create index if not exists series_brand_id_idx on public.series (brand_id);

-- Items
create table if not exists public.items (
  id text primary key,
  series_id text not null references public.series (id) on delete cascade,
  name text not null,
  image_url text,
  official_price integer,
  rarity text,
  created_at timestamptz not null default now()
);
create index if not exists items_series_id_idx on public.items (series_id);

-- MarketPrice (time series)
create table if not exists public.market_prices (
  id uuid primary key default uuid_generate_v4(),
  item_id text not null references public.items (id) on delete cascade,
  price integer not null,
  source text,
  captured_at timestamptz not null default now()
);
create index if not exists market_prices_item_id_captured_at_idx
  on public.market_prices (item_id, captured_at desc);

-- UserInventory
create table if not exists public.user_inventory (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null,
  item_id text not null references public.items (id) on delete cascade,
  status text not null check (status in ('owned', 'wanted')),
  note text,
  created_at timestamptz not null default now(),
  unique (user_id, item_id, status)
);
create index if not exists user_inventory_user_id_idx on public.user_inventory (user_id);

-- RLS: 開啟但先用最小骨架（後續補 policy）
alter table public.brands enable row level security;
alter table public.series enable row level security;
alter table public.items enable row level security;
alter table public.market_prices enable row level security;
alter table public.user_inventory enable row level security;

-- Public read: 圖鑑/行情不強制登入（匿名可讀）
do $$ begin
  create policy "brands_public_read"
    on public.brands for select
    using (true);
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "series_public_read"
    on public.series for select
    using (true);
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "items_public_read"
    on public.items for select
    using (true);
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "market_prices_public_read"
    on public.market_prices for select
    using (true);
exception when duplicate_object then null; end $$;

-- User inventory: 僅本人可讀寫
do $$ begin
  create policy "user_inventory_read_own"
    on public.user_inventory for select
    using (auth.uid() = user_id);
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "user_inventory_insert_own"
    on public.user_inventory for insert
    with check (auth.uid() = user_id);
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "user_inventory_update_own"
    on public.user_inventory for update
    using (auth.uid() = user_id)
    with check (auth.uid() = user_id);
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "user_inventory_delete_own"
    on public.user_inventory for delete
    using (auth.uid() = user_id);
exception when duplicate_object then null; end $$;

