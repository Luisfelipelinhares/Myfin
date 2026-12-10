-- MyFin: suporte a recorrência mensal para receitas e despesas fixas

alter table public.transactions
  add column if not exists is_fixed boolean not null default false,
  add column if not exists end_date date,
  add column if not exists excluded_months text[] not null default '{}';

-- Sincroniza registros antigos de despesas fixas
update public.transactions
set is_fixed = true
where type = 'expense' and expense_type = 'fixed' and is_fixed = false;

-- Índice composto para consultas de lançamentos fixos e normais por mês
create index if not exists idx_transactions_user_fixed_dates
  on public.transactions (user_id, is_fixed, date, end_date);
