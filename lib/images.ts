/**
 * Banco de imagens do projeto.
 *
 * Todas as URLs são servidas pelo CDN da Unsplash e otimizadas pelo
 * next/image (AVIF/WebP + srcset). Para publicar com o acervo real da
 * FER, basta trocar os valores abaixo por caminhos locais (`/fotos/...`)
 * — nenhum componente precisa ser alterado.
 */

const U = (id: string, q = 72) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&q=${q}`;

export const img = {
  /* Fachadas / arquitetura */
  heroFacade: U("photo-1600585154526-990dced4db0d", 80),
  nightHouse: U("photo-1600585153490-76fb20a32601", 80),
  duskHouse: U("photo-1600585154340-be6161a56a0c", 78),
  dayHouse: U("photo-1600607688969-a5bfcd646154"),
  facadeWhite: U("photo-1523217582562-09d0def993a6"),
  villaPool: U("photo-1613490493576-7fde63acd811"),
  villaPool2: U("photo-1512917774080-9991f1c4c750"),
  villaPool3: U("photo-1580587771525-78b9dba3b914"),
  modernHouse: U("photo-1600047509807-ba8f99d2cdde"),
  modernHouse2: U("photo-1600047509358-9dc75507daeb"),
  villaWhite: U("photo-1600596542815-ffad4c1539a9"),

  /* Portas e vãos envidraçados */
  slidingPool: U("photo-1600573472550-8090b5e0745e", 80),
  glazedDining: U("photo-1600607687920-4e2a09cf159d"),
  glazedLiving: U("photo-1600607687939-ce8a6c25118c"),
  glassOffice: U("photo-1524758631624-e2822e304c36"),

  /* Janelas */
  windowLiving: U("photo-1618221195710-dd6b41faaea6"),
  windowStair: U("photo-1600566753086-00f18fb6b3ea"),
  windowLoft: U("photo-1600210492486-724fe5c67fb0"),
  windowGreen: U("photo-1567767292278-a4f21aa2d36e"),
  windowCurtain: U("photo-1519643381401-22c77e60520e"),
  windowBay: U("photo-1560448204-e02f11c3d0e2"),
  windowStair2: U("photo-1502005229762-cf1b2da7c5d6"),

  /* Móveis em alumínio / marcenaria */
  kitchenWood: U("photo-1600585152220-90363fe7e115", 78),
  kitchenDark: U("photo-1600489000022-c2086d79f9d4"),
  bathMarble: U("photo-1600607688066-890987f18a86"),
  bathDark: U("photo-1600566752355-35792bedcfea", 78),
  bedroomDark: U("photo-1616594039964-ae9021a400a0", 78),
  minimalInterior: U("photo-1586023492125-27b2c045efd7"),
  livingNeutral: U("photo-1631679706909-1844bbd07221"),
  livingPendant: U("photo-1615529182904-14819c35db37"),
  livingGrey: U("photo-1600121848594-d8644e57abab"),
  livingSoft: U("photo-1616486338812-3dadae4b4ace"),
} as const;

export type ImgKey = keyof typeof img;

/** Blur placeholder neutro — evita CLS e o "flash" branco. */
export const BLUR =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiAxMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMTYxOTFiIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMDgwOTBhIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjE2IiBoZWlnaHQ9IjEwIiBmaWxsPSJ1cmwoI2cpIi8+PC9zdmc+";
