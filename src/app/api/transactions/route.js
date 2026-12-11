import { NextResponse } from "next/server";
import { getPrivateData } from "@/lib/data";

export const dynamic = "force-dynamic";

/**
 * API própria: endpoint JSON protegido por autenticação.
 * O client component usa esta rota para atualizar a lista sem recarregar a página.
 */
export async function GET(request) {
  try {
    const month = request.nextUrl.searchParams.get("month");
    const { user, transactions } = await getPrivateData({
      month,
      includeProfile: false,
      includeCategories: false,
      includeBudgets: false,
    });

    if (!user) {
      return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
    }

    return NextResponse.json({
      month: month || null,
      count: transactions.length,
      transactions,
    });
  } catch (error) {
    return NextResponse.json(
      { error: error?.message || "Erro interno." },
      { status: 500 }
    );
  }
}
