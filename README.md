# FER ALUMÍNIOS — website

Site institucional de alto padrão para a **FER ALUMÍNIOS**: esquadrias de
alumínio sob medida, com fabricação própria e instalação especializada.

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind v4 · Motion · GSAP ·
Lenis · SplitType.

## 🚀 Deploy Rápido (Vercel)

**O site está 100% pronto para deploy automático!**

1. Vá para https://vercel.com
2. Conecte seu GitHub account
3. Clique em "Add New Project"
4. Selecione `CaioRods/feraluminios`
5. Clique em "Deploy"

✅ Seu site estará online em **~2 minutos**

→ Veja instruções detalhadas em [`DEPLOYMENT.md`](./DEPLOYMENT.md)

---

## 🛠️ Desenvolvimento Local

```bash
npm run dev     # http://localhost:3000
npm run build   # build de produção
npm start       # servir o build
```

---

## Identidade

### Assinatura tipográfica

`components/brand/Wordmark.tsx` — **FER** em Outfit Bold com tracking negativo,
**ALUMÍNIOS** em Outfit Light, 72 % do corpo e tracking de 0,2 em. A leitura é
sempre "FER" + "ALUMÍNIOS", nunca "Fera". É essa assinatura que aparece na
navbar, exatamente como na referência enviada.

> A referência usa "ALUMINIOS" sem acento; o site usa **ALUMÍNIOS** com acento,
> que é a grafia correta e a que aparece no briefing. Para voltar à versão sem
> acento basta trocar a string em `Wordmark.tsx`, `Monogram.tsx` (Lockup),
> `Preloader.tsx` e `Footer.tsx`.

### Símbolo — "Miter Mark"

`components/brand/Monogram.tsx` — um **F** construído com barras de seção
retangular cujas pontas são cortadas a 45°: o corte de meia-esquadria, a
operação que define a fabricação de uma esquadria de alumínio. Sem casas, sem
telhados, sem ferramentas, sem janelas literais — apenas geometria de perfil
extrudado.

Funciona sozinho. Já está gerado em todos os formatos de uso:

| Arquivo | Uso |
| --- | --- |
| `public/icon.svg` | favicon vetorial, aplicação em qualquer escala |
| `public/favicon.ico` | 16 → 256 px, navegadores legados |
| `public/icon-192.png`, `icon-512.png` | PWA |
| `public/icon-maskable-512.png` | ícone adaptativo do Android |
| `public/apple-touch-icon.png` | tela de início do iOS |
| `public/og.png` | Open Graph / compartilhamento |

Para camiseta, adesivo, placa, uniforme e veículo, use `icon.svg` (vetor puro,
uma cor).

### Paleta

Definida em `app/globals.css`, no bloco `@theme`.

| Token | Hex | Papel |
| --- | --- | --- |
| `ink` | `#050607` | preto profundo — fundo padrão |
| `ink-2` | `#0a0b0d` | seções alternadas |
| `graphite` | `#101315` | superfícies e cards |
| `steel` / `edge` | `#1a1e21` / `#23282c` | bordas e divisores |
| `silver` | `#8b9399` | prata fosco — labels |
| `mist` | `#c2c8cc` | texto secundário |
| `chalk` | `#f3f5f6` | branco |
| `brass` | `#bfa373` | dourado quente — **apenas detalhes** |
| `azure` | `#7f96a8` | azul metálico, reserva |

O latão aparece só em fios de 1 px, marcadores, estados de hover e no
preenchimento dos botões. Nunca em áreas grandes.

### Tipografia

- **Outfit** (200–700) — display, títulos e a assinatura da marca.
- **Inter** (300–500) — texto corrido.
- **JetBrains Mono** (300–500) — labels, cotas e dados técnicos. É o que dá o
  tom de engenharia.

Carregadas via `next/font/google` com `display: swap` e subset latino —
self-hosted no build, sem requisição a terceiros em produção.

---

## Estrutura

```
app/
  layout.tsx            fontes, metadata, JSON-LD, providers
  page.tsx              home
  produtos/page.tsx     linha completa, âncora por produto
  projetos/page.tsx     galeria com filtro
  projetos/[slug]/      página exclusiva por obra (SSG)
  sobre/page.tsx        história, linha do tempo, valores
  contato/page.tsx      orçamento
  sitemap.ts robots.ts manifest.ts not-found.tsx

components/
  brand/                Wordmark, Monogram, Lockup
  layout/               Navbar, MobileMenu, Footer, Preloader
  providers/            SmoothScroll (Lenis + GSAP)
  sections/             Hero, Pillars, Solutions, Showreel, About,
                        Process, ProjectsIndex, ProjectsGrid,
                        ProductSections, Testimonials, CtaBand,
                        PageHero, QuoteForm
  ui/                   Button, Magnetic, Reveal, SplitHeading, Counter,
                        Marquee, Cursor, ScrollProgress, Gallery,
                        BeforeAfter, MapEmbed, LineIcons, FloatingWhatsApp

lib/
  site.ts        dados da empresa, navegação, números
  products.ts    6 linhas de produto
  projects.ts    6 obras completas (specs, materiais, galeria, mapa)
  testimonials.ts
  images.ts      banco de imagens central
  intro.ts       sincronismo preloader ↔ hero
  utils.ts       cn(), curvas de easing, variantes
```

