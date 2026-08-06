import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { Gallery } from "@/components/ui/Gallery";
import { BeforeAfter } from "@/components/ui/BeforeAfter";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { projects, getProject } from "@/lib/projects";
import { BLUR } from "@/lib/images";
import { site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return { title: "Projeto não encontrado" };

  return {
    title: p.title,
    description: `${p.subtitle} ${p.intro}`.slice(0, 158),
    alternates: { canonical: `/projetos/${p.slug}` },
    openGraph: {
      type: "article",
      title: `${p.title} · ${site.name}`,
      description: p.subtitle,
      url: `${site.url}/projetos/${p.slug}`,
    },
  };
}

export default async function ProjetoPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.subtitle,
    url: `${site.url}/projetos/${project.slug}`,
    dateCreated: project.year,
    creator: { "@type": "Organization", name: site.name, url: site.url },
    locationCreated: { "@type": "Place", name: project.location },
    material: project.materials.map((m) => m.value),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        eyebrow={`${project.category} · ${project.year}`}
        title={project.title}
        lead={project.subtitle}
        image={project.hero}
        imageAlt={`${project.title} — ${project.subtitle}`}
        breadcrumb={[
          { label: "Início", href: "/" },
          { label: "Projetos", href: "/projetos" },
          { label: project.title, href: `/projetos/${project.slug}` },
        ]}
        meta={[
          { k: "Local", v: project.location },
          { k: "Escopo", v: project.area },
          { k: "Prazo", v: project.duration },
          { k: "Arquitetura", v: project.architect },
        ]}
      />

      {/* Narrativa */}
      <section className="bg-ink py-20 md:py-28">
        <div className="px-[var(--shell)]">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.3fr] lg:gap-20">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <Reveal kind="fade">
                <p className="eyebrow mb-6 flex items-center gap-3">
                  <span className="h-px w-8 bg-brass" />O projeto
                </p>
              </Reveal>
              <SplitHeading
                as="h2"
                className="h-display text-[clamp(1.7rem,3.4vw,2.6rem)] text-chalk"
              >
                {project.subtitle}
              </SplitHeading>
            </div>

            <div className="space-y-12">
              <Reveal kind="up">
                <p className="copy text-[15px] md:text-lg">{project.intro}</p>
              </Reveal>

              <div className="grid gap-10 sm:grid-cols-2">
                <Reveal kind="up" delay={0.06}>
                  <h3 className="eyebrow mb-4">O desafio</h3>
                  <p className="copy text-[14.5px]">{project.challenge}</p>
                </Reveal>
                <Reveal kind="up" delay={0.12}>
                  <h3 className="eyebrow mb-4">A solução</h3>
                  <p className="copy text-[14.5px]">{project.solution}</p>
                </Reveal>
              </div>

              <Reveal kind="up" delay={0.16}>
                <h3 className="eyebrow mb-5">Escopo executado</h3>
                <ul className="grid gap-px overflow-hidden rounded-[4px] border border-chalk/[0.07] sm:grid-cols-2">
                  {project.scope.map((s) => (
                    <li
                      key={s}
                      className="flex items-center gap-3 bg-graphite/40 px-5 py-4 text-[14px] text-mist/85"
                    >
                      <span className="h-1 w-1 shrink-0 rounded-full bg-brass" />
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Dados técnicos */}
      <section className="border-y border-chalk/[0.06] bg-ink-2 py-16 md:py-20">
        <div className="px-[var(--shell)]">
          <RevealGroup className="grid grid-cols-2 gap-8 lg:grid-cols-4" stagger={0.1}>
            {project.specs.map((s) => (
              <RevealItem key={s.label} kind="blur">
                <p className="font-display text-[clamp(1.6rem,4vw,2.8rem)] font-light leading-none tracking-[-0.03em] text-chalk">
                  {s.value}
                </p>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-silver">
                  {s.label}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Antes e depois */}
      <section className="bg-ink py-20 md:py-28">
        <div className="px-[var(--shell)]">
          <Reveal kind="fade">
            <p className="eyebrow mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-brass" />
              Antes e depois
            </p>
          </Reveal>
          <SplitHeading
            as="h2"
            className="h-display mb-10 max-w-[18ch] text-[clamp(1.8rem,4vw,3rem)] text-chalk"
          >
            A mesma obra, antes e depois da esquadria certa.
          </SplitHeading>
          <Reveal kind="mask">
            <BeforeAfter before={project.before} after={project.after} />
          </Reveal>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-silver/60">
            Arraste a alça para comparar
          </p>
        </div>
      </section>

      {/* Galeria */}
      <section className="bg-ink pb-20 md:pb-28">
        <div className="px-[var(--shell)]">
          <Reveal kind="fade">
            <p className="eyebrow mb-10 flex items-center gap-3">
              <span className="h-px w-8 bg-brass" />
              Galeria
            </p>
          </Reveal>
          <Gallery items={project.gallery} />
        </div>
      </section>

      {/* Materiais + mapa */}
      <section className="border-t border-chalk/[0.06] bg-ink-2 py-20 md:py-28">
        <div className="px-[var(--shell)]">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <Reveal kind="fade">
                <p className="eyebrow mb-8 flex items-center gap-3">
                  <span className="h-px w-8 bg-brass" />
                  Materiais utilizados
                </p>
              </Reveal>
              <RevealGroup as="ul" className="border-t border-chalk/[0.08]" stagger={0.07}>
                {project.materials.map((m) => (
                  <RevealItem
                    as="li"
                    key={m.label}
                    kind="up"
                    className="flex flex-col gap-1 border-b border-chalk/[0.08] py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-silver">
                      {m.label}
                    </span>
                    <span className="text-[14.5px] text-chalk sm:text-right">
                      {m.value}
                    </span>
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>

            <div>
              <Reveal kind="fade">
                <p className="eyebrow mb-8 flex items-center gap-3">
                  <span className="h-px w-8 bg-brass" />
                  Localização
                </p>
              </Reveal>
              <Reveal kind="mask">
                <div className="overflow-hidden rounded-[4px] border border-chalk/[0.08]">
                  <MapEmbed
                    lat={project.map.lat}
                    lng={project.map.lng}
                    zoom={project.map.zoom}
                    className="h-[300px] w-full md:h-[380px]"
                    title={`Mapa — ${project.location}`}
                  />
                </div>
              </Reveal>
              <dl className="mt-8 grid grid-cols-2 gap-6">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-silver">
                    Endereço
                  </dt>
                  <dd className="mt-2 text-[14.5px] text-chalk">{project.location}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-silver">
                    Tempo de obra
                  </dt>
                  <dd className="mt-2 text-[14.5px] text-chalk">{project.duration}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Próximo projeto */}
      <section className="relative overflow-hidden bg-ink">
        <Link href={`/projetos/${next.slug}`} className="group block" data-cursor="media" data-cursor-label="Próximo">
          <div className="relative flex min-h-[52svh] items-center overflow-hidden md:min-h-[62svh]">
            <Image
              src={next.cover}
              alt={next.title}
              fill
              sizes="100vw"
              placeholder="blur"
              blurDataURL={BLUR}
              className="object-cover opacity-45 transition-all duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:opacity-65"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/40" />
            <div className="relative z-10 w-full px-[var(--shell)] py-16">
              <p className="eyebrow mb-6">Próximo projeto</p>
              <h2 className="h-display max-w-[16ch] text-[clamp(2rem,6vw,4.6rem)] text-chalk transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3">
                {next.title}
              </h2>
              <p className="copy mt-5 max-w-[46ch] text-[15px]">{next.subtitle}</p>
              <span className="mt-10 inline-flex h-12 items-center gap-3 rounded-[3px] border border-chalk/25 px-8 font-mono text-[11px] uppercase tracking-[0.16em] text-chalk transition-colors duration-500 group-hover:border-brass group-hover:text-brass">
                Abrir projeto
                <svg viewBox="0 0 14 9" className="h-2.5 w-4" fill="none">
                  <path
                    d="M0 4.5h12M8.5 1l3.5 3.5L8.5 8"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                </svg>
              </span>
            </div>
          </div>
        </Link>
      </section>
    </>
  );
}
