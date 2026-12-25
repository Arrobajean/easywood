import { Check } from "lucide-react";
import ContactBand from "@/components/ContactBand";
import PageTitle from "@/components/PageTitle";
import Seo from "@/components/Seo";
import { services } from "@/data/services";

export default function Services() {
  return (
    <>
      <Seo
        title="Servicios · Easywood"
        description="Instalación de parquet y tarima, acuchillado, barnizado al agua, pulido, aceitado, laminados y composite en Madrid."
      />
      <div className="wrap pb-20 pt-36 md:pb-28 md:pt-44">
        <PageTitle title="Servicios">
          Seis maneras de tratar un suelo. Si no sabes cuál necesita el tuyo, lo vemos en la visita gratuita.
        </PageTitle>
        <ul className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-2">
          {services.map(({ title, description, includes, image, alt }) => (
            <li key={title}>
              <img src={image} alt={alt} loading="lazy" className="aspect-[16/10] w-full rounded-xl object-cover" />
              <h2 className="mt-6 text-2xl font-bold">{title}</h2>
              <p className="mt-2 max-w-[56ch] leading-relaxed text-ink-soft">{description}</p>
              <ul className="mt-4 space-y-2">
                {includes.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check aria-hidden className="mt-1 size-4 shrink-0 text-leaf-deep" />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
      <ContactBand />
    </>
  );
}
