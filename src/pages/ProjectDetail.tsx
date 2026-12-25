import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import ContactBand from "@/components/ContactBand";
import Seo from "@/components/Seo";
import { projects } from "@/data/projects";
import NotFound from "./NotFound";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  // `key`: al pasar de un trabajo a otro, la galería vuelve a la primera foto.
  return project ? <Detail key={project.slug} project={project} /> : <NotFound />;
}

function Detail({ project }: { project: (typeof projects)[number] }) {
  const [current, setCurrent] = useState(0);
  const facts = [
    ["Zona", project.location],
    ["Superficie", project.area],
    ["Duración", project.duration],
    ["Qué se hizo", project.services.join(", ")],
  ];

  return (
    <>
      <Seo title={`${project.title} en ${project.location} · Easywood`} description={project.summary} />
      <div className="wrap pb-20 pt-32 md:pb-28 md:pt-36">
        <Link to="/nuestros-trabajos" className="link">
          <ArrowLeft aria-hidden className="size-5" /> Todos los trabajos
        </Link>
        <h1 className="mt-5 max-w-[20ch] text-balance text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] md:text-6xl">
          {project.title}
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <div>
            <img
              src={project.images[current]}
              alt={project.alt}
              className="aspect-[4/3] w-full rounded-xl object-cover"
            />
            {project.images.length > 1 && (
              <div className="mt-3 flex gap-3" role="group" aria-label="Fotos del trabajo">
                {project.images.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setCurrent(index)}
                    aria-label={`Ver foto ${index + 1} de ${project.images.length}`}
                    aria-pressed={index === current}
                    className="w-24 overflow-hidden rounded-lg opacity-70 transition-opacity hover:opacity-100 aria-pressed:opacity-100 aria-pressed:outline aria-pressed:outline-2 aria-pressed:outline-offset-2 aria-pressed:outline-bark"
                  >
                    <img src={image} alt="" className="aspect-[4/3] w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div>
            <p className="text-xl leading-relaxed">{project.summary}</p>
            <p className="mt-5 leading-relaxed text-ink-soft">{project.detail}</p>
            <dl className="mt-8 border-t border-line">
              {facts.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-line py-4">
                  <dt className="text-ink-soft">{label}</dt>
                  <dd className="font-bold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
      <ContactBand />
    </>
  );
}
