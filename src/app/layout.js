import "./globals.css";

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
    <html lang="pt-BR">
      <body className="min-h-screen bg-slate-100 font-sans text-slate-900">
        {children}
      </body>
    </html>
  );
}
