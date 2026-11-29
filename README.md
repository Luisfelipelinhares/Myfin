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
- **Supabase Auth:** autenticação e gerenciamento de usuários.
- **Supabase Database:** armazenamento dos dados financeiros.
- **Row Level Security (RLS):** proteção dos dados individuais dos usuários.

---

## ✨ Funcionalidades

- [ ] Cadastro e autenticação de usuários.
- [ ] Dashboard com resumo financeiro.
- [ ] Cadastro, edição e exclusão de receitas.
- [ ] Cadastro, edição e exclusão de despesas.
- [ ] Separação entre despesas fixas e variáveis.
- [ ] Visualização do saldo disponível.
- [ ] Gráficos dinâmicos de receitas e despesas.
- [ ] Filtros de movimentações por mês.
- [ ] Relatórios financeiros por categoria.
- [ ] Página de perfil e configurações pessoais.
- [ ] Proteção dos dados de cada usuário.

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
│   │   ├── minha-conta/
│   │   ├── layout.js
│   │   └── page.js
│   ├── components/
│   │   ├── dashboard/
│   │   ├── charts/
│   │   ├── transactions/
│   │   └── layout/
│   ├── lib/
│   │   └── supabase/
│   └── actions/
├── .env.local
├── .env.example
├── .gitignore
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

Crie um arquivo `.env.local` na raiz do projeto:

```env
NEXT_PUBLIC_SUPABASE_URL=sua_url_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_publica
```

Preencha os valores com as credenciais do seu projeto Supabase.

### 5. Execute o projeto

```bash
npm run dev
```

A aplicação estará disponível em:

```text
http://localhost:3000
```

---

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
