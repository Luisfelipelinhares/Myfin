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

---

## 11. Redesign visual nível fintech moderna e micro-interações

**Prompt:**
> Realize um redesign visual de alto padrão (nível fintech moderna, inspirado em Linear, Stripe e Nubank) em toda a interface do **MyFin** (Dashboard, Movimentações, Relatórios e Minha Conta), mantendo intacta toda a lógica, rotas e integração com o banco de dados.
>
> ### 1. Instalação de Bibliotecas Visuais
> - Instale `framer-motion` (para micro-interações, transições de página e números animados) e certifique-se de que `lucide-react` está atualizado para ícones consistentes.
> - Configure no `layout.tsx` a fonte `Plus Jakarta Sans` (para títulos e números) combinada com `Inter` (para textos corridos), habilitando `tabular-nums` nos valores financeiros.
>
> ### 2. Atmosfera, Cores e Profundidade (Design System)
> - **Fundo da aplicação:** Substitua o branco chapado por um tom neutro sofisticado (`#F4F6F9`) com um brilho radial sutil esmeralda no topo da área principal.
> - **Sidebar (Menu Lateral):** Transforme a barra lateral em um painel refinado com leve efeito translúcido, item ativo com pílula em gradiente esmeralda suave, indicador lateral brilhante e card de perfil no rodapé mais compacto e elegante.
> - **Cards e Superfícies:** Aplique bordas arredondadas generosas (`16px` a `20px`), borda superior sutilmente iluminada e sombras suaves em camadas (`box-shadow` difuso), com elevação leve (`translateY(-2px)`) e brilho na borda ao passar o mouse (`:hover`).
>
> ### 3. Reestruturação Visual do Dashboard
> - **Cabeçalho e Filtro de Período:** Elimine o banner gigante vazio do filtro de período. Integre o seletor de mês/ano como uma pílula compacta com setas rápidas (`< Dezembro 2026 >`) diretamente alinhada ao cabeçalho ao lado do botão `+ Nova movimentação` (que deve ter gradiente esmeralda e sombra colorida sutil).
> - **Hierarquia nos 4 Cards de Métricas:**
>   - **Card 1 (Saldo Atual):** Destaque-o como um *Hero Card* com fundo escuro em gradiente profundo (`#06231D` para `#0D3B31`), brilho esmeralda sutil no canto, ícone translúcido e tipografia branca de alto contraste.
>   - **Cards 2, 3 e 4 (Receitas, Despesas Fixas, Despesas Variáveis):** Mantenha fundo claro premium, remova as linhas coloridas grossas no topo dos cards e substitua por badges circulares translúcidos nos ícones e indicadores de variação/percentual discretos.
>   - **Números:** Estilize o símbolo `R$` em tamanho menor e cor suave, destacando os dígitos principais em negrito forte.
> - **Barra de Meta Mensal:** Transforme o banner de "Meta mensal de gastos" em um widget interativo com barra de progresso visual (que muda de cor gradualmente de esmeralda para âmbar e coral conforme se aproxima do limite).
> - **Gráficos:** Refine o gráfico de barras (*Receitas x despesas*) com cantos superiores mais arredondados, gradientes verticais nas barras, linhas de grade tracejadas bem sutis e tooltip flutuante escuro estilizado. No gráfico de rosca (*Despesas por categoria*), adicione o total de despesas centralizado dentro do anel e barras de progresso proporcionais na legenda lateral.
>
> ### 4. Micro-interações e Acabamento
> - Crie um componente reutilizável de **número animado** (`AnimatedCurrency`) usando `framer-motion` para que os valores dos cards subam suavemente ao carregar ou trocar de mês.
> - Aplique animação escalonada (*staggered entrance*) na entrada dos cards e gráficos.
> - Mantenha todos os estilos organizados em arquivos CSS externos (usando classes semânticas em `camelCase` ou variáveis CSS, evitando estilos inline dinâmicos que quebrem o build).
> - Remova definitivamente o botão flutuante "N" do Next.js (`devIndicators: false` no `next.config`).

**O que foi feito:** Instalação do `framer-motion` e atualização do `lucide-react`, configuração das fontes `Plus Jakarta Sans` e `Inter` no `layout.js`, desativação do `devIndicators` no `next.config.mjs`, novo design system em `globals.css` (fundo `#F4F6F9` com brilho radial esmeralda, sidebar translúcida com indicador luminoso, Hero Card escuro `#06231D` → `#0D3B31` para o Saldo, cards claros com ícones circulares translúcidos), criação da pílula compacta de período `MonthPillPicker` integrada ao cabeçalho, barra de meta mensal com gradiente progressivo (esmeralda → âmbar → coral), gráficos Recharts com gradientes SVG, tooltip escuro, total centralizado no anel e componentes animados `AnimatedCurrency` e `MotionPrimitives`.

