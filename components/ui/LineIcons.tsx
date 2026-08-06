"use client";

import { motion } from "motion/react";

/**
 * Ícones desenhados especificamente para a FER — todos derivados do
 * vocabulário do alumínio: seção de perfil, cota de projeto, corte em
 * meia-esquadria e linha de processo. Traço de 1px, sem preenchimento,
 * com animação de desenho quando entram na tela.
 */

const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  show: (i: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 1.1, ease: [0.16, 1, 0.3, 1] as const, delay: 0.1 + i * 0.14 },
      opacity: { duration: 0.25, delay: 0.1 + i * 0.14 },
    },
  }),
};

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <motion.svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      strokeLinecap="square"
      className="h-10 w-10"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      aria-hidden
    >
      {children}
    </motion.svg>
  );
}

const P = motion.path;

/** Cota de projeto sobre um vão — desenho sob medida. */
export function IconSobMedida() {
  return (
    <Frame>
      <P variants={draw} custom={0} d="M6 9h28v22H6z" />
      <P variants={draw} custom={1} d="M6 4.5h28" />
      <P variants={draw} custom={2} d="M6 2.5v4M34 2.5v4" />
      <P variants={draw} custom={3} d="M13.5 9v22M26.5 9v22" opacity={0.55} />
    </Frame>
  );
}

/** Seção transversal de um perfil extrudado com câmaras internas. */
export function IconQualidade() {
  return (
    <Frame>
      <P variants={draw} custom={0} d="M4 8h32v24H4z" />
      <P variants={draw} custom={1} d="M9 13h9v14H9zM22 13h9v14h-9z" opacity={0.7} />
      <P variants={draw} custom={2} d="M18 20h4" />
    </Frame>
  );
}

/** Encontro de duas peças em corte de 45° — a meia-esquadria. */
export function IconInstalacao() {
  return (
    <Frame>
      <P variants={draw} custom={0} d="M4 4h16l16 16v16" />
      <P variants={draw} custom={1} d="M4 12h11.5L28 24.5V36" opacity={0.65} />
      <P variants={draw} custom={2} d="M20 4 4 20" opacity={0.4} />
    </Frame>
  );
}

/** Linha de processo com quatro estágios — acompanhamento completo. */
export function IconAtendimento() {
  return (
    <Frame>
      <P variants={draw} custom={0} d="M4 20h32" />
      <P variants={draw} custom={1} d="M4 15v10M36 15v10" />
      <P variants={draw} custom={2} d="M14.7 16.5v7M25.3 16.5v7" opacity={0.6} />
      <P variants={draw} custom={3} d="M20 8v24" opacity={0.28} />
    </Frame>
  );
}

/** Fábrica: três perfis empilhados saindo da extrusora. */
export function IconFabrica() {
  return (
    <Frame>
      <P variants={draw} custom={0} d="M4 10h20v20H4z" />
      <P variants={draw} custom={1} d="M24 14h12v12H24z" opacity={0.7} />
      <P variants={draw} custom={2} d="M9 15h10v10H9z" opacity={0.5} />
    </Frame>
  );
}

/** Garantia: selo geométrico com corte em ângulo. */
export function IconGarantia() {
  return (
    <Frame>
      <P variants={draw} custom={0} d="M20 3.5 34 11v18L20 36.5 6 29V11z" />
      <P variants={draw} custom={1} d="M13.5 20.5 18 25l9-9.5" opacity={0.8} />
    </Frame>
  );
}
