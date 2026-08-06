"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { projects, projectCategories } from "@/lib/projects";
import { BLUR } from "@/lib/images";
import { EASE, cn } from "@/lib/utils";

export function ProjectsGrid() {
  const [filter, setFilter] = useState("Todos");

  const list = useMemo(
    () => (filter === "Todos" ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <section className="bg-ink py-16 md:py-24">
      <div className="px-[var(--shell)]">
        {/* Filtros */}
        <div className="no-scrollbar mb-10 flex gap-2 overflow-x-auto border-b border-chalk/[0.08] pb-5 md:mb-16 md:gap-3">
          {projectCategories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              className={cn(
                "relative shrink-0 rounded-full border px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-all duration-500",
                filter === c
                  ? "border-brass bg-brass text-ink"
                  : "border-chalk/12 text-mist/80 hover:border-chalk/35 hover:text-chalk",
              )}
            >
              {c}
              <span className="ml-2 opacity-50">
                {c === "Todos"
                  ? projects.length
                  : projects.filter((p) => p.category === c).length}
              </span>
            </button>
          ))}
        </div>

        {/* Grade */}
        <motion.div layout className="grid gap-4 md:grid-cols-2 md:gap-6">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.article
                layout
                key={p.slug}
                initial={{ opacity: 0, y: 34, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.97, filter: "blur(6px)" }}
                transition={{ duration: 0.85, ease: EASE, delay: (i % 4) * 0.06 }}
                className={cn(i % 3 === 0 && "md:col-span-2")}
              >
                <Link
                  href={`/projetos/${p.slug}`}
                  data-cursor="media"
                  data-cursor-label="Abrir"
                  className="group block overflow-hidden rounded-[4px] bg-graphite"
                >
                  <div
                    className={cn(
                      "relative w-full overflow-hidden",
                      i % 3 === 0 ? "aspect-[16/10] md:aspect-[21/9]" : "aspect-[4/3]",
                    )}
                  >
                    <Image
                      src={p.cover}
                      alt={`${p.title} — ${p.subtitle}`}
                      fill
                      sizes={i % 3 === 0 ? "100vw" : "(max-width: 768px) 92vw, 48vw"}
                      placeholder="blur"
                      blurDataURL={BLUR}
                      className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/15 to-transparent opacity-90 transition-opacity duration-700 group-hover:opacity-100" />
                    <div className="absolute inset-0 ring-1 ring-inset ring-chalk/[0.07]" />

                    <span className="absolute left-5 top-5 glass rounded-full border border-chalk/15 px-4 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-chalk md:left-7 md:top-7">
                      {p.category}
                    </span>

                    <div className="absolute inset-x-5 bottom-5 md:inset-x-7 md:bottom-7">
                      <div className="flex items-end justify-between gap-5">
                        <div className="min-w-0">
                          <h2 className="font-display text-[clamp(1.35rem,3.2vw,2.1rem)] font-light leading-tight tracking-[-0.025em] text-chalk">
                            {p.title}
                          </h2>
                          <p className="mt-2 max-w-[46ch] text-[13.5px] leading-relaxed text-mist/75">
                            {p.subtitle}
                          </p>
                          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-silver/70">
                            {p.location} · {p.year}
                          </p>
                        </div>

                        <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-chalk/25 text-chalk transition-all duration-700 group-hover:border-brass group-hover:bg-brass group-hover:text-ink sm:flex">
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
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