---

## 12. Auditoria e otimização completa de performance

**Prompt:**
> Realize uma auditoria e otimização completa de performance (carregamento inicial, navegação entre rotas, consultas ao Supabase e renderização no cliente) em todo o projeto **MyFin**, mantendo intactas todas as funcionalidades e o design atual.
>
> ### 1. Otimização de Consultas ao Supabase (Backend / Data Fetching)
> - **Elimine consultas sequenciais (Waterfalls):** Identifique onde as chamadas ao Supabase (transações, categorias, metas mensais e perfil) estão sendo executadas uma após a outra com `await` separado e agrupe-as em paralelo utilizando `Promise.all()`.
> - **Busque apenas as colunas necessárias:** Substitua `.select('*')` por colunas explícitas (ex: `.select('id, amount, type, category_id, date, is_fixed')`) para reduzir o tamanho do payload trafegado.
> - **Filtros no banco de dados:** Certifique-se de que a filtragem por período/mês e `user_id` ocorre diretamente na query do Supabase (`.gte()`, `.lte()`, `.eq()`) em vez de baixar todos os registros e filtrar no JavaScript.
> - **Índices sugeridos:** Caso exista arquivo de migrations ou schema SQL no projeto, verifique se há índices compostos nas colunas mais filtradas (`user_id`, `date`, `category_id`).
>
> ### 2. Otimização do Bundle e Imports (Next.js)
> - **Code Splitting e Lazy Loading:** Carregue componentes pesados (como gráficos, modais de gerenciamento de categorias, modais de nova movimentação e bibliotecas de visualização) sob demanda usando `next/dynamic` (com `ssr: false` quando dependerem apenas do navegador), evitando bloquear a renderização inicial do dashboard.
> - **Tree-shaking de ícones e animações:** Verifique se `lucide-react` e `framer-motion` estão sendo importados de forma otimizada. Configure `optimizePackageImports: ['lucide-react', 'framer-motion']` dentro de `experimental` no `next.config` (se compatível com a versão instalada do Next.js).
> - **Server Components por padrão:** Mantenha páginas e layouts como Server Components sempre que possível, isolando `'use client'` apenas nos componentes interativos menores (botões, modais, gráficos e contadores animados).
>
> ### 3. Renderização, Cache e Fluidez na Interface (React)
> - **Memoização estratégica:** Envolva cálculos pesados (totais de receitas, despesas fixas/variáveis, agrupamentos por categoria para gráficos) em `useMemo` e funções de callback passadas para listas/filhos em `useCallback`.
> - **Atualizações otimistas (Optimistic UI):** Ao criar, editar ou excluir uma transação ou categoria, atualize a interface imediatamente antes ou em paralelo à resposta do Supabase, sem travar a tela com loaders bloqueantes ou recarregar a página inteira (`window.location.reload()`).
> - **Debounce e transição suave:** Utilize `useTransition` do React (ou estados locais instantâneos) ao trocar o mês no filtro do dashboard para que a interface responda sem engasgos enquanto os novos dados chegam.
> - **Prefetch de rotas:** Garanta que todos os links da sidebar (`Dashboard`, `Movimentações`, `Relatórios`, `Minha Conta`) usem o componente `<Link>` nativo do Next.js com prefetch ativo para troca instantânea de tela.
>
> ### 4. Validação
> - Ao final, rode o build de produção (`npm run build`) ou verificação de tipos para garantir que não há erros de compilação e liste resumidamente os principais gargalos que foram corrigidos.

**O que foi feito:** Criação da migration `20261209190000_add_performance_indexes.sql` com índices compostos no Supabase, otimização de `src/lib/data.js` com colunas explícitas, filtragem por data no banco e carregamento seletivo em paralelo via `Promise.all()`, ativação de `optimizePackageImports` no `next.config.mjs`, code splitting com `next/dynamic` em gráficos (`DynamicCharts.jsx`), `TransactionForm` e `CategoryModal`, além de `useCallback`, `useMemo` e Optimistic UI nas exclusões.

---

## 13. Troca de mês instantânea (`date-fns`) e recorrência de lançamentos fixos

