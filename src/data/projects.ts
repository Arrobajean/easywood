export type ProjectCategory = "instalacion" | "acuchillado" | "lijado-barnizado";

export interface Project {
  slug: string;
  title: string;
  type: string;
  category: ProjectCategory;
  location: string;
  area: string;
  duration: string;
  images: string[];
  alt: string;
  summary: string;
  detail: string;
  services: string[];
}

const photo = (name: string) => `/images/suelos/${name}.webp`;

export const projects: Project[] = [
  {
    slug: "parquet-roble-espiga-las-rozas",
    title: "Parquet de roble en espiga",
    type: "Instalación",
    category: "instalacion",
    location: "Las Rozas",
    area: "72 m²",
    duration: "3 días",
    images: [photo("espiga"), photo("espiga-detalle")],
    alt: "Pasillo con parquet de roble colocado en espiga y recién barnizado",
    summary: "Roble en espiga con el dibujo centrado en la puerta y remate junto a la carpintería antigua.",
    detail:
      "Replanteamos los ejes antes de pegar la primera pieza, para que la espiga quede centrada al entrar. Después sellamos juntas y perímetros y barnizamos al agua.",
    services: ["Instalación", "Sellado de juntas", "Barnizado al agua"],
  },
  {
    slug: "lijado-barnizado-al-agua-madrid",
    title: "Lijado y barnizado al agua",
    type: "Restauración",
    category: "lijado-barnizado",
    location: "Madrid",
    area: "95 m²",
    duration: "3 días",
    images: [photo("barniz-agua-1"), photo("barniz-agua-2")],
    alt: "Salón con parquet en espiga clara después del lijado y el barnizado",
    summary: "Parquet antiguo lijado y con varias capas de barniz al agua, sin olor y sin amarillear.",
    detail:
      "Acuchillado y lijado con aspiración, sellado de juntas y dos o tres capas de barniz al agua, con su tiempo de secado entre capa y capa. Protegemos rodapiés y muebles y entregamos limpio.",
    services: ["Acuchillado", "Lijado", "Barnizado al agua"],
  },
  {
    slug: "acuchillado-tarima-merbau-pozuelo",
    title: "Acuchillado de tarima merbau",
    type: "Restauración",
    category: "acuchillado",
    location: "Pozuelo",
    area: "80 m²",
    duration: "4 días",
    images: [photo("merbau-1"), photo("merbau-2")],
    alt: "Tarima de merbau rojiza, brillante, tras el acuchillado",
    summary: "Golpes y arañazos fuera, y el tono rojizo del merbau recuperado.",
    detail:
      "Fijamos las piezas sueltas, masillamos con el propio polvo del lijado y nivelamos en tres pasadas, cada vez con grano más fino. Trabajamos por estancias para que la casa siguiera en uso.",
    services: ["Acuchillado", "Masillado", "Barnizado"],
  },
  {
    slug: "tarima-composite-villanueva",
    title: "Tarima composite en terraza",
    type: "Instalación",
    category: "instalacion",
    location: "Villanueva del Pardillo",
    area: "60 m²",
    duration: "5 días",
    images: [photo("composite-1"), photo("composite-2"), photo("composite-3")],
    alt: "Terraza con tarima composite alrededor de un jacuzzi elevado",
    summary: "La madera vieja de la terraza, cambiada por composite que no pide aceite cada año.",
    detail:
      "Retiramos la tarima deteriorada, regularizamos la base y colocamos el composite sobre rastreles de aluminio con fijación oculta. Dejamos separación entre lamas para que el agua drene.",
    services: ["Retirada de tarima", "Rastreles de aluminio", "Tarima composite"],
  },
  {
    slug: "acuchillado-barnizado-restaurante-madrid",
    title: "Suelo y escalera de un restaurante",
    type: "Restauración",
    category: "acuchillado",
    location: "Madrid Centro",
    area: "120 m²",
    duration: "4 días",
    images: [photo("restaurante-2"), photo("restaurante-3"), photo("restaurante-1"), photo("restaurante-4")],
    alt: "Salón de un restaurante con arcos de ladrillo y tarima maciza brillante",
    summary: "La tarima maciza original se quedó: acuchillada y con tres capas de barniz al agua.",
    detail:
      "Organizamos el trabajo por zonas para que el restaurante no tuviera que cerrar. Acuchillado con aspiración, masillado con polvo de la misma madera y tres capas de barniz al agua en salones y escalera.",
    services: ["Acuchillado", "Masillado y sellado", "Barnizado al agua"],
  },
  {
    slug: "aceitado-tarima-alcobendas",
    title: "Pulido y aceitado de tarima",
    type: "Mantenimiento",
    category: "lijado-barnizado",
    location: "Alcobendas",
    area: "58 m²",
    duration: "2 días",
    images: [photo("pino")],
    alt: "Habitación con tarima ancha de veta marcada y acabado mate al aceite",
    summary: "Aceite natural en mate para que se vea la veta y se note la madera al pisar.",
    detail:
      "Pulido en dos pasadas, limpieza del polvo y aceite natural a rodillo. Después, un bruñido final. El suelo queda mate y se repara por zonas, sin lijar toda la habitación.",
    services: ["Pulido", "Aceitado"],
  },
];

export const filters: { key: "todos" | ProjectCategory; label: string }[] = [
  { key: "todos", label: "Todos" },
  { key: "instalacion", label: "Instalación" },
  { key: "acuchillado", label: "Acuchillado" },
  { key: "lijado-barnizado", label: "Lijado y acabado" },
];
