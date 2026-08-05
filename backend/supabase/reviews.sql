create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 80),
  location text check (char_length(location) <= 100),
  rating smallint not null check (rating between 1 and 5),
  message text not null check (char_length(message) between 10 and 1000),
  created_at timestamptz not null default now()
);

create index if not exists reviews_created_at_idx on public.reviews (created_at desc);
