"use client";

import { LazyMotion, domAnimation, m } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.02,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.36,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/**
 * Provedor leve: LazyMotion + `m` carrega apenas o conjunto de recursos `domAnimation`,
 * bem menor que o componente completo `motion`.
 */
export function MotionRoot({ children }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}

export function StaggerContainer({ children, className = "" }) {
  return (
    <MotionRoot>
      <m.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className={className}
      >
        {children}
      </m.div>
    </MotionRoot>
  );
}

export function StaggerItem({ children, className = "" }) {
  return (
    <m.div variants={itemVariants} className={className}>
      {children}
    </m.div>
  );
}
