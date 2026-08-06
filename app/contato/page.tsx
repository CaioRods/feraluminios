import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { QuoteForm } from "@/components/sections/QuoteForm";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal } from "@/components/ui/Reveal";
import { img } from "@/lib/images";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contato e orçamento",
  description:
    "Solicite um orçamento de esquadrias de alumínio. Resposta com proposta técnica em até dois dias úteis. Atendimento em sete estados.",
  alternates: { canonical: "/contato" },
  openGraph: {
    title: `Contato · ${site.name}`,
    description: "Peça seu orçamento de esquadrias de alumínio sob medida.",
    url: `${site.url}/contato`,
  },
};

const canais = [
  {
    label: "WhatsApp",
    value: site.phoneDisplay,
    href: whatsappLink("Olá! Vim pelo site da FER ALUMÍNIOS."),
    hint: "Resposta em minutos, em horário comercial",
  },
  {
    label: "E-mail",
    value: site.email,
    href: `mailto:${site.email}`,
    hint: "Ideal para enviar plantas e memoriais",
  },
  {
    label: "Instagram",
    value: site.instagramHandle,
    href: site.instagram,
    hint: "Obras novas toda semana",
  },
];

export default function ContatoPage() {
  return (
    <>
      <PageHero
        height="short"
        eyebrow="Orçamento"
        title={["Comece pelo vão."]}
        lead="Envie a planta, uma foto ou apenas a medida aproximada. Devolvemos uma proposta técnica com linha de perfil, vidro e prazo em até dois dias úteis."
        image={img.windowLoft}
        imageAlt="Ambiente com pé-direito duplo e esquadrias de alumínio de piso a teto"
        breadcrumb={[
          { label: "Início", href: "/" },
          { label: "Contato", href: "/contato" },
        ]}
      />

      <section className="bg-ink py-20 md:py-28">
        <div className="px-[var(--shell)]">
          <div className="grid gap-14 lg:grid-cols-[1.25fr_0.85fr] lg:gap-20">
            {/* Formulário */}
            <div>
              <Reveal kind="fade">
                <p className="eyebrow mb-6 flex items-center gap-3">
                  <span className="h-px w-8 bg-brass" />
                  Solicitar orçamento
                </p>
              </Reveal>
              <SplitHeading className="h-display mb-12 max-w-[16ch] text-[clamp(1.9rem,4vw,3rem)] text-chalk">
                Quatro campos e a gente já consegue começar.
              </SplitHeading>

              <QuoteForm />
            </div>

            {/* Canais e fábrica */}
            <aside className="lg:sticky lg:top-32 lg:self-start">
              <Reveal kind="up">
                <div className="rounded-[4px] border border-chalk/[0.07] bg-graphite/40 p-8 md:p-10">
                  <p className="eyebrow mb-8">Canais diretos</p>
                  <ul className="space-y-px">
                    {canais.map((c) => (
                      <li key={c.label} className="border-b border-chalk/[0.08] last:border-0">
                        <a
                          href={c.href}
                          target={c.href.startsWith("http") ? "_blank" : undefined}
                          rel="noopener noreferrer"
                          className="group block py-5"
                        >
                          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-silver">
                            {c.label}
                          </span>
                          <span className="font-display mt-2 block text-lg font-light text-chalk transition-colors duration-500 group-hover:text-brass">
                            {c.value}
                          </span>
                          <span className="mt-1.5 block text-[13px] text-silver/70">
                            {c.hint}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal kind="up" delay={0.1}>
                <div className="mt-6 overflow-hidden rounded-[4px] border border-chalk/[0.07]">
                  <MapEmbed
                    lat={site.geo.lat}
                    lng={site.geo.lng}
                    zoom={14}
                    className="h-56 w-full"
                    title="Mapa da fábrica FER ALUMÍNIOS"
                  />
                  <div className="bg-graphite/40 p-7">
                    <p className="eyebrow mb-4">Fábrica e showroom</p>
                    <address className="not-italic text-[14.5px] leading-relaxed text-mist/85">
                      {site.address.street}
                      <br />
                      {site.address.district}
                      <br />
                      {site.address.city} — {site.address.state}, {site.address.zip}
                    </address>
                    <p className="mt-5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-silver">
                      {site.hours}
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal kind="up" delay={0.16}>
                <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[4px] border border-chalk/[0.07]">
                  <div className="bg-graphite/40 p-6">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-silver">
                      Resposta
                    </dt>
                    <dd className="font-display mt-2 text-2xl font-light text-chalk">
                      48h
                    </dd>
                  </div>
                  <div className="bg-graphite/40 p-6">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-silver">
                      Visita técnica
                    </dt>
                    <dd className="font-display mt-2 text-2xl font-light text-chalk">
                      Sem custo
                    </dd>
                  </div>
                </dl>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
