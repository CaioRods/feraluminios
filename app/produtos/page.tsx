import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { ProductSections } from "@/components/sections/ProductSections";
import { CtaBand } from "@/components/sections/CtaBand";
import { products } from "@/lib/products";
import { img } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Produtos",
  description:
    "Janelas, portas, fachadas, móveis em alumínio e projetos sob medida. Linha completa de esquadrias com fabricação própria e instalação especializada.",
  alternates: { canonical: "/produtos" },
  openGraph: {
    title: `Produtos · ${site.name}`,
    description:
      "Linha completa de esquadrias de alumínio: janelas, portas, fachadas, móveis e sob medida.",
    url: `${site.url}/produtos`,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: `Produtos — ${site.name}`,
  itemListElement: products.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Product",
      name: p.name,
      description: p.description,
      brand: { "@type": "Brand", name: site.name },
      url: `${site.url}/produtos#${p.slug}`,
    },
  })),
};

export default function ProdutosPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        eyebrow="Linha completa"
        title={["Tudo que", "cabe em um vão."]}
        lead="Seis frentes de produção sob o mesmo teto — do caixilho de um dormitório à fachada unitizada de oito pavimentos."
        image={img.glazedDining}
        imageAlt="Ambiente integrado com esquadrias de alumínio pretas e vidro"
        breadcrumb={[
          { label: "Início", href: "/" },
          { label: "Produtos", href: "/produtos" },
        ]}
      />

      {/* Índice ancorado */}
      <nav
        aria-label="Índice de produtos"
        className="sticky top-[var(--nav-h)] z-40 border-y border-chalk/[0.07] bg-ink/85 backdrop-blur-xl"
      >
        <div className="no-scrollbar flex gap-6 overflow-x-auto px-[var(--shell)] py-4 md:gap-10">
          {products.map((p) => (
            <Link
              key={p.slug}
              href={`#${p.slug}`}
              className="shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-silver transition-colors hover:text-brass"
            >
              <span className="mr-2 text-brass/60">{p.index}</span>
              {p.name}
            </Link>
          ))}
        </div>
      </nav>

      <ProductSections />
      <CtaBand />
    </>
  );
}
