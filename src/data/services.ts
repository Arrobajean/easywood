export interface Service {
  title: string;
  description: string;
  includes: string[];
  image: string;
  alt: string;
}

export const services: Service[] = [
  {
    title: "Instalación de parquet y tarima",
    description: "Maciza, multicapa o flotante. Medimos, nivelamos la base y colocamos.",
    includes: ["Nivelación de la base", "Colocación pegada, clavada o flotante", "Rodapiés y remates"],
    image: "/images/suelos/damero.webp",
    alt: "Parquet de damero en dos tonos de madera",
  },
  {
    title: "Acuchillado y restauración",
    description: "Quitamos rayas y desgaste, y cambiamos solo las lamas que no tienen arreglo.",
    includes: ["Lijado en varias pasadas", "Relleno de juntas", "Cambio de lamas dañadas"],
    image: "/images/suelos/merbau-1.webp",
    alt: "Tarima de merbau después del acuchillado",
  },
  {
    title: "Barnizado al agua",
    description: "Sin olor y resistente. Eliges mate, satinado o brillo.",
    includes: ["Dos o tres capas", "Secado controlado entre capas", "Muestra del acabado en tu suelo"],
    image: "/images/suelos/barniz-agua-1.webp",
    alt: "Parquet en espiga clara con barniz al agua",
  },
  {
    title: "Pulido",
    description: "Para un suelo sano que ha perdido el brillo. Casi no rebaja la madera.",
    includes: ["Pulido fino en dos pasadas", "Limpieza del polvo", "Sellado de protección"],
    image: "/images/suelos/restaurante-3.webp",
    alt: "Tarima maciza pulida en un salón con arcos",
  },
  {
    title: "Aceitado y mantenimiento",
    description: "Aceites y ceras que marcan la veta y se retocan por zonas.",
    includes: ["Aceite natural a rodillo", "Bruñido final", "Guía de cuidado para casa"],
    image: "/images/suelos/pino.webp",
    alt: "Tarima ancha con acabado mate al aceite",
  },
  {
    title: "Laminados y composite",
    description: "Aspecto de madera donde la madera sufre: cocinas, alquileres y terrazas.",
    includes: ["Laminado de alta resistencia", "Composite para exterior", "Fijación oculta"],
    image: "/images/suelos/composite-1.webp",
    alt: "Terraza de composite con escalones",
  },
];

export const steps = [
  { title: "Visita gratuita", text: "Medimos, vemos cómo está el suelo y te decimos si se puede salvar." },
  { title: "Presupuesto en 24 o 48 horas", text: "Por partidas, con el material y el acabado que has elegido." },
  { title: "Fecha y preparación", text: "Cerramos el calendario, protegemos los muebles y preparamos la base." },
  { title: "Trabajo", text: "Lijamos con aspiración y aplicamos el acabado respetando los secados." },
  { title: "Entrega", text: "Limpiamos, repasamos el suelo contigo y te dejamos la guía de cuidado." },
];
