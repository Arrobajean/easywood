import { Link } from "react-router-dom";
import { company } from "@/data/company";
import { IS_DEMO } from "@/lib/demo";

export default function Footer() {
  return (
    <footer className="bg-bark text-white/80">
      <div className="wrap grid gap-10 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <img src="/images/logo/easywood.webp" alt="Easywood" width={480} height={124} loading="lazy" className="h-12 w-auto" />
          <p className="mt-5 max-w-[34ch] leading-relaxed">Parquet, tarima y laminados en Madrid. Instalación, acuchillado y acabado.</p>
        </div>
        <address className="space-y-2 not-italic">
          <p className="font-heading font-semibold text-white">Contacto</p>
          <p><a href={company.phoneHref} className="inline-block py-1 hover:text-leaf">{company.phone}</a></p>
          <p><a href={company.emailHref} className="inline-block py-1 hover:text-leaf">{company.email}</a></p>
          <p>{company.address}</p>
        </address>
        <div className="space-y-2">
          <p className="font-heading font-semibold text-white">Horario</p>
          {company.hours.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="wrap flex flex-col gap-3 pb-24 pt-6 text-sm sm:flex-row sm:justify-between">
          <p>
            {IS_DEMO && "Web de ejemplo: Easywood no es una empresa real. "}
            <Link to="/aviso" className="inline-block py-1 underline underline-offset-4 hover:text-leaf">
              Aviso sobre esta web
            </Link>
          </p>
          <p>
            Web hecha por{" "}
            <a href="https://www.404studios.es" className="inline-block py-1 text-white underline underline-offset-4 hover:text-leaf">
              404studios
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
