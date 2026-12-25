import ContactBand from "@/components/ContactBand";
import PageTitle from "@/components/PageTitle";
import Seo from "@/components/Seo";
import { Process } from "@/components/Process";

const habits = [
  { title: "Primero, salvar lo que hay", text: "Un parquet macizo aguanta varios acuchillados. Te decimos cuántos le quedan al tuyo antes de hablar de cambiarlo." },
  { title: "Sin polvo por la casa", text: "Lijamos con aspiración y tapamos puertas y muebles. Al terminar, limpiamos nosotros." },
  { title: "Un presupuesto que se entiende", text: "Por partidas: metros, material, acabado y días. Si algo cambia en la obra, lo hablamos antes de seguir." },
];

export default function About() {
  return (
    <>
      <Seo title="Nosotros · Easywood" description="Quiénes somos y cómo trabajamos los suelos de madera en Madrid." />
      <div className="wrap pb-20 pt-36 md:pb-28 md:pt-44">
        <PageTitle title="Una familia que trabaja la madera">
          Instalamos y restauramos parquet y tarima en Madrid. Quien va a verte a casa es quien luego hace el trabajo.
        </PageTitle>
        <div className="mt-12 grid gap-4 md:grid-cols-[1.6fr_1fr]">
          <img
            src="/images/suelos/pino-obra.webp"
            alt="Tarima de pino recién colocada, todavía sin barnizar"
            className="aspect-[4/3] w-full rounded-xl object-cover md:h-full"
          />
          <img
            src="/images/suelos/restaurante-1.webp"
            alt="Escalera de madera maciza restaurada"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-xl object-cover md:aspect-[4/5]"
          />
        </div>
        <ul className="mt-16 grid gap-10 md:grid-cols-3">
          {habits.map(({ title, text }) => (
            <li key={title} className="border-t-2 border-bark pt-6">
              <h2 className="text-xl font-bold">{title}</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">{text}</p>
            </li>
          ))}
        </ul>
      </div>
      <Process />
      <ContactBand />
    </>
  );
}
