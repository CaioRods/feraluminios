"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  {
    n: "01",
    title: "Visita técnica",
    text: "Medimos o vão com trena a laser e conferimos prumo, nível e esquadro reais. Nenhuma medida sai de planta.",
    meta: "1 a 3 dias",
  },
  {
    n: "02",
    title: "Projeto executivo",
    text: "Desenho 3D de cada peça, escolha de linha de perfil, vidro e ferragem. Você aprova antes de existir alumínio cortado.",
    meta: "5 a 8 dias",
  },
  {
    n: "03",
    title: "Protótipo",
    text: "Em projetos especiais, montamos uma peça em escala real na fábrica para validar movimento, vedação e acabamento.",
    meta: "Quando aplicável",
  },
  {
    n: "04",
    title: "Fabricação",
    text: "Corte e usinagem CNC, montagem em bancada e envidraçamento. Cada peça sai identificada com o vão de destino.",
    meta: "15 a 30 dias",
  },
  {
    n: "05",
    title: "Instalação",
    text: "Equipe própria, proteção de piso, ajuste fino de folgas e vedação com silicone neutro. Obra entregue limpa.",
    meta: "2 a 10 dias",
  },
  {
    n: "06",
    title: "Pós-obra",
    text: "Regulagem de cortesia após 90 dias e cinco anos de garantia em perfil e ferragens. O telefone continua o mesmo.",
    meta: "5 anos",
  },
];

export function Process() {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!section.current || !track.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    // Desktop: a seção fixa e as etapas correm na horizontal.
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const el = track.current!;
      const distance = () => el.scrollWidth - window.innerWidth + 96;

      const tween = gsap.to(el, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section.current!,
          start: "top top",
          end: () => `+=${distance() * 1.05}`,
          pin: true,
          scrub: 0.7,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(el, { clearProps: "transform" });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={section}
      id="processo"
      className="relative scroll-mt-24 overflow-hidden bg-ink py-24 lg:h-[100svh] lg:py-0"
    >
      <div className="flex h-full flex-col justify-center">
        <div className="px-[var(--shell)]">
          <Reveal kind="fade">
            <p className="eyebrow mb-7 flex items-center gap-3">
              <span className="h-px w-8 bg-brass" />
              Como trabalhamos
            </p>
          </Reveal>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SplitHeading className="h-display max-w-[15ch] text-[clamp(2rem,5vw,3.8rem)] text-chalk">
              Seis etapas entre a ideia e o vão pronto.
            </SplitHeading>
            <p className="copy max-w-[38ch] text-[14.5px] lg:pb-3">
              Nenhuma delas é terceirizada. É por isso que conseguimos garantir
              prazo — e cumprir.
            </p>
          </div>
        </div>

        {/* Trilho */}
        <div className="mt-14 lg:mt-20">
          <div
            ref={track}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--shell)] pb-4 md:gap-6 lg:overflow-visible lg:pb-0"
          >
            {steps.map((s, i) => (
              <article
                key={s.n}
                className="edge-glow group relative flex min-h-[300px] w-[78vw] shrink-0 snap-start flex-col justify-between rounded-[4px] border border-chalk/[0.07] bg-graphite/50 p-7 sm:w-[58vw] md:w-[42vw] md:p-9 lg:min-h-[340px] lg:w-[26rem]"
              >
                <div className="flex items-start justify-between">
                  <span className="font-display text-[3.4rem] font-extralight leading-none tracking-[-0.05em] text-chalk/[0.16] transition-colors duration-700 group-hover:text-brass/40">
                    {s.n}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-silver/70">
                    {s.meta}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-[1.35rem] font-normal text-chalk md:text-[1.5rem]">
                    {s.title}
                  </h3>
                  <p className="copy mt-4 text-[14.5px] leading-[1.7]">{s.text}</p>
                </div>

                <span
                  className="mt-8 block h-px w-full bg-chalk/10"
                  aria-hidden
                >
                  <span
                    className="block h-px bg-brass transition-[width] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{ width: `${((i + 1) / steps.length) * 100}%` }}
                  />
                </span>
              </article>
            ))}
          </div>
        </div>

        <p className="mt-6 px-[var(--shell)] font-mono text-[10px] uppercase tracking-[0.18em] text-silver/50 lg:hidden">
          Arraste para o lado →
        </p>
      </div>
    </section>
  );
}
