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

export function currentMonth() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

export function monthOptions(count = 12, futureCount = 3) {
  const now = new Date();
  const total = count + futureCount;

  return Array.from({ length: total }, (_, index) => {
    const offset = futureCount - index;
    const date = new Date(
      Date.UTC(now.getFullYear(), now.getMonth() + offset, 1)
    );
    return date.toISOString().slice(0, 7);
  });
}

export function formatMonth(month) {
  if (!month) return "Todos os meses";

  const [year, monthNumber] = month.split("-").map(Number);
  if (!year || !monthNumber) return month;

  const date = new Date(Date.UTC(year, monthNumber - 1, 1));
  return new Intl.DateTimeFormat("pt-BR", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function monthToRange(month) {
  if (!month) return null;
  if (!/^\d{4}-\d{2}$/.test(month)) return null;

  const [year, monthNumber] = month.split("-").map(Number);
  if (monthNumber < 1 || monthNumber > 12) return null;

  const start = new Date(Date.UTC(year, monthNumber - 1, 1))
    .toISOString()
    .slice(0, 10);
  const end = new Date(Date.UTC(year, monthNumber, 0))
    .toISOString()
    .slice(0, 10);

  return { start, end };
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

export function filterByMonth(transactions = [], month) {
  if (!month) return transactions;

  return transactions.filter(
    (transaction) => String(transaction.date || "").slice(0, 7) === month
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

export function monthlyChartData(transactions = []) {
  const grouped = new Map();

  for (const transaction of transactions) {
    const key = String(transaction.date || "").slice(0, 7);
    if (!key) continue;

    if (!grouped.has(key)) {
      grouped.set(key, { month: key, income: 0, expenses: 0 });
    }

    const item = grouped.get(key);
    const amount = Number(transaction.amount) || 0;

    if (transaction.type === "income") {
      item.income += amount;
    } else {
      item.expenses += amount;
    }
  }

  return [...grouped.values()]
    .sort((a, b) => a.month.localeCompare(b.month))
    .slice(-6)
    .map((item) => ({
      ...item,
      label: formatMonth(item.month).replace(/^\w/, (letter) =>
        letter.toUpperCase()
      ),
    }));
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
  const expenseType =
    type === "expense"
      ? input.expense_type === "fixed"
        ? "fixed"
        : "variable"
      : null;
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
