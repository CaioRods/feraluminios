"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Monogram } from "@/components/brand/Monogram";
import { EASE } from "@/lib/utils";

/**
 * Abertura da experiência — 1,6 s, uma única vez por sessão.
 * Pula automaticamente com `prefers-reduced-motion` e nunca aparece em
 * navegações internas, para não atrapalhar quem já está no site.
 */
export function Preloader() {
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("fer:intro");
    if (reduced || seen) return;

    setShow(true);
    sessionStorage.setItem("fer:intro", "1");
    document.documentElement.style.overflow = "hidden";

    const started = performance.now();
    const DURATION = 1500;
    let frame = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - started) / DURATION);
      // easeOutExpo aplicado ao número
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setProgress(Math.round(eased * 100));
      if (t < 1) frame = requestAnimationFrame(tick);
      else {
        document.documentElement.style.overflow = "";
        setTimeout(() => setShow(false), 260);
      }
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[9998] flex flex-col items-center justify-center bg-ink"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 1, ease: EASE }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="flex flex-col items-center gap-7"
          >
            <Monogram className="h-10 w-10 text-chalk" />
            <div className="font-display flex items-baseline text-chalk">
              <span className="text-[1.35rem] font-bold tracking-[-0.035em]">FER</span>
              <span className="ml-[0.42em] text-[0.97rem] font-light tracking-[0.2em]">
                ALUMÍNIOS
              </span>
            </div>
          </motion.div>

          <div className="absolute bottom-10 left-[var(--shell)] right-[var(--shell)] flex items-end justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-silver">
              Fabricação própria
            </span>
            <span className="font-display text-[clamp(2rem,7vw,4rem)] font-light leading-none tabular-nums text-chalk/90">
              {String(progress).padStart(3, "0")}
            </span>
          </div>

          <div className="absolute bottom-0 left-0 h-px w-full bg-chalk/10">
            <motion.div
              className="h-full origin-left bg-brass"
              style={{ scaleX: progress / 100 }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
