import { img } from "./images";

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  project: string;
  rating: 5;
  poster: string;
  video?: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Chamamos a FER para resolver um vão que dois fornecedores disseram ser inviável. Eles voltaram em uma semana com o desenho, o cálculo e o protótipo. A obra entregou no prazo.",
    name: "Marina Lacerda",
    role: "Arquiteta — Estúdio Lacerda",
    project: "Residência Horizonte",
    rating: 5,
    poster: img.heroFacade,
  },
  {
    id: "t2",
    quote:
      "O que me convenceu foi a instalação. A mesma equipe que fabricou apareceu na obra. Não teve aquele jogo de empurra entre fábrica e instalador.",
    name: "Rodrigo Tavares",
    role: "Cliente residencial",
    project: "Casa Poente",
    rating: 5,
    poster: img.duskHouse,
  },
  {
    id: "t3",
    quote:
      "São 2.400 m² de fachada unitizada entregues sem uma única reclamação de infiltração desde 2023. Para um corporativo, isso é raríssimo.",
    name: "Cláudia Menezes",
    role: "Gerente de obras — Nordeste Corporativa",
    project: "Edifício Lúmen",
    rating: 5,
    poster: img.modernHouse2,
  },
  {
    id: "t4",
    quote:
      "A cozinha fica a 300 metros do mar e depois de dois verões continua idêntica ao dia da entrega. Foi o melhor investimento da casa.",
    name: "Fernanda Prado",
    role: "Cliente residencial",
    project: "Cozinha Monólito",
    rating: 5,
    poster: img.kitchenWood,
  },
  {
    id: "t5",
    quote:
      "Trabalhar com quem entende de perfil muda o projeto. Eles sugeriram uma solução de brise que eu não conhecia e que ficou melhor que a minha original.",
    name: "Paulo Bianchi",
    role: "Arquiteto — Bianchi + Ferraz",
    project: "Casa Vértice",
    rating: 5,
    poster: img.nightHouse,
  },
];