---

## Animação

Um único `requestAnimationFrame` conduz Lenis **e** o ScrollTrigger do GSAP
(`components/providers/SmoothScroll.tsx`). Dois loops competindo é a causa mais
comum de micro-travada em site com muito scroll — aqui não existe.

| Recurso | Onde |
| --- | --- |
| Parallax de scroll + zoom lento | `Hero`, `CtaBand`, `About`, `PageHero` |
| Parallax de ponteiro | `Hero` (imagem e texto em camadas separadas) |
| Text reveal linha a linha | `SplitHeading` (SplitType + ScrollTrigger) |
| Blur / mask / scale / opacity reveal | `Reveal`, `RevealGroup`, `RevealItem` |
| Scroll horizontal com pin | `Process` (desktop; snap-scroll no mobile) |
| Vídeo que cresce no scroll | `Showreel` |
| Contadores animados | `Counter` |
| Botões magnéticos | `Magnetic` / `Button` |
| Cursor customizado | `Cursor` (só em ponteiro fino) |
| Desenho de traço nos ícones | `LineIcons` (`pathLength`) |
| Marquee contínuo | `Marquee` (CSS puro) |

Tudo respeita `prefers-reduced-motion`: Lenis não inicializa, o preloader não
aparece, o pin horizontal não monta e as transições caem para ~0 ms.

---

## Mobile

Não é o desktop adaptado — várias seções têm implementação própria:

- **Menu** em tela cheia com clip-path, alvos de 68 px e stagger por item.
- **Processo**: no desktop é pinned horizontal; no mobile vira carrossel com
  `scroll-snap` nativo, que responde ao gesto do dedo.
- **Índice de projetos**: no desktop é lista tipográfica com prévia flutuante;
  no mobile vira cartão com imagem, porque hover não existe no toque.
- **Solutions / Testimonials**: o conteúdo que no desktop aparece no hover fica
  sempre visível no mobile.
- Botões full-width, `active:scale` como feedback tátil, atalho fixo de
  WhatsApp após a primeira dobra.
- Nenhuma interação depende exclusivamente de hover.

---

## Performance

- Todas as seções pesadas são Client Components isolados; as páginas em si são
  React Server Components.
- `next/image` com AVIF/WebP, `sizes` declarado imagem a imagem, `placeholder="blur"`
  em todas — **zero CLS**.
- Só a imagem do Hero usa `priority` + `fetchPriority="high"`.
- Fontes com `display: swap` e subset latino.
- `optimizePackageImports` para `motion` e `gsap`.
- Mapa por iframe com `loading="lazy"` — nada de SDK de mapas no bundle.
- Marquee, hovers e o preenchimento dos botões são `transform`/`opacity` puros.
- Páginas de projeto pré-renderizadas com `generateStaticParams`.

---

## SEO

- Metadata completa por página, com `title.template` e canônicos.
- Open Graph + Twitter Card com `public/og.png` (1200 × 630).
- JSON-LD: `LocalBusiness` + `HomeAndConstructionBusiness` + `WebSite` no
  layout; `ItemList`/`Product` em produtos; `CollectionPage` e `CreativeWork`
  em projetos.
- `sitemap.xml` e `robots.txt` gerados pelo App Router.
- `manifest.webmanifest` com ícones, atalhos e cor de tema — PWA instalável.
- HTML semântico, `lang="pt-BR"`, foco visível, `aria-label` nos controles.

---

## O que trocar para entrar no ar

1. **`lib/site.ts`** — telefone, WhatsApp, e-mail, endereço, coordenadas,
   Instagram e `NEXT_PUBLIC_SITE_URL`. Os números de `stats` também vivem aqui.
2. **`lib/images.ts`** — hoje as fotos vêm do CDN da Unsplash como referência
   visual. Troque cada valor por um caminho local (`/fotos/obra-x.jpg`) e
   nenhum componente precisa mudar. Depois disso o `remotePatterns` do
   `next.config.ts` pode sair.
3. **`lib/projects.ts` / `lib/testimonials.ts`** — obras e depoimentos reais.
4. **Vídeo da fábrica** — coloque o arquivo em `public/media/showreel.mp4` (ou
   defina `NEXT_PUBLIC_SHOWREEL_URL`). Sem o arquivo, a seção mantém o poster
   com movimento lento; nunca aparece um player quebrado. Recomendado: H.264,
   ~1080p, sem áudio, 8–15 s, abaixo de 4 MB.
5. **Formulário** — `QuoteForm` monta a mensagem e abre WhatsApp ou e-mail, o
   que já funciona no primeiro dia. Para gravar em CRM, troque o `submit()` por
   um `POST` para uma Route Handler em `app/api/orcamento/route.ts`.

---

## Licença das imagens

As fotografias usadas em desenvolvimento vêm da Unsplash (uso livre, sem
atribuição obrigatória) e servem como referência de direção de arte. Substitua
pelo acervo próprio da FER antes de publicar.
