import { steps } from "@/data/services";

export function Process() {
  return (
    <section className="bg-bark text-white">
      <div className="wrap py-20 md:py-28">
        <h2 className="title">De la visita a la entrega</h2>
        <ol className="mt-12 grid gap-y-8 lg:grid-cols-5 lg:gap-x-8">
          {steps.map(({ title, text }, index) => (
            <li key={title} className="grid grid-cols-[3rem_1fr] border-t border-white/25 pt-5 lg:block">
              <span aria-hidden className="font-heading text-2xl font-bold text-leaf">{index + 1}</span>
              <div className="lg:mt-5">
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed text-white/85">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
