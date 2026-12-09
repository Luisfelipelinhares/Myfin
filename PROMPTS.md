# Registro de Prompts — MyFin

Registro dos principais prompts utilizados no desenvolvimento do projeto acadêmico **MyFin (Sistema de Controle Financeiro Pessoal)**.

---

## 1. Análise das receitas didáticas (Receitas 13 a 21)

**Prompt:**
> `https://escritos.fabricio10.chatgpt.site/ensino/web/receita-13/` até a `https://escritos.fabricio10.chatgpt.site/ensino/web/receita-21/`
>
> analize as receitas didáticas.

**O que foi feito:** Leitura e análise das 9 receitas de Next.js (App Router, páginas, componentes, layouts, links, data fetching no servidor, `<Form>`, Client Components com `useState`, API Routes, Server Actions e rotas dinâmicas/SSG), destacando a progressão didática, pontos fortes e oportunidades de melhoria.

---

## 2. Definição de escopo, arquitetura e requisitos do projeto

**Prompt:**
> Projeto acadêmico — Sistema de Controle Financeiro Pessoal
>
> Quero desenvolver um sistema web de controle financeiro pessoal utilizando JavaScript, como projeto acadêmico.
>
> 1. Contexto do projeto
>
> O projeto precisa atender aos seguintes requisitos definidos pelo professor:
>
> - Utilizar todos os assuntos estudados nas Receitas 13 a 21.
> - Utilizar um banco de dados, como Supabase.
> - Desenvolver uma API própria ou utilizar Server Actions (Receitas 19 ou 20).
> - Implementar pelo menos uma operação CRUD completa.
> - Implementar autenticação.
> - Implementar pelo menos uma funcionalidade ou página personalizada e restrita ao usuário autenticado.
>
> 2. Objetivo do sistema
>
> Desenvolver uma aplicação web que permita ao usuário controlar suas finanças pessoais, registrando receitas, despesas fixas e despesas variáveis.
>
> O sistema deverá apresentar informações financeiras organizadas, gráficos dinâmicos e um dashboard personalizado.
>
> 3. Funcionalidades
>
> Dashboard
>
> - Exibir saldo atual.
> - Exibir total de receitas.
> - Exibir total de despesas fixas.
> - Exibir total de despesas variáveis.
> - Apresentar gráficos financeiros.
> - Permitir filtrar informações por mês.
>
> Receitas
>
> - Cadastrar receitas.
> - Editar receitas.
> - Excluir receitas.
> - Consultar histórico de receitas.
> - Categorizar receitas.
>
> Despesas
>
> - Cadastrar despesas fixas.
> - Cadastrar despesas variáveis.
> - Editar e excluir despesas.
> - Categorizar despesas.
> - Registrar data e descrição.
>
> IMPORTANTE: despesas fixas serão cadastradas manualmente. Não haverá geração automática de lançamentos mensais.
>
> Gráficos
>
> - Gráfico de receitas versus despesas.
> - Gráfico de despesas por categoria.
> - Atualização dinâmica dos gráficos quando os valores forem alterados.
> - Atualização imediata na interface, sem precisar recarregar a página.
> - Persistência das alterações no banco de dados.
>
> Autenticação e personalização
>
> - Cadastro de usuários.
> - Login e logout.
> - Proteção das páginas privadas.
> - Cada usuário poderá visualizar e modificar somente seus próprios dados.
> - Implementar políticas RLS no Supabase.
>
> 4. Tecnologias definidas
>
> - JavaScript.
> - Next.js.
> - React.
> - Tailwind CSS.
> - Supabase (PostgreSQL e autenticação).
> - Recharts.
> - Lucide React.
> - Server Actions do Next.js.
>
> 5. Modelagem inicial do banco
>
> Tabela profiles:
>
> - id (UUID, associado ao usuário autenticado).
> - name (TEXT).
> - created_at (TIMESTAMP).
>
> Tabela transactions:
>
> - id (UUID).
> - user_id (UUID).
> - description (TEXT).
> - amount (NUMERIC).
> - type (TEXT: income ou expense).
> - category (TEXT).
> - expense_type (TEXT: fixed ou variable).
> - date (DATE).
> - created_at (TIMESTAMP).
>
> O campo expense_type será utilizado somente para despesas.
>
> Implementar integridade dos dados e políticas de segurança RLS.
>
> 6. Estrutura inicial de pastas
>
> finantrack/
>
> - public/
> - src/
>   - app/
>     - login/
>     - cadastro/
>     - dashboard/
>     - movimentacoes/
>     - relatorios/
>     - minha-conta/
>     - layout.js
>     - page.js
>   - components/
>     - dashboard/
>     - charts/
>     - transactions/
>     - layout/
>   - lib/
>     - supabase/
>       - client.js
>       - server.js
>   - actions/
>     - transactions.js
> - .env.local
> - .env.example
> - package.json
>
> 7. Forma de trabalho
>
> Quero que você atue como meu orientador técnico durante o desenvolvimento.
>
> Siga estas regras:
>
> 1. Desenvolva o projeto por etapas.
> 2. Não avance para a próxima etapa sem verificar se a anterior funcionou.
> 3. Forneça códigos completos, indicando exatamente o caminho de cada arquivo.
> 4. Explique os comandos que devo executar no PowerShell do Windows.
> 5. Evite soluções excessivamente complexas.
> 6. Priorize um projeto simples, funcional, organizado e com aparência profissional.
> 7. Não invente arquivos ou estruturas que ainda não foram criados.
> 8. Quando houver erros, ajude a identificar a causa antes de propor alterações.
> 9. Considere que o prazo acadêmico é curto e priorize o MVP.
> 10. Garanta que todos os requisitos do professor sejam atendidos.
>
> 8. Primeira etapa
>
> Comece pela criação e configuração do projeto Next.js, instalação das dependências e organização inicial das pastas.
>
> Depois, siga para a configuração do Supabase, autenticação, CRUD, dashboard e gráficos.
>
> IMPORTANTE: ainda precisamos conferir os conteúdos específicos das Receitas 13 a 21. Quando eu enviar esses materiais, analise-os e identifique como cada assunto será aplicado no projeto.
>
> Quero desenvolver tudo passo a passo, entendendo o que estou fazendo, e não apenas copiar códigos.

