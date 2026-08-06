"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { nav, site, whatsappLink } from "@/lib/site";
import { img, BLUR } from "@/lib/images";
import { Monogram } from "@/components/brand/Monogram";
import { EASE } from "@/lib/utils";

/**
 * Menu em tela cheia — pensado para o polegar: alvos de 64 px, tipografia
 * grande e uma imagem de apoio que dá profundidade sem pesar.
 */
export function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.85, ease: EASE }}
      className="fixed inset-0 z-[95] flex flex-col bg-ink lg:hidden"
    >
      {/* Fundo */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={img.nightHouse}
          alt=""
          fill
          sizes="100vw"
          placeholder="blur"
          blurDataURL={BLUR}
          className="object-cover opacity-[0.18]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/85 to-ink" />
      </div>

      <div className="relative flex flex-1 flex-col justify-between overflow-y-auto px-[var(--shell)] pb-10 pt-[calc(var(--nav-h)+2.5rem)]">
        <nav className="flex flex-col">
          {nav.map((item, i) => (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18 + i * 0.06, duration: 0.85, ease: EASE }}
              className="border-b border-chalk/[0.07]"
            >
              <Link
                href={item.href}
                onClick={onClose}
                className="flex min-h-[68px] items-center justify-between gap-4 py-2 active:opacity-60"
              >
                <span className="font-display text-[2rem] font-light tracking-[-0.03em] text-chalk">
                  {item.label}
                </span>
                <span className="font-mono text-[10px] text-silver">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </Link>
            </motion.div>
          ))}
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.9, ease: EASE }}
          className="mt-12 space-y-6"
        >
          <Link
            href="/contato"
            onClick={onClose}
            className="flex h-16 w-full items-center justify-center rounded-[3px] bg-chalk font-mono text-[11px] uppercase tracking-[0.18em] text-ink active:scale-[0.985] transition-transform"
          >
            Solicitar orçamento
          </Link>

          <div className="flex flex-col gap-2.5">
            <a
              href={whatsappLink("Olá! Vim pelo site da FER ALUMÍNIOS.")}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist"
            >
              WhatsApp · {site.phoneDisplay}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist"
            >
              {site.email}
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist"
            >
              Instagram · {site.instagramHandle}
            </a>
          </div>

          <div className="flex items-center gap-3 pt-2 text-silver/60">
            <Monogram className="h-5 w-5" />
            <span className="font-mono text-[10px] tracking-[0.16em]">
              FABRICAÇÃO PRÓPRIA · DESDE 2007
            </span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
