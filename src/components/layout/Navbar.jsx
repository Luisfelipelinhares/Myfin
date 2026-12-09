import Link from "next/link";
import {
  Wallet,
  LayoutDashboard,
  ArrowLeftRight,
  BarChart3,
  UserRound,
  LogOut,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/actions/auth";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/movimentacoes", label: "Movimentações", icon: ArrowLeftRight },
  { href: "/relatorios", label: "Relatórios", icon: BarChart3 },
  { href: "/minha-conta", label: "Minha Conta", icon: UserRound },
];

function Brand() {
  return (
    <Link
      href="/dashboard"
      className="inline-flex items-center gap-2.5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm shadow-emerald-600/20">
        <Wallet className="h-5 w-5" />
      </div>
      <div>
        <span className="block text-lg font-bold leading-none tracking-tight text-slate-900">
          MyFin
        </span>
        <span className="mt-0.5 block text-[11px] font-medium text-slate-400">
          Finanças pessoais
        </span>
      </div>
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
            ? "btn-secondary px-3 py-1.5 text-xs"
            : "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-rose-50 hover:text-rose-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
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
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-slate-200/90 bg-white px-4 py-6 lg:flex">
        <div className="px-2">
          <Brand />
        </div>

        <nav className="mt-8 flex-1 space-y-1" aria-label="Menu principal">
          <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-widest text-slate-400">
            Navegação
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePath === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                  isActive
                    ? "bg-emerald-50 text-emerald-700 shadow-sm ring-1 ring-emerald-200/70"
                    : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-xs font-bold text-white">
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-900">
                {displayName}
              </p>
              <p className="truncate text-xs text-slate-500">{displayEmail}</p>
            </div>
          </div>
          <div className="mt-2 border-t border-slate-200/70 pt-2">
            <LogoutButton />
          </div>
        </div>
      </aside>

      <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur-sm lg:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <Brand />
          <LogoutButton compact />
        </div>
        <nav
          className="flex gap-1.5 overflow-x-auto px-3 pb-2.5"
          aria-label="Menu mobile"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePath === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                  isActive
                    ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/70"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>
    </>
  );
}
