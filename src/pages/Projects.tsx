import { useState } from "react";
import ContactBand from "@/components/ContactBand";
import PageTitle from "@/components/PageTitle";
import ProjectCard from "@/components/ProjectCard";
import Seo from "@/components/Seo";
import { filters, projects } from "@/data/projects";

export default function Projects() {
  const [active, setActive] = useState<(typeof filters)[number]["key"]>("todos");
  const visible = projects.filter(({ category }) => active === "todos" || category === active);

  return (
    <>
      <Seo
        title="Trabajos · Easywood"
        description="Suelos de madera instalados y restaurados en Madrid, Pozuelo, Las Rozas, Alcobendas y Villanueva del Pardillo."
      />
      <div className="wrap pb-20 pt-36 md:pb-28 md:pt-44">
        <PageTitle title="Trabajos">
          Busca uno que se parezca al tuyo: cada ficha dice dónde fue, cuántos metros tenía y cuántos días llevó.
        </PageTitle>
        <div role="group" aria-label="Filtrar trabajos" className="mt-10 flex flex-wrap gap-2">
          {filters.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              aria-pressed={active === key}
              onClick={() => setActive(key)}
              className="min-h-11 rounded-full border border-bark px-5 font-heading font-medium transition-colors hover:bg-bark/10 aria-pressed:bg-bark aria-pressed:text-white"
            >
              {label}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
      <ContactBand />
    </>
  );
}
