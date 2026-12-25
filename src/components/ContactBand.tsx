import { Link } from "react-router-dom";
import { SiWhatsapp } from "react-icons/si";
import { company } from "@/data/company";

/** Cierre de página: WhatsApp, formulario, teléfono y correo. */
export default function ContactBand() {
  return (
    <section className="relative isolate overflow-hidden bg-bark text-white">
      <img
        src="/images/suelos/restaurante-3.webp"
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-10 size-full object-cover opacity-30"
      />
      <div className="wrap py-24 md:py-32">
        <h2 className="max-w-[16ch] text-balance text-4xl font-bold leading-[1.08] md:text-6xl">Mándanos una foto de tu suelo</h2>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-white/90">
          Con eso y los metros aproximados te decimos si se puede recuperar o conviene cambiarlo.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a href={company.whatsappHref} className="btn btn-leaf">
            <SiWhatsapp aria-hidden /> Escribir por WhatsApp
          </a>
          <Link to="/contacto" className="btn btn-line">
            Pedir presupuesto
          </Link>
        </div>
        <p className="mt-8 flex flex-wrap gap-x-6 text-white/90">
          <a href={company.phoneHref} className="py-2 underline-offset-4 hover:underline">{company.phone}</a>
          <a href={company.emailHref} className="py-2 underline-offset-4 hover:underline">{company.email}</a>
        </p>
      </div>
    </section>
  );
}
