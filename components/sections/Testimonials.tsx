"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials } from "@/lib/testimonials";
import { BLUR } from "@/lib/images";

function Stars() {
  return (
    <span className="flex items-center gap-1" aria-label="Nota 5 de 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 12 12" className="h-3 w-3 text-brass" fill="currentColor">
          <path d="M6 0.6 7.5 4.2 11.4 4.5 8.4 7 9.3 10.8 6 8.8 2.7 10.8 3.6 7 0.6 4.5 4.5 4.2z" />
        </svg>
      ))}
    </span>
  );
}

export function Testimonials() {
  const rail = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  const onScroll = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  }, []);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  const nudge = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector("article");
    const step = card ? card.clientWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: step * dir, behavior: "smooth" });
  };

  return (
    <section
      id="depoimentos"
      className="scroll-mt-24 border-y border-chalk/[0.06] bg-ink-2 py-24 md:py-32"
    >
      <div className="mb-14 px-[var(--shell)] md:mb-20">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Reveal kind="fade">
              <p className="eyebrow mb-7 flex items-center gap-3">
                <span className="h-px w-8 bg-brass" />
                Quem já entregou obra com a gente
              </p>
            </Reveal>
            <SplitHeading className="h-display max-w-[15ch] text-[clamp(2rem,5vw,3.8rem)] text-chalk">
              127 avaliações. Todas cinco estrelas.
            </SplitHeading>
          </div>

          {/* Controles — desktop */}
          <div className="hidden items-center gap-3 md:flex">
            {([-1, 1] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => nudge(dir)}
                aria-label={dir === -1 ? "Depoimento anterior" : "Próximo depoimento"}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-chalk/15 text-chalk transition-all duration-500 hover:border-brass hover:bg-brass hover:text-ink"
              >
                <svg
                  viewBox="0 0 14 9"
                  className={`h-2.5 w-4 ${dir === -1 ? "rotate-180" : ""}`}
                  fill="none"
                >
                  <path
                    d="M0 4.5h12M8.5 1l3.5 3.5L8.5 8"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Trilho */}
      <div
        ref={rail}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--shell)] pb-2 md:gap-6"
      >
        {testimonials.map((t) => (
          <article
            key={t.id}
            className="edge-glow group relative flex w-[84vw] shrink-0 snap-center flex-col overflow-hidden rounded-[4px] border border-chalk/[0.07] bg-graphite/50 sm:w-[62vw] lg:w-[36rem]"
          >
            {/* Mídia do cliente */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-graphite">
              <Image
                src={t.poster}
                alt={`Projeto ${t.project}`}
                fill
                sizes="(max-width: 640px) 84vw, (max-width: 1024px) 62vw, 36rem"
                placeholder="blur"
                blurDataURL={BLUR}
                className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />

              <div className="absolute inset-x-5 bottom-4 flex items-center justify-between md:inset-x-7">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist/80">
                  {t.project}
                </span>
                <span className="glass flex h-10 items-center gap-2 rounded-full border border-chalk/15 px-4 font-mono text-[9.5px] uppercase tracking-[0.16em] text-chalk">
                  <span className="block h-1.5 w-1.5 rounded-full bg-brass" />
                  Depoimento
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-7 md:p-9">
              <blockquote className="font-display text-[1.05rem] font-light leading-[1.55] text-chalk md:text-[1.2rem]">
                <span className="text-brass">“</span>
                {t.quote}
                <span className="text-brass">”</span>
              </blockquote>

              <footer className="mt-8 flex items-end justify-between gap-4 border-t border-chalk/[0.08] pt-6">
                <div>
                  <p className="text-sm text-chalk">{t.name}</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-silver">
                    {t.role}
                  </p>
                </div>
                <Stars />
              </footer>
            </div>
          </article>
        ))}
      </div>

      {/* Progresso do trilho */}
      <div className="mt-8 px-[var(--shell)]">
        <div className="h-px w-full bg-chalk/10">
          <div
            className="h-px bg-brass transition-[width] duration-200"
            style={{ width: `${Math.max(0.08, progress) * 100}%` }}
          />
        </div>
        <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-silver/50 md:hidden">
          Arraste para o lado →
        </p>
      </div>
    </section>
  );
}
