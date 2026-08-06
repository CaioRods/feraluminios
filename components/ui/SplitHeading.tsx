"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import { cn } from "@/lib/utils";

/**
 * Título com revelação linha a linha.
 *
 * O texto vai completo no HTML (SEO e leitores de tela intactos); o
 * SplitType quebra em linhas no cliente, cada linha ganha uma máscara de
 * overflow e sobe com stagger conduzido pelo ScrollTrigger.
 *
 * Re-divide no resize e espera as fontes carregarem — sem salto de layout.
 */
export function SplitHeading({
  children,
  as: Tag = "h2",
  className,
  delay = 0,
  stagger = 0.09,
  start = "top 82%",
  once = true,
  blur = true,
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  start?: string;
  once?: boolean;
  blur?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.opacity = "1";
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    let split: SplitType | null = null;
    let ctx: gsap.Context | null = null;
    let raf = 0;
    let isCleaningUp = false;

    const build = () => {
      if (isCleaningUp) return;

      try {
        ctx?.revert();
        split?.revert();
      } catch {
        // Ignore revert errors during cleanup
      }

      if (!el || !el.parentElement) return;

      split = new SplitType(el, { types: "lines", lineClass: "fer-line" });

      const lines = split.lines ?? [];
      if (!lines.length) return;

      lines.forEach((line) => {
        if (!line.parentNode) return;

        // Check if already wrapped
        if (line.parentElement?.classList.contains("mask-line")) return;

        const mask = document.createElement("span");
        mask.className = "mask-line";
        line.parentNode.insertBefore(mask, line);
        mask.appendChild(line);
        (line as HTMLElement).style.display = "block";
        (line as HTMLElement).style.willChange = "transform, opacity, filter";
      });

      el.style.opacity = "1";

      ctx = gsap.context(() => {
        gsap.from(lines, {
          yPercent: 118,
          opacity: 0,
          filter: blur ? "blur(10px)" : "blur(0px)",
          duration: 1.25,
          delay,
          ease: "expo.out",
          stagger,
          scrollTrigger: {
            trigger: el,
            start,
            once,
          },
          onComplete: () => {
            lines.forEach((l) => {
              if (l && (l as HTMLElement).parentElement) {
                (l as HTMLElement).style.willChange = "auto";
              }
            });
          },
        });
      }, el);
    };

    const start2 = () => {
      raf = requestAnimationFrame(build);
    };

    if (document.fonts?.status === "loaded") start2();
    else document.fonts?.ready.then(start2).catch(start2);

    let resizeTimer = 0;
    let lastWidth = window.innerWidth;
    const onResize = () => {
      if (Math.abs(window.innerWidth - lastWidth) < 40) return;
      lastWidth = window.innerWidth;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(build, 220);
    };
    window.addEventListener("resize", onResize);

    return () => {
      isCleaningUp = true;
      window.removeEventListener("resize", onResize);
      window.clearTimeout(resizeTimer);
      cancelAnimationFrame(raf);
      try {
        ctx?.revert();
        split?.revert();
      } catch {
        // Ignore cleanup errors
      }
    };
  }, [delay, stagger, start, once, blur]);

  return (
    <Tag
      ref={ref as React.Ref<HTMLHeadingElement>}
      data-split=""
      className={cn(className)}
      style={{ opacity: 0 }}
    >
      {children}
    </Tag>
  );
}
