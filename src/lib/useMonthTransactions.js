"use client";

import { useCallback, useRef, useState } from "react";
import { filterByMonth } from "@/lib/finance";

/**
 * Gerencia a troca instantânea de mês com cache em memória por YYYY-MM,
 * sincronização leve da URL (history.replaceState) e busca assíncrona em background.
 */
export function useMonthTransactions({
  initialMonth,
  initialTransactions = [],
  basePath = "/dashboard",
  seedMonths = [],
}) {
  const cacheRef = useRef(null);

  if (cacheRef.current === null) {
    const initialMap = new Map();
    const monthsToSeed = new Set([initialMonth, ...seedMonths]);
    for (const m of monthsToSeed) {
      if (m) {
        initialMap.set(m, filterByMonth(initialTransactions, m));
      }
    }
    cacheRef.current = initialMap;
  }

  const latestMonthRef = useRef(initialMonth);
  const [month, setMonth] = useState(initialMonth);
  const [monthTransactions, setMonthTransactions] = useState(() =>
    cacheRef.current.get(initialMonth) || []
  );
  const [loadingMonth, setLoadingMonth] = useState(false);

  const changeMonth = useCallback(
    async (targetMonth) => {
      if (!targetMonth) return;

      latestMonthRef.current = targetMonth;
      setMonth(targetMonth);

      if (typeof window !== "undefined") {
        const url = new URL(window.location.href);
        url.searchParams.set("month", targetMonth);
        window.history.replaceState(null, "", url.toString());
      }

      const cached = cacheRef.current.get(targetMonth);
      if (cached) {
        setMonthTransactions(cached);
        setLoadingMonth(false);
        return;
      }

      setLoadingMonth(true);
      try {
        const response = await fetch(
          `/api/transactions?month=${encodeURIComponent(targetMonth)}`,
          { cache: "no-store" }
        );
        const data = await response.json();

        if (response.ok && Array.isArray(data.transactions)) {
          cacheRef.current.set(targetMonth, data.transactions);
          if (latestMonthRef.current === targetMonth) {
            setMonthTransactions(data.transactions);
          }
        }
      } catch {
        // Mantém estado atual em caso de falha momentânea de rede
      } finally {
        if (latestMonthRef.current === targetMonth) {
          setLoadingMonth(false);
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [basePath]
  );

  const updateCurrentAndInvalidateCache = useCallback(
    (updater, { keepCurrentOnly = false } = {}) => {
      setMonthTransactions((prev) => {
        const next = typeof updater === "function" ? updater(prev) : updater;
        if (keepCurrentOnly) {
          cacheRef.current.set(latestMonthRef.current, next);
        } else {
          // Limpa outros meses do cache para refletir alterações em lançamentos fixos/recorrentes
          const currentKey = latestMonthRef.current;
          cacheRef.current = new Map([[currentKey, next]]);
        }
        return next;
      });
    },
    []
  );

  const replaceCurrentCache = useCallback((list) => {
    cacheRef.current.set(latestMonthRef.current, list);
    setMonthTransactions(list);
  }, []);

  return {
    month,
    monthTransactions,
    loadingMonth,
    changeMonth,
    updateCurrentAndInvalidateCache,
    replaceCurrentCache,
  };
}
