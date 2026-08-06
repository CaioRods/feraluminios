"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { Button } from "@/components/ui/Button";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal } from "@/components/ui/Reveal";
import { projects } from "@/lib/projects";
import { BLUR } from "@/lib/images";
import { EASE } from "@/lib/utils";

/**
 * Índice de projetos.
 *
 * Desktop: lista tipográfica com uma prévia que flutua junto ao ponteiro —
 * o conteúdo é a tipografia, a imagem é o comentário.
 * Mobile: cartões com imagem, porque hover não existe no toque.
 */
export function ProjectsIndex() {
  const wrap = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 30, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 260, damping: 30, mass: 0.5 });

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !wrap.current) return;
    const r = wrap.current.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  return (
    <section id="projetos" className="scroll-mt-24 bg-ink py-24 md:py-32 lg:py-40">
      <div className="px-[var(--shell)]">
        <div className="mb-14 flex flex-col justify-between gap-8 md:mb-20 md:flex-row md:items-end">
          <div>
            <Reveal kind="fade">
              <p className="eyebrow mb-7 flex items-center gap-3">
                <span className="h-px w-8 bg-brass" />
                Projetos selecionados
              </p>
            </Reveal>
            <SplitHeading className="h-display max-w-[16ch] text-[clamp(2rem,5vw,3.8rem)] text-chalk">
              Obras que só existem porque o desenho veio antes do corte.
            </SplitHeading>
          </div>
          <Reveal kind="up" className="shrink-0">
            <Button href="/projetos" variant="outline">
              Ver todos os projetos
            </Button>
          </Reveal>
        </div>

        {/* Lista */}
        <div
          ref={wrap}
          onPointerMove={onMove}
          onPointerLeave={() => setActive(null)}
          className="relative overflow-clip border-t border-chalk/[0.08]"
        >
          {/* Prévia flutuante — apenas desktop */}
          <motion.div
            style={{ x: sx, y: sy }}
            className="pointer-events-none absolute left-0 top-0 z-20 hidden lg:block"
          >
            <AnimatePresence mode="popLayout">
              {active !== null && (
                <motion.div
                  key={active}
                  initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className="relative -translate-x-1/2 -translate-y-1/2"
                >
                  <div className="relative h-[19rem] w-[27rem] overflow-hidden rounded-[4px] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]">
                    <Image
                      src={projects[active].cover}
                      alt=""
                      fill
                      sizes="27rem"
                      placeholder="blur"
                      blurDataURL={BLUR}
                      className="object-cover"
                    />
                    <div className="absolute inset-0 ring-1 ring-inset ring-chalk/10" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {projects.slice(0, 4).map((p, i) => (
            <Reveal key={p.slug} kind="up" amount={0.4}>
              <Link
                href={`/projetos/${p.slug}`}
                onPointerEnter={() => setActive(i)}
                data-cursor-label="Abrir"
                className="group relative block border-b border-chalk/[0.08]"
              >
                {/* Fundo que preenche no hover */}
                <span className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-graphite/50 transition-transform duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100" />

                <div className="relative flex flex-col gap-5 py-7 lg:flex-row lg:items-center lg:gap-10 lg:py-9">
                  {/* Miniatura — só no mobile */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] lg:hidden">
                    <Image
                      src={p.cover}
                      alt={p.title}
                      fill
                      sizes="92vw"
                      placeholder="blur"
                      blurDataURL={BLUR}
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                  </div>

                  <span className="font-mono text-[10px] tracking-[0.2em] text-silver/60 lg:w-16">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <h3 className="font-display flex-1 text-[clamp(1.6rem,4.4vw,3.1rem)] font-light leading-[1.05] tracking-[-0.03em] text-chalk transition-transform duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] lg:group-hover:translate-x-4">
                    {p.title}
                  </h3>

                  <div className="flex items-center justify-between gap-6 lg:justify-end">
                    <div className="text-left lg:text-right">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-mist/80">
                        {p.category}
                      </p>
                      <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-silver/60">
                        {p.city} · {p.year}
                      </p>
                    </div>

                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-chalk/20 text-chalk transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-brass group-hover:bg-brass group-hover:text-ink">
                      <svg viewBox="0 0 14 9" className="h-2.5 w-4" fill="none">
                        <path
                          d="M0 4.5h12M8.5 1l3.5 3.5L8.5 8"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
