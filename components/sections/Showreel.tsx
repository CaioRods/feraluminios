"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { img, BLUR } from "@/lib/images";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Bastidores da fábrica.
 *
 * O bloco entra estreito e cresce até a largura total conforme o scroll —
 * o "vídeo abrindo" pedido no briefing. Se houver um arquivo em
 * `/media/showreel.mp4` (ou NEXT_PUBLIC_SHOWREEL_URL), ele assume o lugar
 * do poster automaticamente, em autoplay silencioso e loop. Sem arquivo,
 * o poster permanece com movimento lento — nunca sobra um player quebrado.
 */
const SRC =
  process.env.NEXT_PUBLIC_SHOWREEL_URL ?? "/media/showreel.mp4";

const CHAPTERS = [
  "Corte e usinagem CNC",
  "Montagem em bancada",
  "Vidraçaria",
  "Logística",
  "Instalação em obra",
  "Vedação e acabamento",
];

export function Showreel() {
  const wrap = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [muted, setMuted] = useState(true);

  const { scrollYProgress } = useScroll({
    target: wrap,
    offset: ["start end", "end start"],
  });

  const width = useTransform(scrollYProgress, [0, 0.42], ["68%", "100%"]);
  const radius = useTransform(scrollYProgress, [0, 0.42], [10, 2]);
  const mediaY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const capOpacity = useTransform(scrollYProgress, [0.12, 0.32], [0, 1]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const ok = () => setReady(true);
    v.addEventListener("canplay", ok);
    return () => v.removeEventListener("canplay", ok);
  }, []);

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <section className="relative overflow-hidden bg-ink py-20 md:py-28">
      <div className="mb-12 px-[var(--shell)] md:mb-16">
        <Reveal kind="fade">
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-brass" />
            Dentro da fábrica
          </p>
        </Reveal>
      </div>

      <div ref={wrap} className="flex justify-center">
        <motion.div
          style={{ width, borderRadius: radius }}
          className="grain relative aspect-[16/10] overflow-hidden bg-graphite md:aspect-[21/9]"
        >
          <motion.div style={{ y: mediaY }} className="absolute -inset-y-[10%] inset-x-0">
            {/* Poster — sempre presente, garante LCP estável e zero CLS */}
            <motion.div
              className="absolute inset-0"
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image
                src={img.duskHouse}
                alt="Produção e instalação de esquadrias de alumínio na FER"
                fill
                sizes="100vw"
                placeholder="blur"
                blurDataURL={BLUR}
                className="object-cover"
              />
            </motion.div>

            <video
              ref={videoRef}
              src={SRC}
              autoPlay
              loop
              muted
              playsInline
              preload="none"
              poster={undefined}
              aria-hidden={!ready}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                ready ? "opacity-100" : "opacity-0"
              }`}
            />
          </motion.div>

          {/* Tratamento */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-ink/35" />
          <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-chalk/[0.08]" />

          {/* Legenda */}
          <motion.div
            style={{ opacity: capOpacity }}
            className="absolute inset-x-5 bottom-5 flex flex-wrap items-end justify-between gap-4 md:inset-x-10 md:bottom-9"
          >
            <div className="max-w-[34ch]">
              <p className="font-display text-[clamp(1.25rem,2.6vw,2.1rem)] font-light leading-tight text-chalk">
                Da barra bruta ao vão instalado — tudo acontece sob o mesmo
                teto.
              </p>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-mist/70">
                1.800 m² de área produtiva · São Paulo — SP
              </p>
            </div>

            {ready && (
              <button
                type="button"
                onClick={toggleSound}
                aria-label={muted ? "Ativar som" : "Desativar som"}
                className="glass flex h-12 items-center gap-3 rounded-full border border-chalk/20 px-5 font-mono text-[10px] uppercase tracking-[0.18em] text-chalk transition-colors hover:border-brass hover:text-brass"
              >
                <span className="flex h-2.5 items-end gap-[2px]">
                  {[6, 10, 4, 8].map((h, i) => (
                    <motion.span
                      key={i}
                      className="w-[2px] bg-current"
                      animate={muted ? { height: 3 } : { height: [3, h, 3] }}
                      transition={{
                        duration: 0.9 + i * 0.12,
                        repeat: muted ? 0 : Infinity,
                        ease: "easeInOut",
                      }}
                      style={{ height: 3 }}
                    />
                  ))}
                </span>
                {muted ? "Som" : "Mudo"}
              </button>
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* Etapas */}
      <div className="mt-10 overflow-hidden px-[var(--shell)] md:mt-14">
        <ul className="no-scrollbar flex gap-x-8 gap-y-3 overflow-x-auto md:flex-wrap md:justify-between">
          {CHAPTERS.map((c, i) => (
            <li
              key={c}
              className="flex shrink-0 items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-silver"
            >
              <span className="text-brass/70">
                {String(i + 1).padStart(2, "0")}
              </span>
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
