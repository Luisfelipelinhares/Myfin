import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { MotionRoot } from "@/components/ui/MotionPrimitives";
import CursorSpotlight from "@/components/ui/CursorSpotlight";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem("myfin-theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    var theme = saved === "dark" || saved === "light" ? saved : (prefersDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
    if (theme === "dark") document.documentElement.classList.add("dark");
  } catch (e) {}
})();
`;

export const metadata = {
  title: {
    default: "MyFin — Controle Financeiro Pessoal",
    template: "%s | MyFin",
  },
  description:
    "Registre receitas e despesas, acompanhe seu saldo e visualize gráficos do seu financeiro pessoal.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${plusJakarta.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen font-sans">
        <MotionRoot>
          <CursorSpotlight />
          {children}
        </MotionRoot>
      </body>
    </html>
  );
}
