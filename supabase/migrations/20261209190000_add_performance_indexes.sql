-- MyFin: índices compostos para acelerar filtros por usuário, período, categoria e orçamento

-- Acelera listagem paginada/filtrada por usuário e intervalo de datas ordenada por data e criação
create index if not exists idx_transactions_user_date_created
  on public.transactions (user_id, date desc, created_at desc);

-- Acelera contagem e atualização em lote ao renomear ou excluir categorias
create index if not exists idx_transactions_user_type_category
  on public.transactions (user_id, type, category);

-- Acelera carregamento ordenado das categorias do usuário
create index if not exists idx_categories_user_name
  on public.categories (user_id, name);

-- Acelera busca de metas mensais e resolução de herança fixa por usuário
create index if not exists idx_monthly_budgets_user_fixed_month
  on public.monthly_budgets (user_id, is_fixed, month desc);
