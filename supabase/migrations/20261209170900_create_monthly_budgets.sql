-- MyFin: tabela de limite/meta mensal de gastos com suporte a valor fixo herdado

create table if not exists public.monthly_budgets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  month text not null check (month ~ '^\d{4}-\d{2}$'),
  amount numeric(12, 2) not null check (amount >= 0),
  is_fixed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint monthly_budgets_user_month_unique unique (user_id, month)
);

create index if not exists idx_monthly_budgets_user_month
  on public.monthly_budgets (user_id, month desc);

-- Row Level Security (RLS)
alter table public.monthly_budgets enable row level security;

drop policy if exists "Orçamento: visualizar os próprios" on public.monthly_budgets;
create policy "Orçamento: visualizar os próprios"
  on public.monthly_budgets for select
  using (auth.uid() = user_id);

drop policy if exists "Orçamento: inserir os próprios" on public.monthly_budgets;
create policy "Orçamento: inserir os próprios"
  on public.monthly_budgets for insert
  with check (auth.uid() = user_id);

drop policy if exists "Orçamento: atualizar os próprios" on public.monthly_budgets;
create policy "Orçamento: atualizar os próprios"
  on public.monthly_budgets for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Orçamento: excluir os próprios" on public.monthly_budgets;
create policy "Orçamento: excluir os próprios"
  on public.monthly_budgets for delete
  using (auth.uid() = user_id);

grant select, insert, update, delete on public.monthly_budgets to authenticated;
