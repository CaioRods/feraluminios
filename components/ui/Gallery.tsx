"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BLUR } from "@/lib/images";
import { EASE, cn } from "@/lib/utils";

export type GalleryItem = { src: string; caption: string; span?: "wide" | "tall" | "auto" };

/** Galeria com abertura em tela cheia, navegação por teclado e gesto. */
export function Gallery({ items }: { items: GalleryItem[] }) {
  const [open, setOpen] = useState<number | null>(null);

  const go = useCallback(
    (dir: 1 | -1) =>
      setOpen((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open, go]);

  return (
    <>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-5">
        {items.map((it, i) => (
          <motion.figure
            key={`${it.src}-${i}`}
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: EASE, delay: (i % 2) * 0.08 }}
            className={cn("group", it.span === "wide" && "md:col-span-2")}
          >
            <button
              type="button"
              onClick={() => setOpen(i)}
              data-cursor="media"
              data-cursor-label="Ampliar"
              className="relative block w-full overflow-hidden rounded-[4px] bg-graphite"
            >
              <span
                className={cn(
                  "relative block w-full",
                  it.span === "wide" ? "aspect-[16/9]" : "aspect-[4/3]",
                )}
              >
                <Image
                  src={it.src}
                  alt={it.caption}
                  fill
                  sizes={it.span === "wide" ? "92vw" : "(max-width: 768px) 92vw, 46vw"}
                  placeholder="blur"
                  blurDataURL={BLUR}
                  className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                />
              </span>
              <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-chalk/[0.07]" />
              <span className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/20" />
            </button>
            <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-silver/70">
              {it.caption}
            </figcaption>
          </motion.figure>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[9997] flex flex-col bg-ink/97 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-label="Galeria em tela cheia"
          >
            <div className="flex items-center justify-between px-[var(--shell)] py-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-silver">
                {String(open + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => setOpen(null)}
                aria-label="Fechar galeria"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-chalk/20 text-chalk transition-colors hover:border-brass hover:text-brass"
              >
                <svg viewBox="0 0 14 14" className="h-3.5 w-3.5" fill="none">
                  <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center px-4 pb-4 md:px-16">
              <motion.div
                key={open}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, ease: EASE }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.14}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) go(1);
                  if (info.offset.x > 80) go(-1);
                }}
                className="relative h-full w-full"
              >
                <Image
                  src={items[open].src}
                  alt={items[open].caption}
                  fill
                  sizes="100vw"
                  quality={88}
                  className="object-contain"
                />
              </motion.div>

              {([-1, 1] as const).map((dir) => (
                <button
                  key={dir}
                  type="button"
                  onClick={() => go(dir)}
                  aria-label={dir === -1 ? "Imagem anterior" : "Próxima imagem"}
                  className={cn(
                    "absolute top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-chalk/20 text-chalk transition-colors hover:border-brass hover:text-brass md:flex",
                    dir === -1 ? "left-3" : "right-3",
                  )}
                >
                  <svg
                    viewBox="0 0 14 9"
                    className={cn("h-2.5 w-4", dir === -1 && "rotate-180")}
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

            <p className="px-[var(--shell)] pb-8 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-silver">
              {items[open].caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
