-- MyFin: estrutura do banco, integridade e RLS
-- Execute este arquivo completo no SQL Editor do Supabase.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Tabelas
-- ---------------------------------------------------------------------------

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text,
  created_at timestamptz not null default now()
);

create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  description text not null check (char_length(btrim(description)) > 0),
  amount numeric(12, 2) not null check (amount > 0),
  type text not null check (type in ('income', 'expense')),
  category text not null check (char_length(btrim(category)) > 0),
  expense_type text check (expense_type in ('fixed', 'variable')),
  date date not null default current_date,
  created_at timestamptz not null default now(),

  constraint transactions_expense_type_check check (
    (type = 'expense' and expense_type in ('fixed', 'variable'))
    or
    (type = 'income' and expense_type is null)
  )
);

create index if not exists transactions_user_date_idx
  on public.transactions (user_id, date desc);

-- ---------------------------------------------------------------------------
-- Perfil automático para cada usuário recém-cadastrado
-- ---------------------------------------------------------------------------

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, name)
  values (
    new.id,
    coalesce(
      nullif(btrim(new.raw_user_meta_data ->> 'name'), ''),
      nullif(split_part(new.email, '@', 1), ''),
      'Usuário'
    )
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Row Level Security (RLS)
-- ---------------------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.transactions enable row level security;

drop policy if exists "Perfis: visualizar o próprio perfil" on public.profiles;
create policy "Perfis: visualizar o próprio perfil"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Perfis: inserir o próprio perfil" on public.profiles;
create policy "Perfis: inserir o próprio perfil"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Perfis: atualizar o próprio perfil" on public.profiles;
create policy "Perfis: atualizar o próprio perfil"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

drop policy if exists "Movimentações: visualizar as próprias" on public.transactions;
create policy "Movimentações: visualizar as próprias"
  on public.transactions for select
  using (auth.uid() = user_id);

drop policy if exists "Movimentações: inserir as próprias" on public.transactions;
create policy "Movimentações: inserir as próprias"
  on public.transactions for insert
  with check (auth.uid() = user_id);

drop policy if exists "Movimentações: atualizar as próprias" on public.transactions;
create policy "Movimentações: atualizar as próprias"
  on public.transactions for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Movimentações: excluir as próprias" on public.transactions;
create policy "Movimentações: excluir as próprias"
  on public.transactions for delete
  using (auth.uid() = user_id);

grant usage on schema public to authenticated;
grant select, insert, update, delete on public.profiles to authenticated;
grant select, insert, update, delete on public.transactions to authenticated;
