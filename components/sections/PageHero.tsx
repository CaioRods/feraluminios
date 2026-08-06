"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { BLUR } from "@/lib/images";
import { EASE } from "@/lib/utils";
import { introDelay } from "@/lib/intro";

export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  imageAlt,
  meta,
  breadcrumb,
  height = "tall",
}: {
  eyebrow: string;
  title: string | string[];
  lead?: string;
  image: string;
  imageAlt: string;
  meta?: { k: string; v: string }[];
  breadcrumb?: { label: string; href: string }[];
  height?: "tall" | "short";
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "26%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const veil = useTransform(scrollYProgress, [0, 1], [0, 0.45]);

  const lines = Array.isArray(title) ? title : [title];

  return (
    <section
      ref={ref}
      className={`grain relative flex w-full flex-col justify-end overflow-hidden bg-ink ${
        height === "tall"
          ? "min-h-[74svh] pt-[var(--nav-h)] md:min-h-[84svh]"
          : "min-h-[58svh] pt-[var(--nav-h)] md:min-h-[64svh]"
      }`}
    >
      <motion.div style={{ y }} className="absolute inset-0">
        <motion.div
          initial={{ scale: 1.14 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: EASE, delay: 0.05 }}
          className="relative h-full w-full"
        >
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            quality={80}
            sizes="100vw"
            placeholder="blur"
            blurDataURL={BLUR}
            className="object-cover"
          />
        </motion.div>
      </motion.div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/35" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/80 to-transparent" />
      <motion.div style={{ opacity: veil }} className="pointer-events-none absolute inset-0 bg-ink" />

      <motion.div style={{ opacity }} className="relative z-10 px-[var(--shell)] pb-14 md:pb-20">
        {breadcrumb && (
          <nav aria-label="Trilha" className="mb-7 flex flex-wrap items-center gap-2">
            {breadcrumb.map((b, i) => (
              <span key={b.href} className="flex items-center gap-2">
                {i > 0 && <span className="text-silver/40">/</span>}
                <Link
                  href={b.href}
                  className="font-mono text-[10px] uppercase tracking-[0.18em] text-silver transition-colors hover:text-brass"
                >
                  {b.label}
                </Link>
              </span>
            ))}
          </nav>
        )}

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
          className="eyebrow mb-6 flex items-center gap-3"
        >
          <span className="h-px w-8 bg-brass md:w-12" />
          {eyebrow}
        </motion.p>

        <h1 className="h-display max-w-[18ch] text-[clamp(2.4rem,8vw,6.4rem)] text-chalk">
          {lines.map((line, i) => (
            <span key={line} className="mask-line">
              <motion.span
                className="block"
                initial={{ y: "116%", opacity: 0, filter: "blur(10px)" }}
                animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                transition={{
                  duration: 1.4,
                  ease: EASE,
                  delay: Math.min(introDelay, 0.28) + i * 0.1,
                }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        {lead && (
          <motion.p
            initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.5 }}
            className="copy mt-7 max-w-[52ch] text-[15px] md:text-lg"
          >
            {lead}
          </motion.p>
        )}

        {meta && (
          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.72 }}
            className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-chalk/[0.09] pt-7 sm:flex sm:flex-wrap sm:gap-x-14"
          >
            {meta.map((m) => (
              <div key={m.k}>
                <dt className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-silver">
                  {m.k}
                </dt>
                <dd className="font-display mt-1.5 text-base font-light text-chalk md:text-lg">
                  {m.v}
                </dd>
              </div>
            ))}
          </motion.dl>
        )}
      </motion.div>
    </section>
  );
}
