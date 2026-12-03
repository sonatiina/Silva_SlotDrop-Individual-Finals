create table public.listings (
 id text primary key, studio text not null, name text not null,
 category text not null, location text not null,
 price_php integer not null check (price_php >= 0),
 duration_minutes integer not null check (duration_minutes > 0),
 seats_remaining integer not null check (seats_remaining >= 0)
);
create table public.orders (
 id bigint generated always as identity primary key,
 created_at timestamptz not null default now()
);
create table public.order_items (
 order_id bigint references public.orders(id),
 listing_id text references public.listings(id),
 quantity integer not null check (quantity > 0),
 primary key (order_id, listing_id)
);
alter table public.listings enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
revoke all on public.listings, public.orders, public.order_items from public, anon, authenticated;
grant select on public.listings to anon, authenticated;
create policy "Read workshop listings" on public.listings
 for select to anon, authenticated using (true);
