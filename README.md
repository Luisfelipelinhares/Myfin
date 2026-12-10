# 💰 MyFin

### Suas finanças, do seu jeito.

O **MyFin** é um sistema web de controle financeiro pessoal desenvolvido para facilitar a organização e o acompanhamento das finanças. A plataforma permite registrar receitas e despesas, acompanhar o saldo e visualizar gráficos com informações financeiras de maneira simples e intuitiva.

O projeto está sendo desenvolvido como parte de uma atividade acadêmica, utilizando tecnologias modernas do ecossistema JavaScript.

---

## 🚀 Tecnologias utilizadas

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=000)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-22B5BF?style=for-the-badge&logo=react&logoColor=white)
![Lucide](https://img.shields.io/badge/Lucide_React-F56565?style=for-the-badge&logo=lucide&logoColor=white)

### Ferramentas e serviços

- **Next.js Server Actions:** operações e comunicação com o servidor.
- **Framer Motion & date-fns:** micro-interações, números animados e manipulação de datas/recorrência.
- **Supabase Auth:** autenticação e gerenciamento de usuários.
- **Supabase Database:** armazenamento dos dados financeiros.
- **Row Level Security (RLS):** proteção dos dados individuais dos usuários.

---

## ✨ Funcionalidades

- [x] Cadastro e autenticação de usuários.
- [x] Dashboard com resumo financeiro.
- [x] Cadastro, edição e exclusão de receitas.
- [x] Cadastro, edição e exclusão de despesas.
- [x] Separação entre despesas fixas e variáveis.
- [x] Visualização do saldo disponível.
- [x] Gráficos dinâmicos de receitas e despesas.
- [x] Filtros de movimentações por mês e por categoria, com troca instantânea e cache em memória.
- [x] Lançamentos fixos recorrentes (receitas e despesas), com exclusão pontual ou encerramento de recorrência.
- [x] Meta mensal de gastos dinâmica por mês, com opção de valor fixo herdado pelos meses futuros.
- [x] Categorias personalizadas por usuário (nome, ícone e cor), com criação rápida no formulário e em Minha Conta.
- [x] Relatórios financeiros por categoria e rota dinâmica mensal (`/relatorios/[mes]`).
- [x] Alternância entre Modo Claro e Modo Escuro (Obsidian + Verde Esmeralda) com persistência.
- [x] Página de perfil e configurações pessoais.
- [x] Proteção dos dados de cada usuário (middleware + RLS).

> A marcação acima refere-se ao código implementado. Para funcionar de ponta a ponta, preencha `.env.local` e aplique as migrations de `supabase/migrations/`.

---

## 📊 Dashboard

O dashboard será a página principal do sistema, apresentando uma visão geral da situação financeira do usuário.

Entre as informações disponíveis estarão:

- Saldo total.
- Total de receitas.
- Total de despesas.
- Despesas fixas e variáveis.
- Gráficos de movimentações financeiras.
- Filtro por período.

---

## 🗂️ Estrutura do projeto

```text
myfin/
├── public/
├── src/
│   ├── app/
│   │   ├── login/
│   │   ├── cadastro/
│   │   ├── dashboard/
│   │   ├── movimentacoes/
│   │   ├── relatorios/
│   │   │   └── [mes]/
│   │   ├── api/
│   │   │   └── transactions/
│   │   ├── minha-conta/
│   │   ├── layout.js
│   │   └── page.js
│   ├── components/
│   │   ├── categories/
│   │   ├── dashboard/
│   │   ├── charts/
│   │   ├── transactions/
│   │   ├── ui/
│   │   └── layout/
│   ├── lib/
│   │   ├── supabase/
│   │   ├── data.js
│   │   ├── finance.js
│   │   └── useMonthTransactions.js
│   └── actions/
├── scripts/
│   └── db-migrate.mjs
├── supabase/
│   └── migrations/
│       ├── 20261207164300_initial_schema.sql
│       ├── 20261208162400_create_categories.sql
│       ├── 20261209170900_create_monthly_budgets.sql
│       ├── 20261209190000_add_performance_indexes.sql
│       └── 20261210000000_add_recurring_transactions.sql
├── .env.local
├── .env.example
├── .env.production.example
├── .gitignore
├── PROMPTS.md
└── package.json
```

---

## ⚙️ Instalação e execução

### Pré-requisitos

- Node.js
- npm
- Conta no Supabase

### 1. Clone o repositório

```bash
git clone URL_DO_REPOSITORIO
```

### 2. Entre na pasta do projeto

```bash
cd myfin
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Configure as variáveis de ambiente

No PowerShell, na raiz do projeto:

```powershell
Copy-Item .env.example .env.local
notepad .env.local
```

Preencha com os valores do seu projeto Supabase (Project Settings → API):

```env
NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJETO.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_publica_anon
```

> Use somente a chave **anon/public** no front-end. Nunca coloque a `service_role` no `.env.local`.

### 5. Execute as migrations do banco (tabelas e políticas RLS)

As migrations ficam em `supabase/migrations/` e criam `profiles`, `transactions` (com suporte a recorrência), `categories`, `monthly_budgets`, índices compostos, trigger de perfil e políticas **RLS**.

Você pode aplicá-las no terminal usando os scripts do `package.json`:

- **Projeto vinculado (`supabase link`):**
  ```bash
  npm run db:login
  npm run db:link
  npm run db:push
  ```
- **Ambiente específico (`.env.<ambiente>`, ex.: `.env.production` ou `.env.staging`):**
  Crie o arquivo a partir do modelo e preencha `SUPABASE_DB_URL` com a connection string do banco (Project Settings → Database → Connection string → Session pooler, porta `5432`):
  ```powershell
  Copy-Item .env.production.example .env.production
  notepad .env.production
  ```
  Depois execute:
  ```bash
  npm run db:push:dry -- --env production
  npm run db:push -- --env production
  ```
- **Stack local (Docker / `supabase start`):**
  ```bash
  npm run db:push -- --env local
  ```

### 6. Execute o projeto

```bash
npm run dev
```

A aplicação estará disponível em:

```text
http://localhost:3000
```

---

## 🧪 Comandos úteis no PowerShell

```powershell
# instalar dependências
npm install

# iniciar em modo desenvolvimento
npm run dev

# verificar se o projeto compila
npm run build

# iniciar a versão de produção (após o build)
npm run start

# verificar status das migrations
npm run db:status -- --env production

# simular e aplicar migrations
npm run db:push:dry -- --env production
npm run db:push -- --env production
```

Acesse `http://localhost:3000`.

## 🔐 Segurança

O MyFin utiliza autenticação e políticas de segurança para garantir que cada usuário tenha acesso somente aos próprios dados financeiros.

As operações de criação, leitura, atualização e exclusão devem respeitar as políticas de **Row Level Security (RLS)** configuradas no Supabase.

As credenciais privadas nunca devem ser versionadas no Git.

---



## 🎯 Objetivo acadêmico

O projeto tem como objetivo aplicar, na prática, conceitos de desenvolvimento web com JavaScript, componentes React, gerenciamento de dados, autenticação, operações CRUD, integração com banco de dados e comunicação entre cliente e servidor.

---

## 👨‍💻 Desenvolvedores

**Luis Felipe Linhares Pereira**

**José Samuel Silva Lima**

**Renan Medeiros Nogueira**

Bacharelado em Sistemas de Informação — UFRN / CERES.

---