**Prompt:**
> Corrija dois problemas funcionais no **MyFin**: a lentidão ao navegar entre os meses nas setas do dashboard e a recorrência de lançamentos fixos (tanto despesas quanto receitas, como salário).
>
> ### 1. Troca de mês instantânea (com `date-fns` e atualização reativa)
> - Instale a biblioteca `date-fns` (com suporte ao locale `ptBR`) para gerenciar os cálculos de avanço e recuo de meses (`addMonths`, `subMonths`, `format`, `startOfMonth`, `endOfMonth`) de forma limpa e sem bugs de fuso horário.
> - **Elimine o gargalo de navegação:** Em vez de depender apenas de recarregamento lento de Server Component a cada clique nas setas `< Mês Ano >`, atualize o estado do mês selecionado imediatamente no cliente (`useState` sincronizado com a URL via `window.history.replaceState` ou `router.replace` sem bloqueio) e busque/filtre os dados de forma assíncrona com feedback visual instantâneo (mantendo os números visíveis com transição suave enquanto atualiza, sem travar o clique).
> - Mantenha em memória (cache por mês `YYYY-MM` no estado do cliente) os meses já visitados na sessão para que voltar ou avançar entre meses recentes seja instantâneo.
>
> ### 2. Recorrência mensal para Despesas Fixas e Receitas Fixas (Salário)
> - **Suporte para Receitas e Despesas Fixas:** Garanta que o campo/checkbox **"Lançamento fixo (repetir todos os meses)"** (`is_fixed` / `isFixed`) esteja disponível tanto para **Despesas** quanto para **Receitas** (ex: Salário).
> - **Regra de exibição por mês:** Ao consultar os lançamentos de um mês selecionado (`targetMonth`), a consulta ao Supabase deve retornar:
>   1. Todos os lançamentos normais (`is_fixed = false`) cuja data pertença ao `targetMonth`.
>   2. Todos os lançamentos fixos (`is_fixed = true`) cuja data de início (`date`) seja **menor ou igual** ao final do `targetMonth` (ou seja, criados naquele mês ou em meses anteriores) e que ainda não tenham sido encerrados (`end_date` nulo ou maior/igual ao início do `targetMonth`).
> - **Projeção visual nos meses seguintes:** Para lançamentos fixos vindos de meses anteriores, exiba-os normalmente na lista de movimentações do mês selecionado, some-os nos cards de **Receitas**, **Despesas Fixas** e **Saldo Atual**, e inclua-os no gráfico de **Despesas por categoria** com uma badge discreta `"Fixo"` / `"Recorrente"`.
> - **Exclusão segura de lançamento fixo:** Ao clicar para excluir um lançamento marcado como fixo, pergunte se o usuário deseja **"Excluir apenas deste mês"** (registrando uma exceção para aquele mês) ou **"Encerrar recorrência a partir deste mês"** (definindo `end_date` para o mês anterior, preservando o histórico passado).

**O que foi feito:** Instalação do `date-fns` (locale `ptBR`), criação do hook `useMonthTransactions.js` com troca imediata de mês, sincronização via `history.replaceState` e cache em memória `YYYY-MM`, migration `20261210000000_add_recurring_transactions.sql` (`is_fixed`, `end_date`, `excluded_months`), projeção automática de receitas e despesas fixas nas queries e gráficos, badge `Fixo` na tabela, checkbox no formulário para receitas/despesas e modal `DeleteFixedModal` + Server Action `deleteFixedTransaction` para exclusão pontual ou encerramento de recorrência.

---

## 14. Correção do Framer Motion (`LazyMotion`) e implementação do Modo Escuro

