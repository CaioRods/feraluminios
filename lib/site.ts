export const site = {
  name: "FER ALUMÍNIOS",
  shortName: "FER",
  legalName: "FER Alumínios",
  founder: "Fernando",
  tagline: "Projetos que transformam espaços.",
  description:
    "Esquadrias de alumínio sob medida com fabricação própria e instalação especializada. Portas, janelas, fachadas e móveis em alumínio para projetos residenciais e comerciais.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://feraluminios.com.br",
  locale: "pt-BR",
  phoneDisplay: "(11) 99999-0000",
  phoneE164: "+5511999990000",
  whatsapp: "5511999990000",
  email: "contato@feraluminios.com.br",
  instagram: "https://instagram.com/feraluminios",
  instagramHandle: "@feraluminios",
  address: {
    street: "Av. das Esquadrias, 1200 — Galpão 4",
    district: "Distrito Industrial",
    city: "São Paulo",
    state: "SP",
    zip: "00000-000",
    country: "BR",
  },
  hours: "Segunda a sexta, 08h — 18h · Sábado, 08h — 12h",
  geo: { lat: -23.5613, lng: -46.6565 },
} as const;

export const whatsappLink = (message?: string) =>
  `https://wa.me/${site.whatsapp}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;

export const nav = [
  { label: "Início", href: "/" },
  { label: "Sobre", href: "/sobre" },
  { label: "Produtos", href: "/produtos" },
  { label: "Projetos", href: "/projetos" },
  { label: "Diferenciais", href: "/#diferenciais" },
  { label: "Contato", href: "/contato" },
] as const;

export const stats = [
  { value: 18, suffix: "+", label: "Anos de experiência" },
  { value: 1240, suffix: "+", label: "Projetos entregues" },
  { value: 890, suffix: "+", label: "Clientes atendidos" },
  { value: 7, suffix: "", label: "Estados atendidos" },
] as const;
