import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";
import { Monogram } from "@/components/brand/Monogram";
import {
  IconFabrica,
  IconGarantia,
  IconInstalacao,
  IconQualidade,
  IconSobMedida,
  IconAtendimento,
} from "@/components/ui/LineIcons";
import { img, BLUR } from "@/lib/images";
import { site, stats } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "A FER ALUMÍNIOS nasceu em 2007 na bancada de Fernando. Hoje são 1.800 m² de fábrica própria, equipe de instalação interna e projetos em sete estados.",
  alternates: { canonical: "/sobre" },
  openGraph: {
    title: `Sobre · ${site.name}`,
    description:
      "Fabricação própria, instalação com equipe interna e quase duas décadas de esquadrias sob medida.",
    url: `${site.url}/sobre`,
  },
};

const timeline = [
  {
    year: "2007",
    title: "A bancada",
    text: "Fernando abre a oficina com uma serra de esquadria, um projeto e a decisão de nunca terceirizar a instalação.",
  },
  {
    year: "2012",
    title: "Primeiro galpão",
    text: "Mudança para 400 m², entrada no mercado de fachadas residenciais e a primeira equipe fixa de montagem.",
  },
  {
    year: "2016",
    title: "Usinagem CNC",
    text: "O centro de usinagem chega e a tolerância de esquadro cai para ± 0,5 mm. O prazo médio de obra cai um terço.",
  },
  {
    year: "2020",
    title: "Móveis em alumínio",
    text: "Nasce a linha de marcenaria em perfil — cozinhas e áreas gourmet imunes à umidade e à maresia.",
  },
  {
    year: "2023",
    title: "Fachada unitizada",
    text: "Primeiro corporativo com 2.400 m² de pele de vidro montada e ensaiada dentro da fábrica.",
  },
  {
    year: "Hoje",
    title: "1.800 m²",
    text: "Sete estados atendidos, 1.240 projetos entregues e o mesmo telefone do primeiro cliente ainda ativo.",
  },
];

const values = [
  {
    Icon: IconSobMedida,
    title: "Medida real, sempre",
    text: "Nenhuma peça sai de planta. Cada vão é conferido a laser antes de virar corte.",
  },
  {
    Icon: IconQualidade,
    title: "Material sem atalho",
    text: "Perfil de primeira linha e vidro certificado. Economia que aparece em cinco anos não é economia.",
  },
  {
    Icon: IconFabrica,
    title: "Produção interna",
    text: "Corte, usinagem, montagem e envidraçamento acontecem sob o mesmo teto, com a mesma equipe.",
  },
  {
    Icon: IconInstalacao,
    title: "Quem fabrica, instala",
    text: "Sem repasse para terceiros. Se algo precisa de ajuste, quem volta é quem montou.",
  },
  {
    Icon: IconAtendimento,
    title: "Um interlocutor",
    text: "Do primeiro desenho à manutenção, você fala sempre com a mesma pessoa.",
  },
  {
    Icon: IconGarantia,
    title: "Cinco anos de garantia",
    text: "Perfil e ferragens cobertos, com regulagem de cortesia aos 90 dias.",
  },
];