**Prompt:**
> Corrija o erro de runtime do Framer Motion ao abrir o modal de meta mensal e implemente um **Modo Escuro (Dark Mode)** completo e alternável em toda a aplicação **MyFin**.
> Corrija o erro de runtime do Framer Motion (`You have rendered a 'motion' component within a 'LazyMotion' component`):
>
> 1. Busque em todo o projeto (`src/` ou `app/` e `components/`) qualquer componente que ainda esteja importando `motion` de `framer-motion` (como `<motion.div>`, `<motion.button>`, etc.), especialmente dentro do modal de **Definir meta mensal** e demais modais carregados dinamicamente.
> 2. Substitua todas essas ocorrências por `m` (`import { m } from 'framer-motion'` e `<m.div>`, `<m.button>`, etc.) para respeitar o `LazyMotion` configurado no layout/provider — ou remova a prop `strict` do `LazyMotion` caso prefira manter compatibilidade mista.
> 3. Teste a abertura de todos os modais (Definir meta, Nova movimentação, Gerenciar categorias) e valide o build para garantir que nenhum outro componente dispare esse erro.
>
> ### 2. Implementação do Modo Escuro (Dark Mode)
> - **Alternância e Persistência:**
>   - Crie um botão de alternância de tema (Lua / Sol com transição suave) na **Sidebar** (próximo ao card de perfil no rodapé) e na página **Minha Conta**.
>   - Salve a preferência do usuário no `localStorage` e aplique o atributo `data-theme="dark"` (ou classe `.dark` no `<html>`) antes da hidratação para evitar piscar a tela branca ao recarregar.
> - **Paleta de Cores (inspirada no Hero da Landing Page):**
>   - **Fundo principal:** `#060D0B` a `#091310` (preto esverdeado profundo) com brilho radial esmeralda muito sutil no topo.
>   - **Superfícies e Cards (Sidebar, gráficos, modais, tabelas):** `#0E1A17` com bordas sutis `#1B2E29` e leve elevação no `:hover` (`#132420`).
>   - **Card Saldo Atual (Hero Card):** Mantenha o destaque em gradiente esmeralda rico (`#0B3B2E` para `#115E49`) com borda iluminada sutil para continuar sendo o ponto focal da tela.
>   - **Tipografia e Contraste:** Títulos e valores principais em `#F1F5F9`, textos secundários em `#94A3B8`, mantendo os destaques semânticos (esmeralda `#10B981` para receitas/positivo, coral `#F43F5E` para despesas e âmbar `#F59E0B` para alertas).
> - **Gráficos, Inputs e Modais:**
>   - Adapte as cores das linhas de grade, legendas e tooltips dos gráficos para o tema escuro.
>   - Garanta que inputs, selects, modais (Nova movimentação, Definir meta, Gerenciar categorias) e badges de categoria tenham contraste legível e bordas bem definidas no modo escuro.
> - **Organização CSS:** Centralize as cores usando **CSS Custom Properties (variáveis CSS)** no arquivo de estilos global (`--bg-primary`, `--bg-card`, `--border-subtle`, `--text-primary`, `--text-secondary`), mantendo os estilos separados em arquivos CSS externos.

**O que foi feito:** Substituição de todas as ocorrências de `motion` por `m` (`MonthlyBudgetCard.jsx`, `DashboardClient.jsx`, `TransactionsManager.jsx`) com `MotionRoot` no `layout.js`, criação do componente `ThemeToggle.jsx` (persistência em `localStorage`), script pré-hidratação anti-flash no `layout.js`, configuração de `darkMode: "class"` e variáveis CSS (`--bg-primary`, `--bg-card`, `--border-subtle`, `--text-primary`, `--text-secondary`, `--chart-grid`, `--chart-tick`) em `globals.css` e adaptação dos gráficos Recharts.

---

## 15. Paleta Obsidian + Verde Esmeralda, divisores luminosos e Cursor Spotlight

