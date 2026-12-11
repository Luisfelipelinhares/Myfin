import {
  addMonths,
  endOfMonth,
  format,
  isValid,
  parse,
  startOfMonth,
  subMonths,
} from "date-fns";
import { ptBR } from "date-fns/locale";

export const INCOME_CATEGORIES = [
  "Salário",
  "Freelance",
  "Investimentos",
  "Presentes",
  "Outras receitas",
];

export const EXPENSE_CATEGORIES = [
  "Moradia",
  "Alimentação",
  "Transporte",
  "Saúde",
  "Educação",
  "Lazer",
  "Assinaturas",
  "Outras despesas",
];

export const CATEGORY_COLORS = [
  "#059669",
  "#0ea5e9",
  "#8b5cf6",
  "#f59e0b",
  "#ef4444",
  "#14b8a6",
  "#6366f1",
  "#ec4899",
];

const colorTokenByHex = {
  "#059669": { swatch: "swatch-emerald", progress: "progress-emerald" },
  "#0ea5e9": { swatch: "swatch-sky", progress: "progress-sky" },
  "#8b5cf6": { swatch: "swatch-violet", progress: "progress-violet" },
  "#f59e0b": { swatch: "swatch-amber", progress: "progress-amber" },
  "#ef4444": { swatch: "swatch-red", progress: "progress-red" },
  "#14b8a6": { swatch: "swatch-teal", progress: "progress-teal" },
  "#6366f1": { swatch: "swatch-indigo", progress: "progress-indigo" },
  "#ec4899": { swatch: "swatch-pink", progress: "progress-pink" },
};

export function categorySwatchClass(hex) {
  const key = String(hex || "").toLowerCase();
  return colorTokenByHex[key]?.swatch || "swatch-emerald";
}

export function categoryProgressClass(hex) {
  const key = String(hex || "").toLowerCase();
  return colorTokenByHex[key]?.progress || "progress-emerald";
}

export const CATEGORY_ICONS = [
  "Tag",
  "Home",
  "Utensils",
  "Car",
  "HeartPulse",
  "GraduationCap",
  "Gamepad2",
  "CreditCard",
  "Briefcase",
  "ShoppingBag",
  "Zap",
  "PiggyBank",
];

export function mergeCategories(userCategories = [], type, currentValue = "") {
  const defaults = type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  const customNames = userCategories
    .filter((cat) => !type || cat.type === type)
    .map((cat) => cat.name);

  return [...new Set([...customNames, ...defaults, currentValue].filter(Boolean))];
}

function parseMonthDate(month) {
  if (!/^\d{4}-\d{2}$/.test(String(month || ""))) return null;
  const parsed = parse(`${month}-01`, "yyyy-MM-dd", new Date());
  return isValid(parsed) ? parsed : null;
}

export function currentMonth() {
  return format(new Date(), "yyyy-MM");
}

export function monthOptions(count = 12, futureCount = 3) {
  const base = startOfMonth(new Date());
  const total = count + futureCount;

  return Array.from({ length: total }, (_, index) => {
    const offset = futureCount - index;
    const date = offset >= 0 ? addMonths(base, offset) : subMonths(base, Math.abs(offset));
    return format(date, "yyyy-MM");
  });
}

export function shiftMonth(month, delta = 0) {
  const base = parseMonthDate(month) || startOfMonth(new Date());
  const target = delta >= 0 ? addMonths(base, delta) : subMonths(base, Math.abs(delta));
  return format(target, "yyyy-MM");
}

export function formatMonthCompact(month) {
  const parsed = parseMonthDate(month);
  if (!parsed) return formatMonth(month);
  return format(parsed, "MMMM yyyy", { locale: ptBR });
}

export function formatMonth(month) {
  if (!month) return "Todos os meses";

  const parsed = parseMonthDate(month);
  if (!parsed) return month;

  return format(parsed, "MMMM 'de' yyyy", { locale: ptBR });
}

export function monthToRange(month) {
  const parsed = parseMonthDate(month);
  if (!parsed) return null;

  return {
    start: format(startOfMonth(parsed), "yyyy-MM-dd"),
    end: format(endOfMonth(parsed), "yyyy-MM-dd"),
  };
}

export function previousMonthEndDate(month) {
  const parsed = parseMonthDate(month);
  if (!parsed) return null;
  return format(endOfMonth(subMonths(parsed, 1)), "yyyy-MM-dd");
}

export function windowStartForMonth(month, monthsBack = 5) {
  const base = parseMonthDate(month) || startOfMonth(new Date());
  return format(startOfMonth(subMonths(base, monthsBack)), "yyyy-MM-dd");
}

export function formatCurrency(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Number(value) || 0);
}

export function formatDate(value) {
  if (!value) return "—";

  const date = new Date(`${String(value).slice(0, 10)}T12:00:00`);
  if (Number.isNaN(date.getTime())) return String(value);

  return new Intl.DateTimeFormat("pt-BR").format(date);
}