export default function SobrePage() {
  return (
    <>
      <PageHero
        eyebrow="Sobre a FER ALUMÍNIOS"
        title={["Precisão", "não é detalhe.", "É o produto."]}
        lead="FER é Fernando. Alumínios é o ofício. Desde 2007 a empresa cresceu sem trocar o método: medir com rigor, desenhar antes de cortar e instalar com gente da casa."
        image={img.glazedLiving}
        imageAlt="Interior com esquadrias de alumínio pretas e vidro de grande formato"
        breadcrumb={[
          { label: "Início", href: "/" },
          { label: "Sobre", href: "/sobre" },
        ]}
        meta={[
          { k: "Fundação", v: "2007" },
          { k: "Fábrica", v: "1.800 m²" },
          { k: "Equipe", v: "48 pessoas" },
          { k: "Atuação", v: "7 estados" },
        ]}
      />

      {/* Origem do nome */}
      <section className="bg-ink py-20 md:py-28">
        <div className="px-[var(--shell)]">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
            <div>
              <Reveal kind="fade">
                <p className="eyebrow mb-6 flex items-center gap-3">
                  <span className="h-px w-8 bg-brass" />O nome
                </p>
              </Reveal>
              <SplitHeading className="h-display text-[clamp(2rem,4.4vw,3.4rem)] text-chalk">
                Duas palavras, duas decisões.
              </SplitHeading>

              <Reveal kind="up" delay={0.12}>
                <div className="mt-10 space-y-8 border-l border-chalk/[0.09] pl-7">
                  <div>
                    <p className="font-display text-3xl font-bold tracking-[-0.035em] text-chalk">
                      FER
                    </p>
                    <p className="copy mt-3 max-w-[40ch] text-[14.5px]">
                      De Fernando, o fundador. É a parte que assina a obra — por
                      isso vem em peso máximo, sempre em destaque.
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-3xl font-light tracking-[0.2em] text-mist">
                      ALUMÍNIOS
                    </p>
                    <p className="copy mt-3 max-w-[40ch] text-[14.5px]">
                      A especialidade. Vem em peso leve e espaçada, porque
                      acompanha o nome — nunca compete com ele.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal kind="mask">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-graphite">
                <Image
                  src={img.bathDark}
                  alt="Detalhe de acabamento em esquadria de alumínio"
                  fill
                  sizes="(max-width: 1024px) 92vw, 52vw"
                  placeholder="blur"
                  blurDataURL={BLUR}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                <div className="absolute inset-0 ring-1 ring-inset ring-chalk/[0.07]" />
                <div className="absolute bottom-6 left-6 flex items-center gap-3 text-chalk/70">
                  <Monogram className="h-6 w-6" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em]">
                    Símbolo FER · corte em meia-esquadria
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Números */}
      <section className="border-y border-chalk/[0.06] bg-ink-2 py-16 md:py-20">
        <div className="px-[var(--shell)]">
          <RevealGroup className="grid grid-cols-2 gap-8 lg:grid-cols-4" stagger={0.1}>
            {stats.map((s) => (
              <RevealItem key={s.label} kind="blur">
                <p className="font-display text-[clamp(2.4rem,6vw,4.2rem)] font-light leading-none tracking-[-0.04em] text-chalk">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-silver">
                  {s.label}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Linha do tempo */}
      <section className="bg-ink py-20 md:py-28">
        <div className="px-[var(--shell)]">
          <Reveal kind="fade">
            <p className="eyebrow mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-brass" />
              Linha do tempo
            </p>
          </Reveal>
          <SplitHeading className="h-display mb-14 max-w-[16ch] text-[clamp(2rem,4.4vw,3.4rem)] text-chalk">
            Dezoito anos, seis viradas de chave.
          </SplitHeading>

          <RevealGroup as="ul" className="border-t border-chalk/[0.08]" stagger={0.09}>
            {timeline.map((t) => (
              <RevealItem
                as="li"
                key={t.year}
                kind="up"
                className="group grid gap-3 border-b border-chalk/[0.08] py-8 md:grid-cols-[9rem_1fr] md:gap-10 lg:grid-cols-[12rem_16rem_1fr]"
              >
                <span className="font-display text-2xl font-light tracking-[-0.02em] text-brass/80 md:text-3xl">
                  {t.year}
                </span>
                <h3 className="font-display text-lg font-normal text-chalk md:text-xl">
                  {t.title}
                </h3>
                <p className="copy max-w-[58ch] text-[14.5px]">{t.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Valores */}
      <section className="border-t border-chalk/[0.06] bg-ink-2 py-20 md:py-28">
        <div className="px-[var(--shell)]">
          <Reveal kind="fade">
            <p className="eyebrow mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-brass" />
              Como trabalhamos
            </p>
          </Reveal>
          <SplitHeading className="h-display mb-14 max-w-[18ch] text-[clamp(2rem,4.4vw,3.4rem)] text-chalk">
            Seis regras que não abrimos mão.
          </SplitHeading>

          <RevealGroup
            className="grid gap-px overflow-hidden rounded-[4px] border border-chalk/[0.07] sm:grid-cols-2 lg:grid-cols-3"
            stagger={0.08}
          >
            {values.map((v) => (
              <RevealItem
                key={v.title}
                kind="blur"
                className="group bg-graphite/40 p-8 transition-colors duration-700 hover:bg-graphite/70 md:p-10"
              >
                <span className="block text-mist transition-colors duration-700 group-hover:text-brass">
                  <v.Icon />
                </span>
                <h3 className="font-display mt-7 text-[1.05rem] uppercase tracking-[0.08em] text-chalk">
                  {v.title}
                </h3>
                <p className="copy mt-4 text-[14px]">{v.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Recado do fundador */}
      <section className="bg-ink py-20 md:py-28">
        <div className="px-[var(--shell)]">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-20">
            <Reveal kind="mask">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-graphite lg:aspect-[4/4.4]">
                <Image
                  src={img.kitchenWood}
                  alt="Marcenaria em alumínio produzida na fábrica da FER"
                  fill
                  sizes="(max-width: 1024px) 92vw, 48vw"
                  placeholder="blur"
                  blurDataURL={BLUR}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent" />
                <div className="absolute inset-0 ring-1 ring-inset ring-chalk/[0.07]" />
              </div>
            </Reveal>

            <div>
              <Reveal kind="fade">
                <p className="eyebrow mb-8 flex items-center gap-3">
                  <span className="h-px w-8 bg-brass" />
                  Palavra do fundador
                </p>
              </Reveal>
              <Reveal kind="up">
                <blockquote className="font-display text-[clamp(1.4rem,3.2vw,2.3rem)] font-light leading-[1.35] tracking-[-0.02em] text-chalk">
                  <span className="text-brass">“</span>
                  Esquadria boa é aquela que ninguém comenta. Ela abre macio,
                  não entra água e continua assim dez anos depois. É esse
                  silêncio que a gente fabrica.
                  <span className="text-brass">”</span>
                </blockquote>
                <div className="mt-8 flex items-center gap-4">
                  <span className="h-px w-10 bg-brass" />
                  <div>
                    <p className="text-sm text-chalk">Fernando</p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-silver">
                      Fundador · FER ALUMÍNIOS
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