**O que foi feito:** Mapeamento de como cada assunto das Receitas 13 a 21 seria aplicado no MyFin e definição do roteiro de implementação por etapas (esqueleto, banco/Supabase, autenticação, CRUD, dashboard e gráficos).

---

## 3. Criação do esqueleto inicial do projeto

**Prompt:**
> agora, comece a criação desse projeto na branch develop/skeleton

**O que foi feito:** Configuração inicial do projeto Next.js 15 com JavaScript e Tailwind CSS, instalação das dependências (`@supabase/supabase-js`, `@supabase/ssr`, `recharts`, `lucide-react`), criação da estrutura de pastas e páginas base e validação do build inicial.

---

## 4. Início da implementação da autenticação (após criação das tabelas no Supabase)

**Prompt:**
> tudo ok lá no sql do supabase, vamos cuidar, as tabelas foram criadas.

**O que foi feito:** Implementação da autenticação com Supabase (Server Actions de login, cadastro, logout e atualização de perfil), proteção de rotas via `middleware.js`, criação da barra de navegação (`Navbar`) e da página restrita `Minha Conta`.

---

## 5. Categorias personalizadas de transações e despesas

**Prompt:**
> Implemente a funcionalidade para que o usuário possa cadastrar, editar e excluir suas próprias categorias personalizadas de transações/despesas no sistema, substituindo ou complementando as categorias fixas atuais.
>
> Requisitos:
> - Crie a estrutura de dados no banco/estado da aplicação vinculando cada categoria ao `user_id` do usuário autenticado (com suporte a nome, ícone e cor opcional).
> - Adicione uma interface de gerenciamento de categorias (modal ou seção dedicada) acessível tanto nas configurações quanto diretamente no formulário de criação/edição de lançamentos (opção "+ Nova categoria").
> - Valide para impedir nomes duplicados para o mesmo usuário e trate a exclusão de categorias que já possuem transações vinculadas (exibindo alerta ou movendo para "Sem categoria").
> - Garanta que o seletor de categorias nos formulários e filtros carregue dinamicamente as categorias do usuário.

**O que foi feito:** Criação da tabela `categories` com índice único e políticas RLS, Server Actions de CRUD (`createCategory`, `updateCategory` com atualização de lançamentos vinculados e `deleteCategory` com confirmação para mover movimentações para `"Sem categoria"`), componentes de gerenciamento (`CategoryManager` e `CategoryModal`), seção dedicada em `Minha Conta`, botão `+ Nova categoria` no formulário de movimentações, filtro dinâmico por categoria e aplicação das cores personalizadas nos gráficos.

---

## 6. Migrations do Supabase e scripts multiambiente no `package.json`

**Prompt:**
> transforme os arquivos .sql da pasta @[supabase] em um migrations para executar no terminal
>
> Primeiro, coloque essas opções como scripts do package.json, e eu quero que você faça uma opção que dê para apontar essas migrações para qualquer ambiente. Após isso, rode as migrations

**O que foi feito:** Conversão dos arquivos `.sql` em migrations versionadas em `supabase/migrations/`, criação do script multiambiente `scripts/db-migrate.mjs` (suportando projeto vinculado, stack local Docker, arquivos `.env.<ambiente>` via `--env` e `--db-url`), adição dos comandos `db:*` no `package.json`, ajuste para a versão estável do Supabase CLI (`2.22.6`) e execução das migrations no banco remoto.

