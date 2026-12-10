"use client";

import { useEffect, useState } from "react";
import { animate } from "framer-motion";

const numberFormatter = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export default function AnimatedCurrency({
  value = 0,
  hero = false,
  className = "",
}) {
  const numericTarget = Number(value) || 0;
  const [displayValue, setDisplayValue] = useState(numericTarget);

  useEffect(() => {
    const controls = animate(displayValue, numericTarget, {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(latest) {
        setDisplayValue(latest);
      },
    });

    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [numericTarget]);

  const isNegative = displayValue < -0.004;
  const formattedDigits = numberFormatter.format(Math.abs(displayValue));

  return (
    <span
      className={`inline-flex items-baseline gap-1.5 tabular-nums ${className}`}
      title={`${isNegative ? "- " : ""}R$ ${formattedDigits}`}
    >
      <span className={hero ? "currency-symbol-hero" : "currency-symbol"}>
        {isNegative ? "− R$" : "R$"}
      </span>
      <span className="currency-digits">{formattedDigits}</span>
    </span>
  );
}
