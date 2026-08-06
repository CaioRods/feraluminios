"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { BLUR } from "@/lib/images";
import { cn } from "@/lib/utils";

/**
 * Comparador antes / depois.
 * Arraste com o ponteiro ou use as setas do teclado — o controle é um
 * slider real, então leitores de tela e navegação por teclado funcionam.
 */
export function BeforeAfter({
  before,
  after,
  beforeLabel = "Antes",
  afterLabel = "Depois",
  className,
}: {
  before: string;
  after: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);

  const update = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const next = ((clientX - r.left) / r.width) * 100;
    setPos(Math.min(100, Math.max(0, next)));
  }, []);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (!dragging.current) return;
      update(e.clientX);
    };
    const up = () => (dragging.current = false);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [update]);

  return (
    <div
      ref={ref}
      onPointerDown={(e) => {
        dragging.current = true;
        update(e.clientX);
      }}
      className={cn(
        "relative aspect-[16/10] w-full touch-pan-y select-none overflow-hidden rounded-[4px] bg-graphite md:aspect-[21/9]",
        className,
      )}
    >
      {/* Depois — camada de base */}
      <Image
        src={after}
        alt={afterLabel}
        fill
        sizes="(max-width: 1024px) 92vw, 80vw"
        placeholder="blur"
        blurDataURL={BLUR}
        className="object-cover"
      />

      {/* Antes — recortado */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <Image
          src={before}
          alt={beforeLabel}
          fill
          sizes="(max-width: 1024px) 92vw, 80vw"
          placeholder="blur"
          blurDataURL={BLUR}
          className="object-cover grayscale-[0.35] brightness-[0.82]"
        />
      </div>

      {/* Etiquetas */}
      <span className="glass pointer-events-none absolute left-4 top-4 rounded-full border border-chalk/15 px-4 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-chalk md:left-6 md:top-6">
        {beforeLabel}
      </span>
      <span className="glass pointer-events-none absolute right-4 top-4 rounded-full border border-chalk/15 px-4 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-chalk md:right-6 md:top-6">
        {afterLabel}
      </span>

      {/* Alça */}
      <div
        className="pointer-events-none absolute inset-y-0 z-10 w-px bg-chalk/80"
        style={{ left: `${pos}%` }}
      >
        <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-chalk/40 bg-ink/70 backdrop-blur-md">
          <svg viewBox="0 0 22 10" className="h-2.5 w-5 text-chalk" fill="none">
            <path d="M7 1 3 5l4 4M15 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`Comparar ${beforeLabel} e ${afterLabel}`}
        className="absolute inset-x-0 bottom-0 z-20 h-10 w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
