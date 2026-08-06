"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Fio de 1px no topo — a única barra visível do site. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[110] h-px origin-left bg-gradient-to-r from-brass/0 via-brass to-brass/40"
    />
  );
}
