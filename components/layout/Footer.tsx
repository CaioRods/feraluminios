import Link from "next/link";
import { site, whatsappLink } from "@/lib/site";
import { products } from "@/lib/products";
import { Monogram } from "@/components/brand/Monogram";
import { Wordmark } from "@/components/brand/Wordmark";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { Reveal } from "@/components/ui/Reveal";

const quickLinks = [
  { label: "Início", href: "/" },
  { label: "Sobre a FER", href: "/sobre" },
  { label: "Produtos", href: "/produtos" },
  { label: "Projetos", href: "/projetos" },
  { label: "Diferenciais", href: "/#diferenciais" },
  { label: "Contato", href: "/contato" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-chalk/[0.07] bg-ink-2">
      <div className="px-[var(--shell)] pb-10 pt-24 md:pt-32">
        {/* Chamada final */}
        <Reveal kind="blur">
          <div className="grid gap-10 border-b border-chalk/[0.07] pb-16 md:pb-20 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
            <div>
              <p className="eyebrow mb-6">Vamos conversar</p>
              <h2 className="h-display text-[clamp(2.2rem,6vw,4.6rem)] text-chalk">
                Conte o vão.
                <br />
                <span className="text-silver">Nós resolvemos o resto.</span>
              </h2>
            </div>
            <div className="flex flex-col gap-3">
              <a
                href={`mailto:${site.email}`}
                className="group flex items-center justify-between border-b border-chalk/10 py-4 transition-colors hover:border-brass/60"
              >
                <span className="font-display text-lg font-light text-chalk md:text-xl">
                  {site.email}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-silver transition-colors group-hover:text-brass">
                  E-mail
                </span>
              </a>
              <a
                href={whatsappLink("Olá! Vim pelo site da FER ALUMÍNIOS.")}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border-b border-chalk/10 py-4 transition-colors hover:border-brass/60"
              >
                <span className="font-display text-lg font-light text-chalk md:text-xl">
                  {site.phoneDisplay}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-silver transition-colors group-hover:text-brass">
                  WhatsApp
                </span>
              </a>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border-b border-chalk/10 py-4 transition-colors hover:border-brass/60"
              >
                <span className="font-display text-lg font-light text-chalk md:text-xl">
                  {site.instagramHandle}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-silver transition-colors group-hover:text-brass">
                  Instagram
                </span>
              </a>
            </div>
          </div>
        </Reveal>

        {/* Colunas */}
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.1fr_0.7fr_0.7fr_1.2fr] lg:gap-10">
          <div>
            <Wordmark className="text-chalk" size="md" />
            <p className="copy mt-6 max-w-xs text-sm">
              Esquadrias de alumínio sob medida, com fabricação própria e
              instalação da mesma equipe que produz. Residencial, comercial e
              corporativo.
            </p>
            <div className="mt-8 flex items-center gap-3 text-silver/60">
              <Monogram className="h-5 w-5" />
              <span className="font-mono text-[10px] tracking-[0.18em]">
                DESDE 2007
              </span>
            </div>
          </div>

          <nav aria-label="Links rápidos">
            <p className="eyebrow mb-6">Navegação</p>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-mist/80 transition-colors duration-300 hover:text-brass"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow mb-6">Soluções</p>
            <ul className="space-y-3">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/produtos#${p.slug}`}
                    className="text-sm text-mist/80 transition-colors duration-300 hover:text-brass"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-6">Fábrica</p>
            <address className="not-italic">
              <p className="text-sm leading-relaxed text-mist/80">
                {site.address.street}
                <br />
                {site.address.district}
                <br />
                {site.address.city} — {site.address.state}, {site.address.zip}
              </p>
              <p className="mt-4 font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.14em] text-silver">
                {site.hours}
              </p>
            </address>
            <div className="mt-6 overflow-hidden rounded-[3px] border border-chalk/[0.08]">
              <MapEmbed
                lat={site.geo.lat}
                lng={site.geo.lng}
                zoom={14}
                className="h-40 w-full"
                title="Localização da fábrica FER ALUMÍNIOS"
              />
            </div>
          </div>
        </div>

        {/* Rodapé legal */}
        <div className="flex flex-col gap-4 border-t border-chalk/[0.07] pt-8 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-silver/70">
            © {year} {site.legalName}. Todos os direitos reservados.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-silver/50">
            FER — de Fernando · ALUMÍNIOS — de ofício
          </p>
        </div>
      </div>

      {/* Assinatura em escala monumental */}
      <div
        aria-hidden
        className="pointer-events-none select-none overflow-hidden px-[var(--shell)]"
      >
        <span className="font-display block translate-y-[22%] text-[clamp(4rem,19vw,17rem)] font-bold leading-none tracking-[-0.05em] text-chalk/[0.035]">
          FER
          <span className="ml-[0.12em] text-[0.42em] font-light tracking-[0.16em]">
            ALUMÍNIOS
          </span>
        </span>
      </div>
    </footer>
  );
}
