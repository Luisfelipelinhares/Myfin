import Link from "next/link";
import {
  Wallet,
  LayoutDashboard,
  ArrowLeftRight,
  BarChart3,
  UserRound,
  LogOut,
  GraduationCap,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/actions/auth";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/movimentacoes", label: "Movimentações", icon: ArrowLeftRight },
  { href: "/relatorios", label: "Relatórios", icon: BarChart3 },
  { href: "/minha-conta", label: "Minha Conta", icon: UserRound },
];

function Brand() {
  return (
    <Link href="/dashboard" className="flex items-center gap-2.5">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
        <Wallet className="h-5 w-5" />
      </div>
      <span className="text-lg font-bold tracking-tight text-slate-900">
        MyFin
      </span>
    </Link>
  );
}

function LogoutButton({ compact = false }) {
  return (
    <form action={logout}>
      <button
        type="submit"
        className={
          compact
            ? "inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            : "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-red-50 hover:text-red-700"
        }
      >
        <LogOut className="h-4 w-4" />
        {compact ? "Sair" : "Sair da conta"}
      </button>
    </form>
  );
}

export default async function Navbar({ activePath = "", userName, userEmail }) {
  let displayName = userName;
  let displayEmail = userEmail;

  if (!displayName || !displayEmail) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    displayEmail = displayEmail || user?.email || "Usuário";

    if (user && !displayName) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("name")
        .eq("id", user.id)
        .maybeSingle();
      displayName = profile?.name || user.email?.split("@")[0] || "Usuário";
    }
  }

  displayName = displayName || displayEmail || "Usuário";
  const initials = displayName
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <>
      {/* Navegação lateral no desktop */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col border-r border-slate-200 bg-white px-4 py-5 lg:flex">
        <div className="px-2">
          <Brand />
        </div>

        <nav className="mt-9 flex-1 space-y-1">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Menu
          </p>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePath === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-emerald-50 text-emerald-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="rounded-xl bg-slate-50 p-3">
          <Link
            href="/estudo/receita-13"
            className="flex items-start gap-2 text-xs text-slate-500 transition hover:text-emerald-700"
          >
            <GraduationCap className="mt-0.5 h-4 w-4 shrink-0" />
            <span>Receitas 13 a 21 aplicadas no projeto</span>
          </Link>
        </div>

        <div className="mt-4 flex items-center gap-3 border-t border-slate-200 pt-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-800">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-slate-900">
              {displayName}
            </p>
            <p className="truncate text-xs text-slate-500">{displayEmail}</p>
          </div>
        </div>

        <div className="mt-2">
          <LogoutButton />
        </div>
      </aside>

      {/* Barra superior no mobile */}
      <header className="border-b border-slate-200 bg-white lg:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <Brand />
          <LogoutButton compact />
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePath === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  isActive
                    ? "bg-emerald-50 text-emerald-700"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-slate-100 px-4 py-2 text-xs text-slate-500">
          Olá, <strong className="text-slate-800">{displayName}</strong>
        </div>
      </header>
    </>
  );
}
