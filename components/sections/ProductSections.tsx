"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Button } from "@/components/ui/Button";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { products, type Product } from "@/lib/products";
import { BLUR } from "@/lib/images";
import { cn } from "@/lib/utils";

function Row({ p, i }: { p: Product; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const flip = i % 2 === 1;

  return (
    <section
      id={p.slug}
      className={cn(
        "scroll-mt-24 border-t border-chalk/[0.06] py-20 md:py-28",
        i % 2 === 0 ? "bg-ink" : "bg-ink-2",
      )}
    >
      <div className="px-[var(--shell)]">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Imagem */}
          <Reveal
            kind="mask"
            className={cn("order-1", flip && "lg:order-2")}
          >
            <div
              ref={ref}
              className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-graphite lg:aspect-[4/3.6]"
            >
              <motion.div style={{ y }} className="absolute -inset-y-[11%] inset-x-0">
                <Image
                  src={p.image}
                  alt={`${p.name} em alumínio — FER ALUMÍNIOS`}
                  fill
                  sizes="(max-width: 1024px) 92vw, 46vw"
                  placeholder="blur"
                  blurDataURL={BLUR}
                  className="object-cover"
                />
              </motion.div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent" />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-chalk/[0.07]" />
              <span className="absolute left-5 top-5 font-mono text-[10px] tracking-[0.2em] text-chalk/70 md:left-7 md:top-7">
                {p.index}
              </span>
            </div>
          </Reveal>

          {/* Texto */}
          <div className={cn("order-2", flip && "lg:order-1")}>
            <Reveal kind="fade">
              <p className="eyebrow mb-6 flex items-center gap-3">
                <span className="h-px w-8 bg-brass" />
                {p.short}
              </p>
            </Reveal>

            <SplitHeading className="h-display text-[clamp(2rem,4.6vw,3.4rem)] text-chalk">
              {p.name}
            </SplitHeading>

            <Reveal kind="up" delay={0.1}>
              <p className="copy mt-7 max-w-[50ch] text-[15px] md:text-base">
                {p.description}
              </p>
            </Reveal>

            <RevealGroup as="ul" className="mt-9 grid gap-px sm:grid-cols-2" stagger={0.06}>
              {p.lines.map((l) => (
                <RevealItem
                  as="li"
                  key={l}
                  kind="up"
                  className="flex items-center gap-3 py-2.5 text-[14px] text-mist/85"
                >
                  <span className="h-1 w-1 shrink-0 rounded-full bg-brass" />
                  {l}
                </RevealItem>
              ))}
            </RevealGroup>

            <Reveal kind="up" delay={0.14}>
              <dl className="mt-10 space-y-px border-t border-chalk/[0.08]">
                {p.specs.map((s) => (
                  <div
                    key={s.label}
                    className="flex flex-col gap-1 border-b border-chalk/[0.08] py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-silver">
                      {s.label}
                    </dt>
                    <dd className="text-[14px] text-chalk sm:text-right">{s.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-10">
                <Button href="/contato" variant="outline">
                  Orçar {p.name.toLowerCase()}
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProductSections() {
  return (
    <>
      {products.map((p, i) => (
        <Row key={p.slug} p={p} i={i} />
      ))}
    </>
  );
}
