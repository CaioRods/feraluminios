"use client";

import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import {
  IconAtendimento,
  IconInstalacao,
  IconQualidade,
  IconSobMedida,
} from "@/components/ui/LineIcons";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";

const pillars = [
  {
    n: "01",
    title: "Projeto personalizado",
    text: "Desenvolvemos o projeto executivo a partir do seu vão, não de um catálogo. Cada peça nasce com a medida real da obra.",
    Icon: IconSobMedida,
  },
  {
    n: "02",
    title: "Qualidade premium",
    text: "Perfis de primeira linha, vidros certificados e ferragens que continuam macias depois de dez anos de uso diário.",
    Icon: IconQualidade,
  },
  {
    n: "03",
    title: "Instalação especializada",
    text: "Quem fabrica é quem instala. Prumo, esquadro e vedação conferidos peça a peça, com tolerância de ± 0,5 mm.",
    Icon: IconInstalacao,
  },
  {
    n: "04",
    title: "Atendimento completo",
    text: "Um único interlocutor do primeiro desenho à última manutenção. Você nunca precisa explicar o projeto duas vezes.",
    Icon: IconAtendimento,
  },
];

function Card({ p }: { p: (typeof pillars)[number] }) {
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const glow = useMotionTemplate`radial-gradient(340px circle at ${mx}% ${my}%, rgba(191,163,115,0.10), transparent 70%)`;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 100);
    my.set(((e.clientY - r.top) / r.height) * 100);
  };

  return (
    <RevealItem as="article" kind="blur">
      <motion.div
        onPointerMove={onMove}
        whileHover={{ y: -8 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="edge-glow group relative h-full overflow-hidden rounded-[4px] border border-chalk/[0.07] bg-graphite/60 p-7 backdrop-blur-[2px] md:p-9"
      >
        <motion.div
          style={{ background: glow }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        />

        <div className="relative flex h-full flex-col">
          <div className="mb-8 flex items-start justify-between">
            <span className="text-mist transition-colors duration-700 group-hover:text-brass">
              <p.Icon />
            </span>
            <span className="font-mono text-[10px] tracking-[0.2em] text-silver/50">
              {p.n}
            </span>
          </div>

          <h3 className="font-display text-[1.15rem] font-normal uppercase tracking-[0.06em] text-chalk md:text-[1.25rem]">
            {p.title}
          </h3>

          <p className="copy mt-4 text-[14.5px] leading-[1.72]">{p.text}</p>

          <span className="mt-8 block h-px w-full origin-left scale-x-[0.12] bg-gradient-to-r from-brass to-transparent transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
        </div>
      </motion.div>
    </RevealItem>
  );
}

export function Pillars() {
  return (
    <section
      id="diferenciais"
      className="relative scroll-mt-24 border-y border-chalk/[0.06] bg-ink-2 py-20 md:py-28"
    >
      <div className="px-[var(--shell)]">
        <RevealGroup
          className="grid gap-px overflow-hidden rounded-[4px] sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.11}
        >
          {pillars.map((p) => (
            <Card key={p.n} p={p} />
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