---

## 7. Documentação (`README.md`) e modelo `.env.production.example`

**Prompt:**
> atualize o readme para o que for necessario.
>
> tudo bem, acha que deveria criar um .env.producticion.exemple? e adicionar ele no readme claro

**O que foi feito:** Atualização do `README.md` com as novas funcionalidades, estrutura de pastas (`categories/`, `scripts/db-migrate.mjs`, `supabase/migrations/`, `PROMPTS.md`), instruções de execução das migrations no terminal e criação do arquivo `.env.production.example` (com exceção no `.gitignore` para permitir versionamento sem expor credenciais).

---

## 8. Limite mensal de gastos dinâmico e persistente (fixo)

**Prompt:**
> Implemente um sistema de limite/média fixa de gastos que seja dinâmico por mês, mas que persista automaticamente para os meses seguintes sempre que o usuário marcar esse valor como "fixo".
>
> Requisitos:
> - Na configuração de orçamento/meta mensal, adicione uma opção (checkbox ou switch) chamada "Definir como valor fixo para os próximos meses".
> - Comportamento dinâmico: Se o usuário alterar o valor em um mês específico sem marcar como fixo, a alteração deve valer apenas para aquele mês.
> - Comportamento persistente: Se o usuário definir um valor e marcar como fixo, esse valor deve ser aplicado ao mês atual e herdado automaticamente por todos os meses futuros que ainda não possuam um valor customizado salvo.
> - Caso o usuário altere o valor fixo no futuro (ex: em março), janeiro e fevereiro devem manter o histórico anterior, enquanto março em diante passam a adotar o novo valor.

**O que foi feito:** Criação da tabela `monthly_budgets` com RLS via migration (`20261209170900_create_monthly_budgets.sql`) aplicada no Supabase, função `resolveBudgetForMonth` para herança de valores fixos preservando histórico anterior e sobrescritas pontuais, Server Actions (`saveMonthlyBudget` e `deleteMonthlyBudget`), inclusão de meses futuros no filtro e componente `MonthlyBudgetCard` integrado no Dashboard e em Minha Conta.

---

## 9. Posicionamento, espaçamento e responsividade dos cards de resumo

**Prompt:**
> Ajuste o posicionamento, espaçamento e responsividade dos cards/balões de resumo na tela inicial (dashboard) para corrigir problemas de alinhamento e quebra de layout.
>
> Requisitos:
> - Inspecione o container dos balões/cards na página inicial e padronize o layout usando CSS Grid ou Flexbox com `gap` uniforme e alturas alinhadas (`items-stretch`).
> - Ajuste o `padding` interno, o tamanho das fontes dos valores monetários e o truncamento de textos longos para evitar que números ou títulos transbordem ou quebrem de forma desigual entre os balões.
> - Garanta que o layout se adapte perfeitamente em telas desktop, tablet e mobile (ex: 3 colunas no desktop, 2 no tablet e 1 no mobile), mantendo os estilos organizados em arquivos CSS/classes externas sem estilos inline.

**O que foi feito:** Padronização do grid responsivo (`.stat-grid`) com `items-stretch`, alturas uniformes (`h-full`), `padding` responsivo, escala tipográfica e truncamento (`truncate` + `tabular-nums`) em classes externas no `globals.css`, aplicadas nos cards do Dashboard, Relatórios e Landing Page.

---

## 10. Refatoração visual da interface e remoção de estilos inline

**Prompt:**
> Realize uma refatoração visual na interface da aplicação para deixá-la mais moderna, limpa e intuitiva, mantendo toda a lógica e funcionalidades atuais intactas.
>
> Requisitos:
> - Hierarquia visual: Destaque os indicadores principais (saldo, receitas, despesas e meta mensal) com tipografia clara, contraste adequado e espaçamento consistente.
> - Componentes: Padronize bordas (`border-radius`), sombras sutis, estados de `:hover` e `:focus` em botões, inputs, tabelas e modais.
> - Feedback visual: Adicione estados claros de carregamento (skeletons ou spinners), estados vazios amigáveis quando não houver lançamentos no mês e indicadores visuais intuitivos (cores semânticas para entradas, saídas e alertas de limite).
> - Mantenha a separação de estilos em arquivos CSS externos (sem `style={{...}}` inline) e siga a convenção `camelCase` no código.

**O que foi feito:** Refatoração visual completa do design system em `src/app/globals.css` (botões, inputs, badges semânticos, tabelas, modais com `backdrop-blur`, barras `<progress>` nativas, paleta `.swatch-*` explícita sem `style` inline e ajuste do `tailwind.config.mjs`), destaque de hierarquia no Saldo e Meta Mensal, adição de skeletons de carregamento por rota, estados vazios orientativos, tooltips customizados nos gráficos e ajuste de espaçamento dos cards da Landing Page.
