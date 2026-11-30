import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, Wallet } from "lucide-react";

const RECIPES = [
  {
    slug: "receita-13",
    number: 13,
    title: "Next.js: aplicação e páginas",
    topics: ["npm", "Next.js", "rotas", "page.js"],
    application:
      "Cada pasta dentro de src/app com um page.js vira uma rota: /, /login, /cadastro, /dashboard, /movimentacoes, /relatorios e /minha-conta.",
    where: "src/app/**/page.js",
  },
  {
    slug: "receita-14",
    number: 14,
    title: "Next.js: páginas e componentes",
    topics: ["componentes", "props", "export", "JSX"],
    application:
      "Páginas compostas por componentes reutilizáveis: Navbar, PageHeader, StatCard, TransactionForm, TransactionsTable e gráficos.",
    where: "src/components/**",
  },
  {
    slug: "receita-15",
    number: 15,
    title: "Next.js: layouts e links",
    topics: ["layout.js", "Link", "metadata", "navegação"],
    application:
      "O RootLayout define idioma, estilos globais e metadata. O Link do Next conecta login, cadastro, dashboard e relatórios sem recarregar a página.",
    where: "src/app/layout.js e src/components/layout/Navbar.jsx",
  },
  {
    slug: "receita-16",
    number: 16,
    title: "Data fetching I",
    topics: ["async/await", "Server Components", "searchParams"],
    application:
      "As páginas privadas são assíncronas e buscam dados no Supabase no servidor; o filtro por mês chega por searchParams (?month=2026-11).",
    where: "src/lib/data.js e src/app/dashboard/page.js",
  },
  {
    slug: "receita-17",
    number: 17,
    title: "Formulário de pesquisa",
    topics: ["next/form", "Form", "query string"],
    application:
      "O filtro de mês usa <Form action=\"/dashboard\"> do next/form, enviando o parâmetro month pela URL como o formulário de pesquisa da receita.",
    where: "DashboardClient, TransactionsManager e ReportsClient",
  },
  {
    slug: "receita-18",
    number: 18,
    title: "Data fetching e Client Components",
    topics: ["use client", "useState", "useMemo", "hooks"],
    application:
      "Listas e gráficos usam estado local. Ao criar/editar/excluir, o estado muda e a interface é redesenhada na hora, sem recarregar.",
    where: "src/components/dashboard/DashboardClient.jsx",
  },
  {
    slug: "receita-19",
    number: 19,
    title: "Implementação de API",
    topics: ["route.js", "GET", "Response.json", "API própria"],
    application:
      "A rota /api/transactions é uma API própria e protegida: devolve JSON das movimentações do usuário autenticado, com filtro opcional por mês.",
    where: "src/app/api/transactions/route.js",
  },
  {
    slug: "receita-20",
    number: 20,
    title: "Server Actions",
    topics: ["use server", "Server Actions", "CRUD"],
    application:
      "As ações de login, cadastro, logout, perfil e CRUD (criar, editar e excluir) rodam no servidor e são chamadas pelos componentes como funções.",
    where: "src/actions/auth.js e src/actions/transactions.js",
  },
  {
    slug: "receita-21",
    number: 21,
    title: "Rotas dinâmicas e geração estática",
    topics: ["params", "loading.js", "generateStaticParams", "ISR"],
    application:
      "/relatorios/[mes] usa parâmetros da URL e loading.js. Já /estudo/[receita] usa generateStaticParams + revalidate para SSG/ISR de conteúdo público. Dados financeiros ficam de fora do cache.",
    where: "src/app/relatorios/[mes]/ e src/app/estudo/[receita]/",
  },
];

export function generateStaticParams() {
  return RECIPES.map((recipe) => ({ receita: recipe.slug }));
}

export const dynamicParams = false;
export const revalidate = 86400;

export const metadata = {
  title: "Receitas aplicadas",
};

export default async function EstudoReceitaPage({ params }) {
  const { receita } = await params;
  const index = RECIPES.findIndex((item) => item.slug === receita);

  if (index === -1) {
    notFound();
  }

  const recipe = RECIPES[index];
  const previous = RECIPES[index - 1];
  const next = RECIPES[index + 1];

  return (
    <main className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <Wallet className="h-5 w-5" />
            </div>
            <span className="font-bold text-slate-900">MyFin</span>
          </Link>
          <Link
            href="/login"
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Entrar
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-emerald-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar ao início
        </Link>

        <div className="card overflow-hidden">
          <div className="bg-slate-950 px-6 py-8 sm:px-10">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
              <BookOpen className="h-3.5 w-3.5" />
              Receita {recipe.number}
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white">
              {recipe.title}
            </h1>
            <div className="mt-4 flex flex-wrap gap-2">
              {recipe.topics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-lg bg-white/10 px-2.5 py-1 text-xs text-slate-200"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-6 p-6 sm:p-10">
            <section>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Como foi aplicada no MyFin
              </h2>
              <p className="mt-2 text-base leading-7 text-slate-700">
                {recipe.application}
              </p>
            </section>

            <section className="rounded-xl bg-slate-50 p-4">
              <h2 className="text-sm font-semibold text-slate-700">
                Onde ver no código
              </h2>
              <code className="mt-2 block break-all text-sm text-emerald-700">
                {recipe.where}
              </code>
            </section>

            <a
              href={`https://escritos.fabricio10.chatgpt.site/ensino/web/receita-${recipe.number}/`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-emerald-700 hover:underline"
            >
              Abrir material original
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <nav className="mt-6 flex flex-wrap justify-between gap-3">
          {previous ? (
            <Link
              href={`/estudo/${previous.slug}`}
              className="btn-secondary"
            >
              <ArrowLeft className="h-4 w-4" />
              Receita {previous.number}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`/estudo/${next.slug}`} className="btn-secondary">
              Receita {next.number}
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </nav>
      </div>
    </main>
  );
}