export function transactionAppliesToMonth(transaction, targetMonth) {
  if (!targetMonth) return true;
  const range = monthToRange(targetMonth);
  if (!range) return false;

  const txDate = String(transaction.date || "").slice(0, 10);
  if (!txDate) return false;

  const isFixed = Boolean(
    transaction.is_fixed ??
      (transaction.type === "expense" && transaction.expense_type === "fixed")
  );

  if (!isFixed) {
    return txDate.slice(0, 7) === targetMonth;
  }

  if (txDate > range.end) return false;

  const endDate = transaction.end_date
    ? String(transaction.end_date).slice(0, 10)
    : null;
  if (endDate && endDate < range.start) return false;

  const excluded = Array.isArray(transaction.excluded_months)
    ? transaction.excluded_months
    : [];
  if (excluded.includes(targetMonth)) return false;

  return true;
}

export function filterByMonth(transactions = [], month) {
  if (!month) return transactions;

  return transactions.filter((transaction) =>
    transactionAppliesToMonth(transaction, month)
  );
}

export function summarize(transactions = []) {
  let income = 0;
  let fixed = 0;
  let variable = 0;

  for (const transaction of transactions) {
    const amount = Number(transaction.amount) || 0;

    if (transaction.type === "income") {
      income += amount;
    } else if (transaction.expense_type === "fixed") {
      fixed += amount;
    } else {
      variable += amount;
    }
  }

  const expenses = fixed + variable;

  return {
    income,
    fixed,
    variable,
    expenses,
    balance: income - expenses,
  };
}

export function monthlyChartData(transactions = [], targetMonth = currentMonth()) {
  if (!transactions.length) return [];

  const base = parseMonthDate(targetMonth) || startOfMonth(new Date());
  const months = Array.from({ length: 6 }, (_, index) =>
    format(subMonths(base, 5 - index), "yyyy-MM")
  );

  return months
    .map((monthKey) => {
      const monthTransactions = filterByMonth(transactions, monthKey);
      let income = 0;
      let expenses = 0;

      for (const transaction of monthTransactions) {
        const amount = Number(transaction.amount) || 0;
        if (transaction.type === "income") {
          income += amount;
        } else {
          expenses += amount;
        }
      }

      return {
        month: monthKey,
        income,
        expenses,
        label: formatMonth(monthKey).replace(/^\w/, (letter) =>
          letter.toUpperCase()
        ),
      };
    })
    .filter((item) => item.income > 0 || item.expenses > 0);
}

export function categoryChartData(transactions = [], userCategories = []) {
  const grouped = new Map();
  const colorByName = new Map(
    userCategories
      .filter((cat) => cat.type === "expense" && cat.color)
      .map((cat) => [cat.name.toLowerCase(), cat.color])
  );

  for (const transaction of transactions) {
    if (transaction.type !== "expense") continue;

    const category = transaction.category || "Sem categoria";
    grouped.set(
      category,
      (grouped.get(category) || 0) + (Number(transaction.amount) || 0)
    );
  }

  return [...grouped.entries()]
    .map(([name, value], index) => ({
      name,
      value,
      color:
        colorByName.get(name.toLowerCase()) ||
        CATEGORY_COLORS[index % CATEGORY_COLORS.length],
    }))
    .sort((a, b) => b.value - a.value);
}

export function resolveBudgetForMonth(budgets = [], targetMonth) {
  if (!targetMonth || !Array.isArray(budgets) || budgets.length === 0) {
    return null;
  }

  // 1. Se existe um registro exato para o mês (seja fixo ou customizado apenas para esse mês)
  const exact = budgets.find((item) => item.month === targetMonth);
  if (exact) {
    return {
      id: exact.id,
      amount: Number(exact.amount) || 0,
      isFixed: Boolean(exact.is_fixed),
      sourceMonth: exact.month,
      isInherited: false,
    };
  }

  // 2. Caso contrário, herda o valor fixo mais recente definido em um mês anterior
  const inherited = [...budgets]
    .filter((item) => item.is_fixed && item.month <= targetMonth)
    .sort((a, b) => b.month.localeCompare(a.month))[0];

  if (!inherited) {
    return null;
  }

  return {
    id: inherited.id,
    amount: Number(inherited.amount) || 0,
    isFixed: true,
    sourceMonth: inherited.month,
    isInherited: true,
  };
}

export function validateTransaction(input = {}) {
  const description = String(input.description || "").trim();
  const category = String(input.category || "").trim();
  const date = String(input.date || "").trim();
  const type = input.type === "income" ? "income" : "expense";
  const isFixed = Boolean(
    input.is_fixed ??
      input.isFixed ??
      (type === "expense" && input.expense_type === "fixed")
  );
  const expenseType =
    type === "expense" ? (isFixed ? "fixed" : "variable") : null;
  const amount = Number(String(input.amount || "").replace(",", "."));

  if (!description) {
    return { error: "Informe a descrição da movimentação." };
  }

  if (!category) {
    return { error: "Escolha uma categoria." };
  }

  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return { error: "Informe uma data válida." };
  }

  if (!Number.isFinite(amount) || amount <= 0) {
    return { error: "Informe um valor maior que zero." };
  }

  return {
    value: {
      description,
      category,
      date,
      type,
      expense_type: expenseType,
      is_fixed: isFixed,
      amount: Math.round(amount * 100) / 100,
    },
  };
}

export function transactionTypeLabel(transaction) {
  if (transaction.type === "income") return "Receita";

  return transaction.expense_type === "fixed"
    ? "Despesa fixa"
    : "Despesa variável";
}
