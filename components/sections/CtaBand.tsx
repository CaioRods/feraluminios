"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Button } from "@/components/ui/Button";
import { img, BLUR } from "@/lib/images";
import { EASE } from "@/lib/utils";

const LINES = ["Mais que esquadrias,", "entregamos qualidade", "e confiança."];

export function CtaBand() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);

  return (
    <section
      ref={ref}
      className="grain relative flex min-h-[78svh] items-center overflow-hidden bg-ink py-24 md:min-h-[86svh]"
    >
      <motion.div style={{ y, scale }} className="absolute -inset-y-[8%] inset-x-0">
        <Image
          src={img.nightHouse}
          alt="Fachada residencial iluminada com esquadrias de alumínio"
          fill
          sizes="100vw"
          quality={80}
          placeholder="blur"
          blurDataURL={BLUR}
          className="object-cover"
        />
      </motion.div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-ink/25" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-ink/45" />

      <div className="relative z-10 w-full px-[var(--shell)]">
        <h2 className="h-display max-w-[18ch] text-[clamp(2.2rem,6.6vw,5.4rem)] text-chalk">
          {LINES.map((line, i) => (
            <span key={line} className="mask-line">
              <motion.span
                className="block"
                initial={{ y: "115%", opacity: 0 }}
                whileInView={{ y: "0%", opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.3, ease: EASE, delay: i * 0.1 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.35 }}
          className="copy mt-8 max-w-[46ch] text-[15px] md:text-lg"
        >
          Envie a planta, uma foto do vão ou só a ideia. Respondemos com uma
          proposta técnica em até dois dias úteis.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.48 }}
          className="mt-11 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5"
        >
          <Button href="/contato" variant="solid" size="lg" className="w-full sm:w-auto">
            Fale conosco
          </Button>
          <Button
            href="/produtos"
            variant="outline"
            size="lg"
            className="w-full sm:w-auto"
          >
            Ver linha completa
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
