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
import ThemeToggle from "@/components/ui/ThemeToggle";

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
      className="inline-flex items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-md shadow-emerald-600/25">
        <Wallet className="h-4 w-4" />
      </div>
      <div>
        <span className="font-display block text-base font-extrabold leading-none tracking-tight text-slate-900">
          MyFin
        </span>
        <span className="mt-0.5 block text-[11px] font-medium text-slate-400">
          Personal Finance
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
        title="Sair da conta"
        className={
          compact
            ? "btn-secondary px-3 py-1.5 text-xs"
            : "inline-flex h-8 w-8 items-center justify-center rounded-xl text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
        }
      >
        <LogOut className="h-4 w-4" />
        {compact && <span>Sair</span>}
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
      <aside className="sidebar-panel">
        <div className="px-2">
          <Brand />
        </div>

        <nav className="mt-8 flex-1 space-y-1" aria-label="Menu principal">
          <p className="mb-2.5 px-3.5 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
            Visão Geral
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePath === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-item ${isActive ? "nav-item-active" : ""}`}
              >
                {isActive && (
                  <span className="nav-item-indicator" aria-hidden="true" />
                )}
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? "text-emerald-600" : "text-slate-400"
                  }`}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-profile-card">
          <div className="flex items-center justify-between gap-1.5">
            <Link
              href="/minha-conta"
              className="flex min-w-0 flex-1 items-center gap-2.5 rounded-xl p-1 transition hover:bg-emerald-500/5"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-600 to-teal-700 text-[11px] font-bold text-white shadow-sm">
                {initials}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-slate-900">
                  {displayName}
                </p>
                <p className="truncate text-[11px] text-slate-500">
                  {displayEmail}
                </p>
              </div>
            </Link>
            <div className="flex shrink-0 items-center gap-0.5">
              <ThemeToggle />
              <LogoutButton />
            </div>
          </div>
        </div>
      </aside>

      <header className="mobile-header-bar">
        <div className="flex items-center justify-between px-4 py-3">
          <Brand />
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <LogoutButton compact />
          </div>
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
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                  isActive
                    ? "bg-emerald-500/15 text-emerald-800 ring-1 ring-emerald-500/25"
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
