"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { Button } from "@/components/ui/Button";
import { img, BLUR } from "@/lib/images";
import { EASE } from "@/lib/utils";
import { introDelay } from "@/lib/intro";

const LINES = ["Projetos que", "transformam", "espaços."];

const META = [
  { k: "Desde", v: "2007" },
  { k: "Fabricação", v: "Própria" },
  { k: "Atuação", v: "7 estados" },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax de scroll — a imagem anda menos que o conteúdo.
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "42%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.62], [1, 0]);
  const veil = useTransform(scrollYProgress, [0, 1], [0.06, 0.5]);

  // Parallax de ponteiro — deslocamento quase imperceptível.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 20, mass: 0.6 });
  const py = useSpring(my, { stiffness: 60, damping: 20, mass: 0.6 });
  const layerX = useTransform(px, [-0.5, 0.5], [16, -16]);
  const layerY = useTransform(py, [-0.5, 0.5], [10, -10]);
  const textX = useTransform(px, [-0.5, 0.5], [-7, 7]);
  const textY = useTransform(py, [-0.5, 0.5], [-4, 4]);

  const onPointerMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    mx.set(e.clientX / window.innerWidth - 0.5);
    my.set(e.clientY / window.innerHeight - 0.5);
  };

  return (
    <section
      ref={ref}
      onPointerMove={onPointerMove}
      className="grain relative flex h-[100svh] min-h-[600px] w-full flex-col justify-end overflow-hidden bg-ink"
    >
      {/* Camada de imagem */}
      <motion.div
        style={{ y: imgY, scale: imgScale }}
        className="absolute inset-0 will-change-transform"
      >
        <motion.div
          style={{ x: layerX, y: layerY }}
          className="absolute -inset-[3%]"
        >
          <motion.div
            initial={{ scale: 1.18 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.6, ease: EASE, delay: introDelay - 0.4 }}
            className="relative h-full w-full"
          >
            <Image
              src={img.heroFacade}
              alt="Residência contemporânea com esquadrias de alumínio pretas ao entardecer"
              fill
              priority
              fetchPriority="high"
              quality={82}
              sizes="100vw"
              placeholder="blur"
              blurDataURL={BLUR}
              className="object-cover object-center"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Tratamento de luz */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/25" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/25 to-transparent" />
      <motion.div
        style={{ opacity: veil }}
        className="pointer-events-none absolute inset-0 bg-ink"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

      {/* Conteúdo */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 px-[var(--shell)] pb-16 md:pb-24"
      >
        <motion.div style={{ x: textX, y: textY }}>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: introDelay }}
            className="eyebrow mb-7 flex items-center gap-3 md:mb-9"
          >
            <span className="h-px w-8 bg-brass md:w-12" />
            Esquadrias de alumínio sob medida
          </motion.p>

          <h1 className="h-display max-w-[16ch] text-[clamp(2.9rem,10.5vw,8.6rem)] text-chalk">
            {LINES.map((line, i) => (
              <span key={line} className="mask-line">
                <motion.span
                  className="block"
                  initial={{ y: "118%", opacity: 0, filter: "blur(12px)" }}
                  animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                  transition={{
                    duration: 1.5,
                    ease: EASE,
                    delay: introDelay + 0.08 + i * 0.11,
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 22, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.2, ease: EASE, delay: introDelay + 0.5 }}
            className="copy mt-8 max-w-[46ch] text-[15px] md:mt-10 md:text-lg"
          >
            Soluções completas em esquadrias de alumínio sob medida para
            projetos residenciais e comerciais — do desenho executivo à
            instalação final, sem intermediários.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: introDelay + 0.65 }}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5 md:mt-12"
          >
            <Button href="/contato" variant="solid" size="lg" className="w-full sm:w-auto">
              Solicitar orçamento
            </Button>
            <Button href="/projetos" variant="outline" size="lg" className="w-full sm:w-auto">
              Conheça nossos projetos
            </Button>
          </motion.div>
        </motion.div>

        {/* Rodapé do hero */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, ease: EASE, delay: introDelay + 0.95 }}
          className="mt-14 hidden items-end justify-between border-t border-chalk/[0.09] pt-6 md:flex"
        >
          <dl className="flex items-center gap-10 lg:gap-16">
            {META.map((m) => (
              <div key={m.k}>
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-silver">
                  {m.k}
                </dt>
                <dd className="font-display mt-1.5 text-lg font-light text-chalk">
                  {m.v}
                </dd>
              </div>
            ))}
          </dl>

          <a
            href="#diferenciais"
            className="group flex items-center gap-4 text-silver transition-colors hover:text-chalk"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
              Role para explorar
            </span>
            <span className="relative block h-9 w-px overflow-hidden bg-chalk/20">
              <motion.span
                className="absolute inset-x-0 top-0 block h-3 bg-brass"
                animate={{ y: [-12, 36] }}
                transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
