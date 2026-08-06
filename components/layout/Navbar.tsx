"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Wordmark } from "@/components/brand/Wordmark";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "./MobileMenu";
import { nav } from "@/lib/site";
import { cn, EASE } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 24);
    if (open) return;
    setHidden(y > 560 && y > prev && y - prev > 4);
  });

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    // Âncoras da home ("/#diferenciais") não têm estado ativo próprio.
    if (href.startsWith("/#")) return false;
    return pathname.startsWith(href);
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden ? -100 : 0, opacity: 1 }}
        transition={{ duration: 1, ease: EASE, delay: hidden ? 0 : 0.1 }}
        className={cn(
          "fixed inset-x-0 top-0 z-[100] transition-[background-color,backdrop-filter,border-color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
          solid && !open
            ? "glass border-b border-chalk/[0.07]"
            : "border-b border-transparent",
        )}
        style={{ height: "var(--nav-h)" }}
      >
        <div className="mx-auto flex h-full items-center justify-between px-[var(--shell)]">
          {/* Marca */}
          <Link
            href="/"
            aria-label="FER ALUMÍNIOS — início"
            className="group relative z-10 shrink-0"
            data-cursor-label="Início"
          >
            <Wordmark className="text-chalk transition-opacity duration-500 group-hover:opacity-70" />
          </Link>

          {/* Navegação desktop — em fluxo, então nunca colide com a marca */}
          <nav className="hidden flex-1 items-center justify-center gap-7 lg:flex xl:gap-11">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group relative font-mono text-[10.5px] uppercase tracking-[0.2em] transition-colors duration-500",
                  isActive(item.href) ? "text-chalk" : "text-mist/70 hover:text-chalk",
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute -bottom-1.5 left-0 h-px w-full origin-left bg-brass transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
                    isActive(item.href)
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100",
                  )}
                />
              </Link>
            ))}
          </nav>

          {/* Ações */}
          <div className="flex items-center gap-4">
            <div className="hidden md:block">
              <Button href="/contato" variant="outline" size="sm" arrow={false}>
                Orçamento
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              className="relative z-10 -mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
            >
              <span className="relative block h-[9px] w-6">
                <motion.span
                  animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="absolute left-0 top-0 block h-px w-full bg-chalk"
                />
                <motion.span
                  animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="absolute bottom-0 left-0 block h-px w-full bg-chalk"
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>{open && <MobileMenu onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
}
