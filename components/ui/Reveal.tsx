"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { cn, EASE } from "@/lib/utils";

type Kind = "fade" | "up" | "blur" | "mask" | "scale" | "left" | "right";

/**
 * Variantes de revelação. O atraso chega por `custom`, e não pela prop
 * `transition` — dentro de uma variante, a transição declarada nela é a
 * que vence, então o delay precisa nascer aqui.
 */
const variants: Record<Kind, Variants> = {
  fade: {
    hidden: { opacity: 0 },
    show: (d: number = 0) => ({
      opacity: 1,
      transition: { duration: 1.1, ease: EASE, delay: d },
    }),
  },
  up: {
    hidden: { opacity: 0, y: 34 },
    show: (d: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 1.05, ease: EASE, delay: d },
    }),
  },
  blur: {
    hidden: { opacity: 0, y: 22, filter: "blur(12px)" },
    show: (d: number = 0) => ({
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 1.2, ease: EASE, delay: d },
    }),
  },
  mask: {
    hidden: { clipPath: "inset(0 0 100% 0)", y: 18 },
    show: (d: number = 0) => ({
      clipPath: "inset(0 0 0% 0)",
      y: 0,
      transition: { duration: 1.3, ease: EASE, delay: d },
    }),
  },
  scale: {
    hidden: { opacity: 0, scale: 1.08 },
    show: (d: number = 0) => ({
      opacity: 1,
      scale: 1,
      transition: { duration: 1.4, ease: EASE, delay: d },
    }),
  },
  left: {
    hidden: { opacity: 0, x: -40 },
    show: (d: number = 0) => ({
      opacity: 1,
      x: 0,
      transition: { duration: 1.1, ease: EASE, delay: d },
    }),
  },
  right: {
    hidden: { opacity: 0, x: 40 },
    show: (d: number = 0) => ({
      opacity: 1,
      x: 0,
      transition: { duration: 1.1, ease: EASE, delay: d },
    }),
  },
};

export function Reveal({
  children,
  kind = "blur",
  delay = 0,
  className,
  amount = 0.25,
  once = true,
  as = "div",
}: {
  children: ReactNode;
  kind?: Kind;
  delay?: number;
  className?: string;
  amount?: number;
  once?: boolean;
  as?: "div" | "span" | "li" | "section" | "article";
}) {
  const M = motion[as] as typeof motion.div;
  return (
    <M
      initial="hidden"
      whileInView="show"
      custom={delay}
      viewport={{ once, amount }}
      variants={variants[kind]}
      className={cn(className)}
    >
      {children}
    </M>
  );
}

/** Container que orquestra o stagger dos filhos. */
export function RevealGroup({
  children,
  className,
  stagger = 0.1,
  delay = 0,
  amount = 0.2,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  amount?: number;
  as?: "div" | "ul" | "section";
}) {
  const M = motion[as] as typeof motion.div;
  return (
    <M
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
      className={cn(className)}
    >
      {children}
    </M>
  );
}

/** Item filho de RevealGroup. */
export function RevealItem({
  children,
  className,
  kind = "blur",
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  kind?: Kind;
  as?: "div" | "li" | "article" | "span";
}) {
  const M = motion[as] as typeof motion.div;
  return (
    <M variants={variants[kind]} className={cn(className)}>
      {children}
    </M>
  );
}
