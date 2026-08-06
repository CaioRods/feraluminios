"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { featuredProducts } from "@/lib/products";
import { BLUR } from "@/lib/images";
import { EASE } from "@/lib/utils";

function SolutionCard({
  href,
  name,
  short,
  image,
  index,
}: {
  href: string;
  name: string;
  short: string;
  image: string;
  index: string;
}) {
  return (
    <RevealItem as="article" kind="mask" className="h-full">
      <Link
        href={href}
        data-cursor="media"
        data-cursor-label="Ver"
        className="group relative block h-full overflow-hidden rounded-[4px] bg-graphite"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden md:aspect-[3/4.1]">
          <motion.div
            className="absolute inset-0"
            whileHover={{ scale: 1.07 }}
            transition={{ duration: 1.1, ease: EASE }}
          >
            <Image
              src={image}
              alt={`${name} — FER ALUMÍNIOS`}
              fill
              sizes="(max-width: 768px) 92vw, (max-width: 1280px) 33vw, 28vw"
              placeholder="blur"
              blurDataURL={BLUR}
              className="object-cover"
            />
          </motion.div>

          {/* Véu que escurece no hover */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent opacity-90 transition-opacity duration-700 group-hover:opacity-100" />
          <div className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/35" />
          <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-chalk/[0.07]" />

          {/* Índice */}
          <span className="absolute left-5 top-5 font-mono text-[10px] tracking-[0.2em] text-chalk/60 md:left-7 md:top-7">
            {index}
          </span>

          {/* Conteúdo que sobe */}
          <div className="absolute inset-x-5 bottom-5 md:inset-x-7 md:bottom-7">
            <div className="flex items-end justify-between gap-4">
              <div className="min-w-0">
                <h3 className="font-display text-[1.05rem] uppercase tracking-[0.13em] text-chalk md:text-[1.15rem]">
                  {name}
                </h3>
                <p className="mt-2 max-h-0 overflow-hidden text-[13.5px] leading-relaxed text-mist/85 opacity-0 transition-all duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:max-h-24 group-hover:opacity-100">
                  {short}
                </p>
              </div>

              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-chalk/35 text-chalk transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-brass group-hover:bg-brass group-hover:text-ink md:h-12 md:w-12">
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
        </div>
      </Link>
    </RevealItem>
  );
}

export function Solutions() {
  return (
    <section id="solucoes" className="scroll-mt-24 bg-ink py-24 md:py-32 lg:py-40">
      <div className="px-[var(--shell)]">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,2.1fr)] lg:gap-16 xl:gap-24">
          {/* Coluna de texto */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal kind="fade">
              <p className="eyebrow mb-7 flex items-center gap-3">
                <span className="h-px w-8 bg-brass" />
                Nossas soluções
              </p>
            </Reveal>

            <SplitHeading className="h-display text-[clamp(2rem,4.4vw,3.4rem)] text-chalk">
              Esquadrias que unem design, funcionalidade e durabilidade.
            </SplitHeading>

            <Reveal kind="up" delay={0.15}>
              <span className="mt-9 block h-px w-16 bg-chalk/20" />
              <p className="copy mt-8 max-w-[42ch] text-[15px]">
                Trabalhamos com uma linha completa de esquadrias de alumínio
                para todos os tipos de projeto — do apartamento compacto à
                fachada corporativa de oito pavimentos.
              </p>
              <div className="mt-10">
                <Button href="/produtos" variant="outline">
                  Conhecer soluções
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Trio de imagens */}
          <RevealGroup
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3"
            stagger={0.13}
          >
            {featuredProducts.map((p) => (
              <SolutionCard
                key={p.slug}
                href={`/produtos#${p.slug}`}
                name={p.name}
                short={p.short}
                image={p.image}
                index={p.index}
              />
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
