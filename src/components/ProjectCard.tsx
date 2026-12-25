import { Link } from "react-router-dom";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <Link
      to={`/nuestros-trabajos/${project.slug}`}
      className={`group relative block overflow-hidden rounded-xl bg-bark ${large ? "aspect-[4/3] lg:col-span-2 lg:row-span-2 lg:aspect-auto" : "aspect-[4/3]"}`}
    >
      <img
        src={project.images[0]}
        alt={project.alt}
        loading="lazy"
        className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/55 to-transparent p-5 pt-20 text-white">
        <h3 className={`text-balance font-bold ${large ? "text-2xl md:text-3xl" : "text-xl"}`}>{project.title}</h3>
        <p className="mt-1 text-white/90">
          {project.type} en {project.location} · {project.area}
        </p>
      </div>
    </Link>
  );
}
