import { cn } from "@/lib/utils";

/**
 * Assinatura tipográfica da marca.
 *
 * FER        → display bold, caixa alta, tracking negativo (o nome do fundador
 *              é o que fica na memória).
 * ALUMÍNIOS  → display light, corpo menor, tracking largo (a especialidade
 *              acompanha, nunca compete).
 *
 * A leitura é sempre "FER" + "ALUMÍNIOS" — nunca "Fera".
 */
export function Wordmark({
  className,
  size = "md",
  as: Tag = "span",
}: {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  as?: "span" | "div" | "h1";
}) {
  const scale = {
    sm: "text-[0.9rem]",
    md: "text-[1.18rem] md:text-[1.32rem]",
    lg: "text-[2rem] md:text-[2.6rem]",
    xl: "text-[clamp(2.5rem,7vw,5.5rem)]",
  }[size];

  return (
    <Tag
      className={cn(
        "font-display inline-flex items-baseline whitespace-nowrap leading-none select-none",
        scale,
        className,
      )}
      aria-label="FER ALUMÍNIOS"
    >
      <span
        aria-hidden
        className="font-bold tracking-[-0.035em] text-current"
      >
        FER
      </span>
      <span
        aria-hidden
        className="ml-[0.42em] text-[0.72em] font-light tracking-[0.2em] opacity-90"
      >
        ALUMÍNIOS
      </span>
    </Tag>
  );
}
