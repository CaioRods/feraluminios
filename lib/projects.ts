import { img } from "./images";

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  location: string;
  city: string;
  duration: string;
  area: string;
  architect: string;
  cover: string;
  hero: string;
  intro: string;
  challenge: string;
  solution: string;
  scope: string[];
  materials: { label: string; value: string }[];
  specs: { label: string; value: string }[];
  gallery: { src: string; caption: string; span?: "wide" | "tall" | "auto" }[];
  before: string;
  after: string;
  map: { lat: number; lng: number; zoom: number };
};

export const projects: Project[] = [
  {
    slug: "residencia-horizonte",
    title: "Residência Horizonte",
    subtitle: "Uma fachada de 22 metros sem um único montante à vista.",
    category: "Residencial",
    year: "2025",
    location: "Alphaville, Barueri — SP",
    city: "Barueri",
    duration: "14 semanas",
    area: "480 m² de esquadria",
    architect: "Estúdio Lacerda Arquitetura",
    cover: img.heroFacade,
    hero: img.heroFacade,
    intro:
      "O projeto pedia que o living se abrisse por completo para o deck e a piscina, mantendo a leitura de um único plano de vidro quando fechado. Trabalhamos com folhas de 2,9 m e trilho embutido no contrapiso.",
    challenge:
      "Vencer um vão de 22 metros com folhas de altura total sem introduzir montantes intermediários, e ainda garantir estanqueidade em uma face exposta a chuva de vento.",
    solution:
      "Sistema de correr em quatro trilhos com empilhamento lateral em nicho, perfis reforçados com alma de aço e drenagem oculta no rebaixo do contrapiso. A verga recebeu reforço metálico calculado para flecha máxima de L/500.",
    scope: [
      "Portas de correr panorâmicas",
      "Janelas maxim-ar nos dormitórios",
      "Guarda-corpo em vidro laminado",
      "Brises verticais na fachada oeste",
    ],
    materials: [
      { label: "Perfil", value: "Alumínio linha Suprema, 1,8 mm" },
      { label: "Acabamento", value: "Pintura eletrostática preto fosco" },
      { label: "Vidro", value: "Laminado 8+8 mm incolor low-e" },
      { label: "Vedação", value: "EPDM + silicone estrutural neutro" },
      { label: "Ferragens", value: "Roldanas inox 150 kg por folha" },
    ],
    specs: [
      { label: "Vão máximo", value: "22,4 m" },
      { label: "Altura da folha", value: "2,90 m" },
      { label: "Peças produzidas", value: "68" },
      { label: "Prazo de obra", value: "14 semanas" },
    ],
    gallery: [
      { src: img.heroFacade, caption: "Fachada norte ao entardecer", span: "wide" },
      { src: img.slidingPool, caption: "Correr panorâmico aberto" },
      { src: img.glazedDining, caption: "Transição sala–deck" },
      { src: img.villaPool, caption: "Reflexo na lâmina d'água", span: "wide" },
      { src: img.windowLoft, caption: "Detalhe do montante" },
      { src: img.bathMarble, caption: "Esquadria da suíte" },
    ],
    before: img.facadeWhite,
    after: img.heroFacade,
    map: { lat: -23.5017, lng: -46.8523, zoom: 14 },
  },
  {
    slug: "casa-vertice",
    title: "Casa Vértice",
    subtitle: "Pele de vidro e brises que acompanham o sol.",
    category: "Residencial",
    year: "2024",
    location: "Jardim Europa, São Paulo — SP",
    city: "São Paulo",
    duration: "18 semanas",
    area: "610 m² de esquadria",
    architect: "Bianchi + Ferraz",
    cover: img.nightHouse,
    hero: img.nightHouse,
    intro:
      "Três pavimentos com fachada contínua e um sistema de brises móveis que fecha a face poente ao fim da tarde. O desenho do perfil foi desenvolvido especificamente para esta obra.",
    challenge:
      "Compatibilizar a pele de vidro com um sistema de sombreamento móvel sem que os trilhos aparecessem na leitura externa da fachada.",
    solution:
      "Brises embutidos em um caixilho duplo, com acionamento linear escondido na moldura perimetral. O conjunto foi prototipado em escala real na fábrica antes da produção.",
    scope: [
      "Pele de vidro nos três pavimentos",
      "Brises verticais motorizados",
      "Porta pivotante de 3,0 m",
      "Cobertura em vidro sobre o hall",
    ],
    materials: [
      { label: "Perfil", value: "Alumínio estrutural 2,0 mm" },
      { label: "Acabamento", value: "Anodizado grafite fosco" },
      { label: "Vidro", value: "Insulado 6+12+6 mm refletivo" },
      { label: "Brises", value: "Lâmina elíptica 300 mm" },
      { label: "Automação", value: "Integração KNX" },
    ],
    specs: [
      { label: "Pavimentos", value: "3" },
      { label: "Área de fachada", value: "610 m²" },
      { label: "Brises móveis", value: "42 lâminas" },
      { label: "Prazo de obra", value: "18 semanas" },
    ],
    gallery: [
      { src: img.nightHouse, caption: "Fachada iluminada", span: "wide" },
      { src: img.modernHouse, caption: "Volumetria e brises" },
      { src: img.glazedLiving, caption: "Interior integrado" },
      { src: img.windowStair, caption: "Caixa de escada envidraçada", span: "wide" },
      { src: img.bedroomDark, caption: "Suíte master" },
      { src: img.villaPool2, caption: "Face sul" },
    ],
    before: img.villaWhite,
    after: img.nightHouse,
    map: { lat: -23.5807, lng: -46.6791, zoom: 14 },
  },
  {
    slug: "atelie-mercearia",
    title: "Ateliê Mercearia",
    subtitle: "Esquadria preta e vidro sobre alvenaria centenária.",
    category: "Comercial",
    year: "2025",
    location: "Vila Madalena, São Paulo — SP",
    city: "São Paulo",
    duration: "9 semanas",
    area: "180 m² de esquadria",
    architect: "Oficina Vinte",
    cover: img.glassOffice,
    hero: img.glassOffice,
    intro:
      "Retrofit de um galpão dos anos 1940 transformado em ateliê e loja. A esquadria nova precisava dialogar com o tijolo aparente sem imitá-lo.",
    challenge:
      "Instalar caixilhos contemporâneos em vãos irregulares, com desvios de até 4 cm de prumo, preservando a alvenaria original.",
    solution:
      "Levantamento a laser de cada vão e produção individualizada, com contramarco ajustável e acabamento em perfil de arremate que absorve a irregularidade.",
    scope: [
      "Divisórias internas em vidro",
      "Vitrine em perfil slim",
      "Porta pivotante de entrada",
      "Claraboia sobre o mezanino",
    ],
    materials: [
      { label: "Perfil", value: "Linha slim 45 mm" },
      { label: "Acabamento", value: "Preto texturizado" },
      { label: "Vidro", value: "Temperado 10 mm incolor" },
      { label: "Fixação", value: "Contramarco ajustável" },
      { label: "Vedação", value: "Silicone neutro anti-fungo" },
    ],
    specs: [
      { label: "Vãos mapeados", value: "31" },
      { label: "Desvio máximo", value: "4,2 cm" },
      { label: "Peças especiais", value: "12" },
      { label: "Prazo de obra", value: "9 semanas" },
    ],
    gallery: [
      { src: img.glassOffice, caption: "Divisórias do ateliê", span: "wide" },
      { src: img.windowGreen, caption: "Vitrine para a rua" },
      { src: img.minimalInterior, caption: "Detalhe do perfil slim" },
      { src: img.livingPendant, caption: "Mezanino", span: "wide" },
      { src: img.windowCurtain, caption: "Sala de reunião" },
      { src: img.kitchenDark, caption: "Copa" },
    ],
    before: img.livingGrey,
    after: img.glassOffice,
    map: { lat: -23.5546, lng: -46.6896, zoom: 15 },
  },
  {
    slug: "cozinha-monolito",
    title: "Cozinha Monólito",
    subtitle: "Marcenaria em alumínio para uma área gourmet externa.",
    category: "Móveis",
    year: "2024",
    location: "Riviera de São Lourenço — SP",
    city: "Bertioga",
    duration: "7 semanas",
    area: "26 m² de mobiliário",
    architect: "Studio Mar Alto",
    cover: img.kitchenWood,
    hero: img.kitchenWood,
    intro:
      "Área gourmet a 300 metros do mar. Qualquer MDF morreria em dois verões — o mobiliário inteiro foi executado em perfil de alumínio com acabamento amadeirado.",
    challenge:
      "Entregar a aparência quente da madeira em um ambiente de maresia constante, sem juntas que acumulem umidade.",
    solution:
      "Estrutura em perfil de alumínio com pintura sublimática amadeirada, perfil-puxador integrado e fundo ventilado. Zero material celulósico no conjunto.",
    scope: [
      "Bancada e torre de fornos",
      "Armários superiores com perfil-puxador",
      "Painel ripado em alumínio",
      "Porta de correr da despensa",
    ],
    materials: [
      { label: "Estrutura", value: "Perfil de alumínio 1,5 mm" },
      { label: "Acabamento", value: "Sublimação amadeirada nogueira" },
      { label: "Portas", value: "Perfil + vidro reflecta bronze" },
      { label: "Bancada", value: "Quartzo 20 mm" },
      { label: "Corrediças", value: "Inox 304 com amortecimento" },
    ],
    specs: [
      { label: "Módulos", value: "19" },
      { label: "Distância do mar", value: "300 m" },
      { label: "Garantia", value: "5 anos" },
      { label: "Prazo de obra", value: "7 semanas" },
    ],
    gallery: [
      { src: img.kitchenWood, caption: "Vista geral da área gourmet", span: "wide" },
      { src: img.kitchenDark, caption: "Torre de fornos" },
      { src: img.livingNeutral, caption: "Integração com o estar" },
      { src: img.villaPool3, caption: "Abertura para a piscina", span: "wide" },
      { src: img.bathMarble, caption: "Lavabo externo" },
      { src: img.livingSoft, caption: "Detalhe do perfil-puxador" },
    ],
    before: img.livingGrey,
    after: img.kitchenWood,
    map: { lat: -23.7908, lng: -45.9139, zoom: 13 },
  },
  {
    slug: "edificio-lumen",
    title: "Edifício Lúmen",
    subtitle: "Structural glazing em oito pavimentos.",
    category: "Corporativo",
    year: "2023",
    location: "Vila Olímpia, São Paulo — SP",
    city: "São Paulo",
    duration: "32 semanas",
    area: "2.400 m² de fachada",
    architect: "Nordeste Arquitetura Corporativa",
    cover: img.modernHouse2,
    hero: img.modernHouse2,
    intro:
      "Fachada unitizada montada em fábrica e içada por módulos. Cada painel chegou à obra pronto, envidraçado e ensaiado.",
    challenge:
      "Reduzir o tempo de fachada em obra num terreno sem canteiro, com janela de içamento de apenas quatro horas por dia.",
    solution:
      "Sistema unitizado: 312 módulos produzidos e ensaiados na fábrica, entregues em sequência de montagem e içados direto do caminhão para a estrutura.",
    scope: [
      "Fachada unitizada 2.400 m²",
      "Ensaio de estanqueidade em bancada",
      "Peitoris e cobre-juntas em ACM",
      "Esquadrias internas do térreo",
    ],
    materials: [
      { label: "Sistema", value: "Unitizado com junta de dilatação" },
      { label: "Perfil", value: "Alumínio extrudado 2,5 mm" },
      { label: "Vidro", value: "Insulado 8+12+8 mm low-e" },
      { label: "Selagem", value: "Silicone estrutural bicomponente" },
      { label: "Ancoragem", value: "Insertos regulável em 3 eixos" },
    ],
    specs: [
      { label: "Pavimentos", value: "8" },
      { label: "Módulos", value: "312" },
      { label: "Ensaios", value: "Água, ar e movimento sísmico" },
      { label: "Prazo de obra", value: "32 semanas" },
    ],
    gallery: [
      { src: img.modernHouse2, caption: "Fachada principal", span: "wide" },
      { src: img.glassOffice, caption: "Lobby" },
      { src: img.facadeWhite, caption: "Módulo unitizado" },
      { src: img.dayHouse, caption: "Face leste", span: "wide" },
      { src: img.windowStair2, caption: "Circulação vertical" },
      { src: img.glazedDining, caption: "Pavimento tipo" },
    ],
    before: img.villaWhite,
    after: img.modernHouse2,
    map: { lat: -23.5955, lng: -46.6866, zoom: 14 },
  },
  {
    slug: "casa-poente",
    title: "Casa Poente",
    subtitle: "Janelas de piso a teto emolduram a serra.",
    category: "Residencial",
    year: "2023",
    location: "Itaipava, Petrópolis — RJ",
    city: "Petrópolis",
    duration: "11 semanas",
    area: "320 m² de esquadria",
    architect: "Coletivo Serra",
    cover: img.duskHouse,
    hero: img.duskHouse,
    intro:
      "Casa de campo com temperatura oscilando 18 °C ao longo do dia. O caixilho precisava trabalhar com dilatação sem perder vedação.",
    challenge:
      "Grandes panos de vidro em região de amplitude térmica alta e chuva lateral intensa, a 900 m de altitude.",
    solution:
      "Perfis com câmaras de drenagem ampliadas, folgas de dilatação calculadas por vão e ruptura de ponte térmica nas faces expostas.",
    scope: [
      "Janelas fixas panorâmicas",
      "Portas de correr para o deck",
      "Esquadrias com ruptura térmica",
      "Guarda-corpo do mezanino",
    ],
    materials: [
      { label: "Perfil", value: "Alumínio com ruptura de ponte térmica" },
      { label: "Acabamento", value: "Preto fosco microtexturizado" },
      { label: "Vidro", value: "Laminado 6+6 mm com PVB acústico" },
      { label: "Drenagem", value: "Câmara ampliada com labirinto" },
      { label: "Vedação", value: "Escova dupla + EPDM" },
    ],
    specs: [
      { label: "Altitude", value: "900 m" },
      { label: "Amplitude térmica", value: "18 °C / dia" },
      { label: "Peças produzidas", value: "44" },
      { label: "Prazo de obra", value: "11 semanas" },
    ],
    gallery: [
      { src: img.duskHouse, caption: "Fachada ao anoitecer", span: "wide" },
      { src: img.windowLiving, caption: "Estar com vista para a serra" },
      { src: img.windowLoft, caption: "Pé-direito duplo" },
      { src: img.villaPool, caption: "Deck externo", span: "wide" },
      { src: img.bedroomDark, caption: "Dormitório principal" },
      { src: img.bathDark, caption: "Banho com vista" },
    ],
    before: img.modernHouse,
    after: img.duskHouse,
    map: { lat: -22.3016, lng: -43.1428, zoom: 13 },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const projectCategories = [
  "Todos",
  ...Array.from(new Set(projects.map((p) => p.category))),
];
