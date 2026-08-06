import { cn } from "@/lib/utils";

/**
 * Mapa leve, sem SDK e sem chave de API — iframe do OpenStreetMap com
 * tratamento de cor para casar com a paleta escura. Carrega em lazy,
 * então não entra na conta do LCP.
 */
export function MapEmbed({
  lat,
  lng,
  zoom = 14,
  className,
  title,
}: {
  lat: number;
  lng: number;
  zoom?: number;
  className?: string;
  title: string;
}) {
  const d = 0.055 / Math.max(1, zoom - 11);
  const bbox = [lng - d * 1.6, lat - d, lng + d * 1.6, lat + d]
    .map((n) => n.toFixed(5))
    .join("%2C");

  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`;

  return (
    <div className={cn("relative overflow-hidden bg-graphite", className)}>
      <iframe
        title={title}
        src={src}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-full w-full border-0 opacity-70 [filter:invert(1)_hue-rotate(180deg)_saturate(0.15)_contrast(0.92)_brightness(0.95)]"
      />
      <div className="pointer-events-none absolute inset-0 bg-ink/25 mix-blend-multiply" />
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-chalk/[0.06]" />
    </div>
  );
}
