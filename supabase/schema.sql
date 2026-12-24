-- Trades table
create table if not exists public.trades (
  id uuid primary key default gen_random_uuid(),
  trade_date date not null,
  pnl numeric(12,2) not null,
  note text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists trades_trade_date_idx on public.trades (trade_date);

-- Auto-update updated_at
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trades_set_updated_at on public.trades;
create trigger trades_set_updated_at
before update on public.trades
for each row execute function public.set_updated_at();

-- RLS: since auth is hardcoded & API uses service role key from server,
-- we disable public access entirely. Only server (service_role) can read/write.
alter table public.trades enable row level security;

-- No policies = no anon access. Server uses service_role key to bypass RLS.