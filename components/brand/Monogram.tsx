import { cn } from "@/lib/utils";

/**
 * Símbolo FER — "Miter Mark".
 *
 * Um F construído com barras de seção retangular cujas extremidades são
 * cortadas a 45°: o corte de meia-esquadria, a operação que define a
 * fabricação de uma esquadria de alumínio.
 *
 * Nada de casas, telhados, ferramentas ou janelas literais — apenas
 * geometria de perfil extrudado. Funciona sozinho em favicon (16 px),
 * bordado, adesivo de veículo, placa e embalagem.
 */
export function Monogram({
  className,
  variant = "solid",
  title = "FER",
}: {
  className?: string;
  variant?: "solid" | "line";
  title?: string;
}) {
  const isLine = variant === "line";

  return (
    <svg
      viewBox="0 0 32 32"
      role="img"
      aria-label={title}
      className={cn("h-8 w-8", className)}
      fill="none"
    >
      {/* Montante — a alma do perfil */}
      <path
        d="M4.6 3.4h6.9v25.2H4.6z"
        fill={isLine ? "none" : "currentColor"}
        stroke={isLine ? "currentColor" : "none"}
        strokeWidth={isLine ? 1.4 : 0}
      />
      {/* Travessa superior, ponta cortada em meia-esquadria */}
      <path
        d="M11.5 3.4h16.9l-6.9 6.9H11.5z"
        fill={isLine ? "none" : "currentColor"}
        stroke={isLine ? "currentColor" : "none"}
        strokeWidth={isLine ? 1.4 : 0}
        opacity={isLine ? 1 : 0.92}
      />
      {/* Travessa intermediária, mesmo ângulo — o encaixe se repete */}
      <path
        d="M11.5 14.3h12.2l-6.9 6.9H11.5z"
        fill={isLine ? "none" : "currentColor"}
        stroke={isLine ? "currentColor" : "none"}
        strokeWidth={isLine ? 1.4 : 0}
        opacity={isLine ? 1 : 0.72}
      />
    </svg>
  );
}

/** Bloqueio de marca: símbolo + assinatura, para placas e uniformes. */
export function Lockup({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <Monogram className="h-7 w-7" />
      <span className="h-6 w-px bg-current opacity-20" />
      <span className="font-display inline-flex items-baseline text-[1.05rem] leading-none">
        <span className="font-bold tracking-[-0.035em]">FER</span>
        <span className="ml-[0.42em] text-[0.72em] font-light tracking-[0.2em]">
          ALUMÍNIOS
        </span>
      </span>
    </span>
  );
}
