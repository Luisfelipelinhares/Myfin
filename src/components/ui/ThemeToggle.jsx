"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "myfin-theme";

function applyTheme(nextTheme) {
  const root = document.documentElement;
  root.setAttribute("data-theme", nextTheme);
  root.classList.toggle("dark", nextTheme === "dark");
}

export default function ThemeToggle({ variant = "icon" }) {
  const [theme, setTheme] = useState("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const current =
      document.documentElement.getAttribute("data-theme") || "light";
    setTheme(current);
    setMounted(true);
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    applyTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignora caso localStorage esteja bloqueado
    }
  }

  const isDark = mounted && theme === "dark";
  const label = isDark ? "Modo claro" : "Modo escuro";

  if (variant === "button") {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={`Alternar para ${label.toLowerCase()}`}
        className="btn-secondary"
      >
        <AnimatePresence mode="wait" initial={false}>
          <m.span
            key={isDark ? "sun" : "moon"}
            initial={{ opacity: 0, rotate: -30, scale: 0.8 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 30, scale: 0.8 }}
            transition={{ duration: 0.16 }}
            className="inline-flex items-center"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-emerald-700" />
            )}
          </m.span>
        </AnimatePresence>
        <span>{isDark ? "Usar modo claro" : "Usar modo escuro"}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={label}
      aria-label={label}
      className="inline-flex h-8 w-8 items-center justify-center rounded-xl text-slate-500 transition hover:bg-emerald-500/10 hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-slate-400 dark:hover:text-emerald-300"
    >
      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={isDark ? "sun" : "moon"}
          initial={{ opacity: 0, rotate: -45, scale: 0.75 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 45, scale: 0.75 }}
          transition={{ duration: 0.16 }}
          className="inline-flex items-center justify-center"
        >
          {isDark ? (
            <Sun className="h-4 w-4 text-amber-400" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
        </m.span>
      </AnimatePresence>
    </button>
  );
}
