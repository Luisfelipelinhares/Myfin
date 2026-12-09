-- MyFin: tabela de categorias personalizadas e RLS

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null check (char_length(btrim(name)) > 0),
  type text not null check (type in ('income', 'expense')),
  icon text not null default 'Tag',
  color text not null default '#059669',
  created_at timestamptz not null default now()
);

-- Impede nomes duplicados (case-insensitive) por usuário e tipo
create unique index if not exists idx_categories_user_type_name
  on public.categories (user_id, type, lower(btrim(name)));

create index if not exists idx_categories_user_id
  on public.categories (user_id);

-- Row Level Security (RLS)
alter table public.categories enable row level security;

drop policy if exists "Usuário vê próprias categorias" on public.categories;
create policy "Usuário vê próprias categorias"
  on public.categories for select
  using (auth.uid() = user_id);

drop policy if exists "Usuário cria próprias categorias" on public.categories;
create policy "Usuário cria próprias categorias"
  on public.categories for insert
  with check (auth.uid() = user_id);

drop policy if exists "Usuário edita próprias categorias" on public.categories;
create policy "Usuário edita próprias categorias"
  on public.categories for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Usuário exclui próprias categorias" on public.categories;
create policy "Usuário exclui próprias categorias"
  on public.categories for delete
  using (auth.uid() = user_id);

grant select, insert, update, delete on public.categories to authenticated;
