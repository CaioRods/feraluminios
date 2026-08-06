import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";
import { CtaBand } from "@/components/sections/CtaBand";
import { img } from "@/lib/images";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projetos",
  description:
    "Galeria de obras entregues pela FER ALUMÍNIOS: residências, fachadas corporativas, retrofits e móveis em alumínio. Detalhes técnicos, materiais e prazos de cada projeto.",
  alternates: { canonical: "/projetos" },
  openGraph: {
    title: `Projetos · ${site.name}`,
    description:
      "Residências, fachadas corporativas e retrofits executados com fabricação própria.",
    url: `${site.url}/projetos`,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: `Projetos — ${site.name}`,
  url: `${site.url}/projetos`,
  hasPart: projects.map((p) => ({
    "@type": "CreativeWork",
    name: p.title,
    url: `${site.url}/projetos/${p.slug}`,
    dateCreated: p.year,
    locationCreated: { "@type": "Place", name: p.location },
  })),
};

export default function ProjetosPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow="Portfólio"
        title={["Cada obra", "é um estudo", "de vão."]}
        lead="Reunimos aqui projetos em que a esquadria deixou de ser detalhe construtivo e passou a definir a arquitetura. Todos com fabricação e instalação FER."
        image={img.villaPool}
        imageAlt="Residência contemporânea com grandes panos de vidro e esquadrias de alumínio"
        breadcrumb={[
          { label: "Início", href: "/" },
          { label: "Projetos", href: "/projetos" },
        ]}
        meta={[
          { k: "Obras publicadas", v: String(projects.length) },
          { k: "Estados", v: "7" },
          { k: "Desde", v: "2007" },
        ]}
      />
      <ProjectsGrid />
      <CtaBand />
    </>
  );
}
