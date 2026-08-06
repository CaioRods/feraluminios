"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

/**
 * Cursor customizado — um anel fino de 1px que se adapta ao elemento sob
 * o ponteiro. Renderiza apenas em dispositivos com ponteiro fino, então
 * não custa nada no mobile.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [mode, setMode] = useState<"idle" | "hover" | "media">("idle");
  const [visible, setVisible] = useState(false);
  const visibleRef = useRef(false);

  const show = (v: boolean) => {
    if (visibleRef.current === v) return;
    visibleRef.current = v;
    setVisible(v);
  };

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 900, damping: 60, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 900, damping: 60, mass: 0.35 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!mq.matches || reduced) return;
    setEnabled(true);
    document.documentElement.classList.add("cursor-none-desktop");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      show(true);
    };

    const over = (e: PointerEvent) => {
      const el = (e.target as HTMLElement)?.closest?.(
        "[data-cursor], a, button, input, textarea, select",
      ) as HTMLElement | null;
      if (!el) {
        setMode("idle");
        setLabel(null);
        return;
      }
      const custom = el.getAttribute("data-cursor");
      if (custom === "media") {
        setMode("media");
        setLabel(el.getAttribute("data-cursor-label"));
      } else {
        setMode("hover");
        setLabel(el.getAttribute("data-cursor-label"));
      }
    };

    const leave = () => show(false);
    const enter = () => show(true);

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter);

    return () => {
      document.documentElement.classList.remove("cursor-none-desktop");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerenter", enter);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!enabled) return null;

  const size = mode === "media" ? 92 : mode === "hover" ? 52 : 26;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block">
      {/* Ponto central — segue o ponteiro sem atraso */}
      <motion.div
        style={{ x, y }}
        className="absolute left-0 top-0"
        animate={{ opacity: visible && mode === "idle" ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      >
        <div className="-translate-x-1/2 -translate-y-1/2 h-1 w-1 rounded-full bg-chalk" />
      </motion.div>

      {/* Anel — chega com um leve atraso elástico */}
      <motion.div style={{ x: sx, y: sy }} className="absolute left-0 top-0">
        <motion.div
          className="-translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border border-chalk/40 backdrop-blur-[1px]"
          animate={{
            width: size,
            height: size,
            opacity: visible ? 1 : 0,
            backgroundColor:
              mode === "media" ? "rgba(191,163,115,0.14)" : "rgba(243,245,246,0.03)",
            borderColor:
              mode === "media" ? "rgba(191,163,115,0.6)" : "rgba(243,245,246,0.4)",
          }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          {label && (
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="font-mono text-[9px] uppercase tracking-[0.18em] text-chalk"
            >
              {label}
            </motion.span>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
