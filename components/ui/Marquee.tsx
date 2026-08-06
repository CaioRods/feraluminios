"use client";

import { cn } from "@/lib/utils";

/**
 * Faixa em movimento contínuo — CSS puro (transform), sem custo de JS.
 * O conteúdo é duplicado e o track anda -50%, produzindo um loop perfeito.
 */
export function Marquee({
  items,
  duration = 46,
  className,
  separator = "—",
}: {
  items: string[];
  duration?: number;
  className?: string;
  separator?: string;
}) {
  const row = [...items, ...items];

  return (
    <div
      className={cn("relative overflow-hidden py-6", className)}
      aria-hidden
      style={
        {
          maskImage:
            "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
        } as React.CSSProperties
      }
    >
      <div
        className="marquee-track flex w-max items-center"
        style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
      >
        {row.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="font-display text-[clamp(1.6rem,3.6vw,3rem)] font-light tracking-[-0.02em] text-chalk/[0.14] whitespace-nowrap">
              {item}
            </span>
            <span className="mx-8 text-brass/40 md:mx-14">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
