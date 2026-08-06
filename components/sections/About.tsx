"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { img, BLUR } from "@/lib/images";
import { stats } from "@/lib/site";

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-11%", "11%"]);

  return (
    <section id="sobre" className="scroll-mt-24 bg-ink-2 py-24 md:py-32 lg:py-40">
      <div className="px-[var(--shell)]">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Imagem */}
          <Reveal kind="mask" className="order-1">
            <div
              ref={ref}
              className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-graphite lg:aspect-[4/3.4]"
            >
              <motion.div style={{ y }} className="absolute -inset-y-[12%] inset-x-0">
                <Image
                  src={img.slidingPool}
                  alt="Porta de correr panorâmica em alumínio integrando sala e área externa"
                  fill
                  sizes="(max-width: 1024px) 92vw, 46vw"
                  placeholder="blur"
                  blurDataURL={BLUR}
                  className="object-cover"
                />
              </motion.div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent" />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-chalk/[0.07]" />

              {/* Selo */}
              <div className="glass absolute bottom-5 left-5 rounded-[3px] border border-chalk/12 px-5 py-4 md:bottom-7 md:left-7">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-silver">
                  Tolerância de esquadro
                </p>
                <p className="font-display mt-1 text-2xl font-light text-chalk">
                  ± 0,5 mm
                </p>
              </div>
            </div>
          </Reveal>

          {/* Texto */}
          <div className="order-2">
            <Reveal kind="fade">
              <p className="eyebrow mb-7 flex items-center gap-3">
                <span className="h-px w-8 bg-brass" />
                Sobre a FER ALUMÍNIOS
              </p>
            </Reveal>

            <SplitHeading className="h-display text-[clamp(2rem,4.6vw,3.6rem)] text-chalk">
              Experiência que se reflete em cada detalhe.
            </SplitHeading>

            <Reveal kind="up" delay={0.12}>
              <p className="copy mt-8 max-w-[52ch] text-[15px] md:text-base">
                A FER nasceu em 2007 na bancada de Fernando — o{" "}
                <span className="text-chalk">FER</span> do nome. Quase duas
                décadas depois, o método continua o mesmo: medir com rigor,
                desenhar antes de cortar e instalar com a mesma equipe que
                fabricou.
              </p>
              <p className="copy mt-5 max-w-[52ch] text-[15px] md:text-base">
                Combinamos design contemporâneo, engenharia de perfil e
                acabamento impecável. Do projeto executivo à última régua de
                silicone, cuidamos de tudo — sem terceirizar responsabilidade.
              </p>

              <div className="mt-10">
                <Button href="/sobre" variant="outline">
                  Saiba mais
                </Button>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Números */}
        <RevealGroup
          className="mt-20 grid grid-cols-2 gap-px overflow-hidden border-t border-chalk/[0.08] pt-12 md:mt-28 lg:grid-cols-4"
          stagger={0.12}
        >
          {stats.map((s) => (
            <RevealItem key={s.label} kind="blur" className="px-1 py-4 md:px-2">
              <p className="font-display text-[clamp(2.6rem,7vw,4.6rem)] font-light leading-none tracking-[-0.04em] text-chalk">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-silver">
                {s.label}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