**Prompt:**
> Realize uma atualização visual completa no Modo Escuro e na identidade luminosa do **MyFin** (Landing Page `/`, Login `/login`, Cadastro e Dashboard), substituindo os tons esverdeados opacos por uma estética **Obsidian / Carbono Profundo com Verde Esmeralda Fintech**, divisores luminosos e efeito interativo de brilho no cursor (*Cursor Spotlight*).
>
> ### 1. Nova Paleta do Modo Escuro (Obsidian + Verde Esmeralda)
> - **Elimine o verde musgo/esverdeado do fundo:** Substitua os fundos escuros esverdeados (`#060D0B`, `#111C17`, etc.) por uma base neutra ultra-limpa de preto carbono profundo (`#06080D`) e superfícies elevadas em grafite escuro (`#0C101A` / `rgba(15, 23, 42, 0.65)` com `backdrop-filter: blur(12px)`).
> - **Cor de destaque principal (Verde Esmeralda Fintech):** Use **Verde Esmeralda** (`#10B981` como cor principal, `#34D399` para brilhos/destaques de texto e `#059669` para estados de `:hover`) em botões primários, logo, badges ativos, focos de input e indicadores de receita/saldo positivo (mantendo o coral `#F43F5E` para despesas).
> - **Card "Saldo Atual" (Hero Card):** Aplique um gradiente verde esmeralda profundo e elegante (`#062E24` para `#0B4A3A`) com borda esmeralda translúcida para destacá-lo dos demais cards.
> - **Botão "Criar conta" na Landing Page:** Garanta alto contraste no botão **Criar conta** no topo direito da página inicial (fundo branco `#FFFFFF` com texto escuro `#06080D` ou verde esmeralda vibrante `#10B981`).
> - **Correção de Autofill nos Inputs:** Adicione regras CSS para `input:-webkit-autofill` no tema escuro para impedir que o navegador pinte os campos de e-mail e senha de amarelo/oliva, forçando o fundo escuro (`#0B0F19`) e texto claro (`#F8FAFC`).
>
> ### 2. Reestruturação das Linhas Divisórias (Landing Page e Login)
> - **Unificação de fundo:** Garanta que ambas as metades da Landing Page (`/`) e da tela de Login (`/login`) compartilhem a mesma base escura profunda (`#06080D`), eliminando o corte brusco de duas cores diferentes.
> - **Horizonte Luminoso na Landing Page (`/`):** Substitua a divisão horizontal entre a seção Hero e a grade dos 3 cards por um **divisor luminoso em gradiente** (`1px` de altura, transparente nas extremidades e brilhante em verde esmeralda `#10B981` / `#34D399` no centro) acompanhado de uma névoa radial sutil acima da linha.
> - **Divisor Vertical e Malha Geométrica no Login (`/login`):** Substitua o corte vertical seco no meio da tela por uma linha divisória vertical ultrafina em gradiente translúcido, aplicando no lado esquerdo um padrão de grade pontilhada (*dot grid* ou *mesh grid* sutil) que desaparece suavemente (*mask-image: radial-gradient*) em direção ao formulário.
>
> ### 3. Efeito de Luz Seguindo o Mouse (Cursor Spotlight & Border Glow)
> - **Aura de Luz Global (`CursorSpotlight`):** Crie um componente leve em cliente (usando `requestAnimationFrame` ou variáveis CSS `--mouse-x` e `--mouse-y` atualizadas no container principal, sem causar re-renders no React) que projeta um halo de luz radial esmeralda suave (`radial-gradient(450px circle at var(--mouse-x) var(--mouse-y), rgba(16, 185, 129, 0.10), transparent 80%)`) acompanhando o ponteiro do mouse pela tela.
> - **Borda Iluminada Reativa nos Cards (`SpotlightCard`):** Aplique nos cards da Landing Page, no card de Login/Cadastro e nos cards do Dashboard um efeito de borda reativa onde o contorno do card (`1px`) acende sutilmente em verde esmeralda/branco translúcido no ponto mais próximo ao cursor do mouse conforme ele passa sobre ou perto dos cards.
> - **Performance e Acessibilidade:** Desative o efeito automaticamente em dispositivos touch (`@media (hover: none)`) e mantenha toda a estilização organizada em arquivos CSS externos (usando CSS Custom Properties e classes em `camelCase`).

**O que foi feito:** Atualização da paleta escura em `globals.css` para base Obsidian (`#06080D` e superfícies `#0C101A` / `backdrop-filter`), correção de `input:-webkit-autofill` para tema escuro, botão de alto contraste `.btn-landing-cta`, unificação do fundo em `/`, `/login` e `/cadastro` com horizonte luminoso (`.luminous-horizon-line`), malha pontilhada (`.dot-mesh-grid`) e divisor vertical luminoso (`.vertical-luminous-divider`), criação dos componentes `CursorSpotlight.jsx` e `SpotlightCard.jsx` com `requestAnimationFrame` (desativados em `@media (hover: none)`) aplicados na Landing Page, Auth e Dashboard.

---

## 16. Correção de serialização de ícones no relatório mensal (`/relatorios/[mes]`)

**Prompt:**
> Corrija o erro de serialização entre Server Component e Client Component na página de detalhes do relatório mensal (`/relatorios/[month]` ou `/relatorios/[mes]`):
>
> 1. **Causa do erro:** A página `app/relatorios/[...]/page` (Server Component) está passando referências de componentes/funções do `lucide-react` (como `CircleDollarSign` ou similares) via `props` para um Client Component, gerando o erro `Functions cannot be passed directly to Client Components`.
> 2. **Solução:**
>    - Altere a passagem de ícones entre Server Components e Client Components nessa rota (e em componentes compartilhados de cards de métricas, se houver) para passar apenas o **nome do ícone em string** (ex: `iconName="CircleDollarSign"` ou `icon="dollar"`) e resolver o componente do `lucide-react` dentro do próprio Client Component através de um mapa/objeto de ícones, **ou** renderize o JSX (`<CircleDollarSign />`) como `children` / slot JSX em vez de passar a referência da função.
> 3. **Verificação:** Teste o acesso direto à rota `/relatorios/2026-12` (clicando em um mês dentro de "Relatórios mensais detalhados") e confirme que a página carrega sem erros de runtime ou serialização.

**O que foi feito:** Substituição da prop de função `icon` pela prop serializável `iconName` (string) em `StatCard.jsx` com resolução interna via `iconMap`, atualizando `src/app/relatorios/[mes]/page.js`, `DashboardClient.jsx` e `ReportsClient.jsx`, e validação do build em produção.
