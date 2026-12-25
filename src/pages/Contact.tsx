import { type FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { SiWhatsapp } from "react-icons/si";
import PageTitle from "@/components/PageTitle";
import Seo from "@/components/Seo";
import { company } from "@/data/company";
import { IS_DEMO, openDemoNotice } from "@/lib/demo";
import { type Lead, type LeadErrors, sendLead, validateLead } from "@/lib/leads";

const EMPTY: Lead = { nombre: "", telefono: "", email: "", mensaje: "", website: "" };

const fields = [
  { name: "nombre", label: "Nombre", type: "text", autoComplete: "name" },
  { name: "telefono", label: "Teléfono", type: "tel", autoComplete: "tel" },
  { name: "email", label: "Correo (opcional)", type: "email", autoComplete: "email" },
] as const;

export default function Contact() {
  const [lead, setLead] = useState(EMPTY);
  const [errors, setErrors] = useState<LeadErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [failure, setFailure] = useState("");

  const set = (name: keyof Lead, value: string) => {
    setLead((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const found = validateLead(lead);
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) {
      form.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus();
      return;
    }
    if (lead.website) return;
    if (IS_DEMO) return openDemoNotice();

    setStatus("sending");
    setFailure("");
    try {
      await sendLead(lead);
      setLead(EMPTY);
      setStatus("sent");
    } catch (error) {
      setFailure(error instanceof Error ? error.message : "No hemos podido enviar el mensaje.");
      setStatus("idle");
    }
  };

  const errorProps = (name: keyof Lead) => ({
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `error-${name}` : undefined,
  });

  return (
    <>
      <Seo title="Contacto · Easywood" description="Pide presupuesto para tu suelo de madera en Madrid. Visita gratuita." />
      <div className="wrap pb-24 pt-36 md:pb-32 md:pt-44">
        <PageTitle title="Pide presupuesto">
          Cuéntanos qué suelo tienes y cuántos metros son. Te llamamos para cerrar la visita, que es gratuita.
        </PageTitle>
        <div className="mt-12 grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-24">
          <form onSubmit={onSubmit} noValidate className="grid gap-6 sm:grid-cols-2">
            {fields.map(({ name, label, type, autoComplete }) => (
              <div key={name} className={name === "email" ? "sm:col-span-2" : ""}>
                <label htmlFor={name} className="font-heading font-semibold">{label}</label>
                <input
                  id={name}
                  name={name}
                  type={type}
                  autoComplete={autoComplete}
                  value={lead[name]}
                  onChange={(event) => set(name, event.target.value)}
                  className="field"
                  {...errorProps(name)}
                />
                <FieldError name={name} message={errors[name]} />
              </div>
            ))}
            <div className="sm:col-span-2">
              <label htmlFor="mensaje" className="font-heading font-semibold">Tu suelo</label>
              <textarea
                id="mensaje"
                name="mensaje"
                rows={5}
                placeholder="Por ejemplo: parquet de roble de 1998, unos 60 m², con el barniz levantado"
                value={lead.mensaje}
                onChange={(event) => set("mensaje", event.target.value)}
                className="field resize-y"
                {...errorProps("mensaje")}
              />
              <FieldError name="mensaje" message={errors.mensaje} />
            </div>
            <input
              name="website"
              value={lead.website}
              onChange={(event) => set("website", event.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              className="hidden"
            />
            <div className="sm:col-span-2">
              <button type="submit" disabled={status === "sending"} className="btn btn-bark w-full sm:w-auto">
                {status === "sending" ? "Enviando…" : "Pedir presupuesto"}
              </button>
              <p className="mt-4 text-ink-soft">
                Usamos tus datos solo para contestarte. <Link to="/aviso" className="underline underline-offset-4">Más información</Link>
              </p>
              <p role="status" className="mt-4 font-bold empty:hidden">
                {status === "sent" ? "Recibido. Te llamamos para cerrar la visita." : failure}
              </p>
            </div>
          </form>

          <address className="not-italic">
            <a href={company.whatsappHref} className="btn btn-leaf w-full sm:w-auto">
              <SiWhatsapp aria-hidden /> Escribir por WhatsApp
            </a>
            <dl className="mt-8 border-t border-line">
              <Row label="Teléfono"><a href={company.phoneHref} className="underline-offset-4 hover:underline">{company.phone}</a></Row>
              <Row label="Correo"><a href={company.emailHref} className="underline-offset-4 hover:underline">{company.email}</a></Row>
              <Row label="Dirección">{company.address}</Row>
              <Row label="Horario">{company.hours.map((line) => <span key={line} className="block">{line}</span>)}</Row>
            </dl>
          </address>
        </div>
      </div>
    </>
  );
}

function FieldError({ name, message }: { name: string; message?: string }) {
  if (!message) return null;
  return <p id={`error-${name}`} className="mt-2 text-[#a3261d]">{message}</p>;
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-line py-4">
      <dt className="text-ink-soft">{label}</dt>
      <dd className="mt-1 text-lg font-bold">{children}</dd>
    </div>
  );
}
