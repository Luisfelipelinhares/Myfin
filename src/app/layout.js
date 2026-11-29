import "./globals.css";

export const metadata = {
  title: "MyFin — Controle Financeiro Pessoal",
  description:
    "Sistema web de controle financeiro pessoal para gestão de receitas, despesas fixas e variáveis.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}
