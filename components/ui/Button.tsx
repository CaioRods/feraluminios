"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Magnetic } from "./Magnetic";
import { cn } from "@/lib/utils";

type Variant = "solid" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-[3px] font-mono uppercase tracking-[0.16em] transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] select-none";

const sizes: Record<Size, string> = {
  sm: "h-10 px-5 text-[10px]",
  md: "h-12 px-7 text-[11px] md:h-[52px] md:px-8",
  lg: "h-14 px-8 text-[11px] md:h-16 md:px-11 md:text-xs",
};

const variants: Record<Variant, string> = {
  solid: "bg-chalk text-ink hover:text-ink",
  outline: "border border-chalk/25 text-chalk hover:text-ink hover:border-chalk",
  ghost: "text-chalk hover:text-brass px-0",
};

function Inner({
  children,
  variant,
  arrow,
}: {
  children: ReactNode;
  variant: Variant;
  arrow: boolean;
}) {
  return (
    <>
      {/* Preenchimento que sobe no hover */}
      {variant !== "ghost" && (
        <span
          aria-hidden
          className={cn(
            "absolute inset-0 origin-bottom scale-y-0 transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:scale-y-100",
            variant === "solid" ? "bg-brass" : "bg-chalk",
          )}
        />
      )}
      <span className="relative z-10 whitespace-nowrap">{children}</span>
      {arrow && (
        <span
          aria-hidden
          className="relative z-10 block h-[9px] w-[14px] overflow-hidden"
        >
          <svg
            viewBox="0 0 14 9"
            fill="none"
            className="absolute inset-0 h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-[18px]"
          >
            <path
              d="M0 4.5h12M8.5 1l3.5 3.5L8.5 8"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </svg>
          <svg
            viewBox="0 0 14 9"
            fill="none"
            className="absolute inset-0 h-full w-full -translate-x-[18px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-0"
          >
            <path
              d="M0 4.5h12M8.5 1l3.5 3.5L8.5 8"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </svg>
        </span>
      )}
    </>
  );
}

export function Button({
  children,
  href,
  variant = "outline",
  size = "md",
  arrow = true,
  magnetic = true,
  className,
  external,
  onClick,
  type = "button",
  cursorLabel,
}: {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  magnetic?: boolean;
  className?: string;
  external?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
  cursorLabel?: string;
}) {
  const classes = cn(base, sizes[size], variants[variant], className);

  const content = <Inner variant={variant} arrow={arrow}>{children}</Inner>;

  const node = href ? (
    external ? (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        data-cursor-label={cursorLabel}
      >
        {content}
      </a>
    ) : (
      <Link href={href} className={classes} data-cursor-label={cursorLabel}>
        {content}
      </Link>
    )
  ) : (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      data-cursor-label={cursorLabel}
    >
      {content}
    </button>
  );

  return magnetic ? <Magnetic strength={0.22}>{node}</Magnetic> : node;
}
