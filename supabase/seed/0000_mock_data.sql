-- Mock seed data for local testing / Supabase SQL editor.
-- Safe to re-run (ON CONFLICT DO NOTHING).

insert into public.brands (id, name, display_name)
values ('pop-mart', 'POP MART', '泡泡瑪特')
on conflict (id) do nothing;

insert into public.series (id, brand_id, name, cover_image_url)
values
  ('labubu', 'pop-mart', 'LABUBU', '/mock/series/labubu.svg'),
  ('dimoo', 'pop-mart', 'DIMOO', '/mock/series/dimoo.svg'),
  ('molly', 'pop-mart', 'MOLLY', '/mock/series/molly.svg'),
  ('crybaby', 'pop-mart', 'CRYBABY', '/mock/series/crybaby.svg'),
  ('pucky', 'pop-mart', 'PUCKY', '/mock/series/pucky.svg')
on conflict (id) do nothing;

insert into public.items (id, series_id, name, image_url, official_price, rarity)
values
  ('labubu-001', 'labubu', 'LABUBU - Classic', '/mock/items/labubu-001.svg', 330, 'regular'),
  ('labubu-002', 'labubu', 'LABUBU - Hidden', '/mock/items/labubu-002.svg', 330, 'hidden'),
  ('dimoo-001', 'dimoo', 'DIMOO - Dream', '/mock/items/dimoo-001.svg', 330, 'regular'),
  ('molly-001', 'molly', 'MOLLY - Pop', '/mock/items/molly-001.svg', 330, 'regular'),
  ('crybaby-001', 'crybaby', 'CRYBABY - Tears', '/mock/items/crybaby-001.svg', 330, 'regular')
on conflict (id) do nothing;

-- Create 30-day price series for each item (simple synthetic data).
insert into public.market_prices (item_id, price, source, captured_at)
select
  i.id as item_id,
  (i.official_price + (random() * 220)::int - 60) as price,
  'mock' as source,
  (now() - (g.i || ' days')::interval) as captured_at
from public.items i
cross join generate_series(0, 29) as g(i);

