import { img } from "./images";

export type Product = {
  slug: string;
  index: string;
  name: string;
  short: string;
  description: string;
  image: string;
  lines: string[];
  specs: { label: string; value: string }[];
};

export const products: Product[] = [
  {
    slug: "janelas",
    index: "01",
    name: "Janelas",
    short: "Luz natural sem interferência.",
    description:
      "Perfis de baixa espessura e vidros de grande formato para maximizar a entrada de luz. Vedação com escovas e borrachas de EPDM, drenagem calculada e ferragens com deslize contínuo.",
    image: img.windowLiving,
    lines: [
      "Correr 2, 3 e 4 folhas",
      "Maxim-ar e projetante",
      "Guilhotina motorizada",
      "Fixa panorâmica",
      "Basculante e pivotante",
    ],
    specs: [
      { label: "Perfis", value: "Linha Suprema · Gold · Premium" },
      { label: "Vidro", value: "6 a 20 mm · laminado ou insulado" },
      { label: "Acabamento", value: "Anodizado ou pintura eletrostática" },
    ],
  },
  {
    slug: "portas",
    index: "02",
    name: "Portas",
    short: "O vão inteiro, sem esforço.",
    description:
      "De portas pivotantes monumentais a sistemas de correr com folhas de até 3 m. Roldanas de alta capacidade, trilhos embutidos no piso e alinhamento milimétrico entre folha e batente.",
    image: img.slidingPool,
    lines: [
      "Correr com trilho embutido",
      "Pivotante de grande porte",
      "Camarão / dobrável",
      "Sistema stack e pocket",
      "Portas de serviço e social",
    ],
    specs: [
      { label: "Folha", value: "Até 3,0 m de altura" },
      { label: "Carga", value: "Roldanas até 150 kg por folha" },
      { label: "Ferragens", value: "Puxadores em inox e alumínio maciço" },
    ],
  },
  {
    slug: "fachadas",
    index: "03",
    name: "Fachadas",
    short: "A pele do edifício.",
    description:
      "Pele de vidro, structural glazing, brises e ACM. Projeto executivo com cálculo de dilatação térmica, estanqueidade e ancoragem — desenvolvido junto ao arquiteto desde o estudo preliminar.",
    image: img.nightHouse,
    lines: [
      "Pele de vidro / unitizada",
      "Structural glazing",
      "Brises fixos e móveis",
      "Revestimento em ACM",
      "Peitoris e cobre-juntas",
    ],
    specs: [
      { label: "Sistema", value: "Grid, unitizado e semi-unitizado" },
      { label: "Ensaios", value: "Estanqueidade à água e ao ar" },
      { label: "Altura", value: "Projetos até 12 pavimentos" },
    ],
  },
  {
    slug: "moveis-em-aluminio",
    index: "04",
    name: "Móveis em alumínio",
    short: "Marcenaria que não empena.",
    description:
      "Cozinhas, closets e áreas gourmet em perfil de alumínio: imune à umidade, a cupim e à deformação. Perfil-puxador integrado, portas em vidro reflecta e estrutura 100% reciclável.",
    image: img.kitchenWood,
    lines: [
      "Cozinhas planejadas",
      "Áreas gourmet e churrasqueiras",
      "Closets e painéis ripados",
      "Armários para área externa",
      "Portas em perfil + vidro",
    ],
    specs: [
      { label: "Estrutura", value: "Perfil de alumínio + chapa naval" },
      { label: "Vantagem", value: "100% resistente à umidade" },
      { label: "Acabamento", value: "Amadeirado, fosco ou anodizado" },
    ],
  },
  {
    slug: "sob-medida",
    index: "05",
    name: "Projetos sob medida",
    short: "Quando o catálogo não resolve.",
    description:
      "Guarda-corpos, coberturas, pergolados, box, espelhos e peças especiais desenhadas para um vão único. Prototipagem no galpão antes da produção da série.",
    image: img.bathDark,
    lines: [
      "Guarda-corpos em vidro",
      "Coberturas e pergolados",
      "Box e divisórias",
      "Toldos e venezianas",
      "Peças especiais sob desenho",
    ],
    specs: [
      { label: "Processo", value: "Desenho 3D + protótipo físico" },
      { label: "Prazo", value: "A partir de 25 dias úteis" },
      { label: "Integração", value: "Compatível com automação" },
    ],
  },
  {
    slug: "fabricacao-e-instalacao",
    index: "06",
    name: "Fabricação e instalação",
    short: "Da serra ao silicone, é nosso.",
    description:
      "Fábrica própria com corte CNC, centro de usinagem e bancada de esquadrejamento. A mesma equipe que produz é a que instala — sem terceirização, sem transferência de responsabilidade.",
    image: img.glazedLiving,
    lines: [
      "Corte e usinagem CNC",
      "Montagem em bancada",
      "Logística própria",
      "Instalação e vedação",
      "Assistência e manutenção",
    ],
    specs: [
      { label: "Fábrica", value: "1.800 m² de área produtiva" },
      { label: "Tolerância", value: "± 0,5 mm no esquadro" },
      { label: "Garantia", value: "5 anos em perfil e ferragens" },
    ],
  },
];

export const getProduct = (slug: string) =>
  products.find((p) => p.slug === slug);

/** Trio em destaque na home — espelha a referência visual da marca. */
export const featuredProducts = [
  products[0],
  products[1],
  products[3],
] as const;
