# Receitas 13 a 21 aplicadas no MyFin

Fonte consultada: https://escritos.fabricio10.chatgpt.site/ensino/#web

| Receita | Assunto | Aplicação no projeto | Arquivo(s) |
| --- | --- | --- | --- |
| 13 | Aplicação e páginas | Rotas criadas pela estrutura `src/app/**/page.js` | `src/app/page.js`, `src/app/login/page.js`, `src/app/dashboard/page.js` |
| 14 | Páginas e componentes | Interfaces divididas em componentes reutilizáveis com props | `src/components/layout/PageHeader.jsx`, `src/components/dashboard/StatCard.jsx`, `src/components/transactions/TransactionForm.jsx` |
| 15 | Layouts e links | `RootLayout`, metadata global, navegação com `Link` e layout lateral | `src/app/layout.js`, `src/components/layout/Navbar.jsx` |
| 16 | Data fetching I | Páginas `async` buscando dados no Supabase no servidor; `searchParams` para o mês | `src/lib/data.js`, `src/app/dashboard/page.js` |
| 17 | Formulário de pesquisa | `<Form action="/dashboard">` envia `?month=YYYY-MM` como na pesquisa da receita | `DashboardClient.jsx`, `TransactionsManager.jsx`, `ReportsClient.jsx` |
| 18 | Data fetching e Client Components | `use client`, `useState`, `useMemo`; lista e gráficos são redesenhados sem reload | `src/components/dashboard/DashboardClient.jsx` |
| 19 | Implementação de API | Endpoint próprio `GET /api/transactions`, protegido e com JSON | `src/app/api/transactions/route.js` |
| 20 | Server Actions | `use server` para auth, perfil e CRUD completo | `src/actions/auth.js`, `src/actions/transactions.js` |
| 21 | Rotas dinâmicas e SSG/ISR | `/relatorios/[mes]` com `params` e `loading.js`; `/estudo/[receita]` com `generateStaticParams` e `revalidate` | `src/app/relatorios/[mes]/`, `src/app/estudo/[receita]/` |

## Observação importante sobre SSG

Dados financeiros são privados. Portanto, as rotas de dashboard, movimentações e relatórios usam `dynamic = "force-dynamic"` e não devem ser pré-renderizadas.

A geração estática foi demonstrada em `/estudo/[receita]`, que contém apenas conteúdo público sobre as receitas. Lá também aparece `revalidate = 86400` (ISR).

## Verificação rápida no navegador

```text
/                         → landing pública
/login e /cadastro        → autenticação com Server Actions
/dashboard                → restrito, saldo/totais e gráficos
/movimentacoes            → restrito, CRUD completo
/relatorios               → restrito, gráficos e links dinâmicos
/relatorios/2026-11       → rota dinâmica privada
/minha-conta              → página personalizada restrita
/api/transactions         → API própria (JSON, exige login)
/estudo/receita-13 ... 21 → páginas estáticas com SSG/ISR
```
