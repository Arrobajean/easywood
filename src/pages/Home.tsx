import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import ContactBand from "@/components/ContactBand";
import { Process } from "@/components/Process";
import ProjectCard from "@/components/ProjectCard";
import Seo from "@/components/Seo";
import { company } from "@/data/company";
import { projects } from "@/data/projects";
import { services } from "@/data/services";

const reviews = [
  { text: "El parquet del salón tenía veinte años y pensábamos cambiarlo. Lo acuchillaron y parece otro.", who: "Acuchillado en Madrid" },
  { text: "Vinieron, midieron y al día siguiente teníamos el presupuesto por partidas.", who: "Tarima en Pozuelo" },
  { text: "Trabajaron por zonas y no tuvimos que cerrar ningún día.", who: "Restaurante en el centro" },
];

export default function Home() {
  return (
    <>
      <Seo
        title="Easywood · Suelos de madera en Madrid"
        description="Instalación, acuchillado y barnizado de parquet y tarima en Madrid. Visita gratuita y presupuesto en 24 o 48 horas."
      />

      <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-bark text-white">
        <picture>
          <source media="(max-width: 767px)" srcSet="/images/suelos/hero-movil.webp" />
          <img
            src="/images/suelos/hero.webp"
            alt="Salón y cocina con suelo de tarima de pino recién acabado"
            fetchPriority="high"
            className="absolute inset-0 -z-10 size-full object-cover object-bottom"
          />
        </picture>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#1b140d]/90 via-[#1b140d]/70 via-55% to-transparent md:bg-gradient-to-r md:from-[#1b140d]/90 md:via-[#1b140d]/60 md:via-45%" />
        <div className="wrap flex flex-1 flex-col pb-24 pt-32 md:justify-center md:pt-28">
          <h1 className="max-w-[13ch] text-balance text-[clamp(2.75rem,7vw,5.5rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">
            Tu suelo de madera, como el primer día
          </h1>
          <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-white/95 md:text-xl">
            Instalamos, acuchillamos y barnizamos parquet y tarima en Madrid. La visita es gratuita y tienes el presupuesto
            en 24 o 48 horas.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={company.whatsappHref} className="btn btn-leaf">
              <SiWhatsapp aria-hidden /> Pedir presupuesto
            </a>
            <Link to="/nuestros-trabajos" className="btn btn-line">
              Ver trabajos
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap py-20 md:py-28">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="title max-w-[18ch]">Trabajos recientes en Madrid</h2>
          <Link to="/nuestros-trabajos" className="link">
            Ver todos los trabajos <ArrowRight aria-hidden className="size-5" />
          </Link>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} large={index === 0} />
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div>
            <h2 className="title">Qué le hacemos a tu suelo</h2>
            <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-ink-soft">
              Si se puede salvar, lo salvamos: acuchillar cuesta menos que cambiarlo. Si no, te ayudamos a elegir el nuevo.
            </p>
            <img
              src="/images/suelos/damero.webp"
              alt="Parquet de damero en dos tonos, recién terminado"
              loading="lazy"
              className="mt-10 hidden aspect-[4/3] w-full rounded-xl object-cover lg:block"
            />
          </div>
          <div>
            <ul className="border-t border-line">
              {services.map((service) => (
                <li key={service.title} className="border-b border-line py-6">
                  <h3 className="text-xl font-bold">{service.title}</h3>
                  <p className="mt-1.5 max-w-[56ch] leading-relaxed text-ink-soft">{service.description}</p>
                </li>
              ))}
            </ul>
            <Link to="/servicios" className="link mt-6">
              Ver qué incluye cada servicio <ArrowRight aria-hidden className="size-5" />
            </Link>
          </div>
        </div>
      </section>

      <Process />

      <section className="wrap grid items-center gap-12 py-20 md:py-28 lg:grid-cols-2 lg:gap-20">
        <img
          src="/images/suelos/espiga-detalle.webp"
          alt="Espiga de roble con la luz del balcón"
          loading="lazy"
          className="aspect-[4/3] w-full rounded-xl object-cover"
        />
        <div>
          <h2 className="title">Una familia que trabaja la madera</h2>
          <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-ink-soft">
            Quien va a verte a casa es quien luego hace el trabajo. Usamos barniz al agua, lijamos con aspiración y
            reaprovechamos la madera que está sana antes de poner una nueva.
          </p>
          <Link to="/la-empresa" className="link mt-6">
            Conócenos <ArrowRight aria-hidden className="size-5" />
          </Link>
        </div>
      </section>

      <section className="bg-white">
        <div className="wrap py-20 md:py-28">
          <h2 className="title">Qué dirían tus clientes</h2>
          <p className="mt-4 text-lg text-ink-soft">Opiniones de ejemplo. En tu web irían las tuyas.</p>
          <ul className="mt-12 grid gap-10 md:grid-cols-3">
            {reviews.map(({ text, who }) => (
              <li key={who} className="border-t-2 border-bark pt-6">
                <p className="text-lg leading-relaxed">«{text}»</p>
                <p className="mt-4 text-ink-soft">{who}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
