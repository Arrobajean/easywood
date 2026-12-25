export interface Lead {
  nombre: string;
  telefono: string;
  email: string;
  mensaje: string;
  /** Campo trampa: vacío si escribe una persona. */
  website: string;
}

export type LeadErrors = Partial<Record<keyof Lead, string>>;

export function validateLead(lead: Lead): LeadErrors {
  const errors: LeadErrors = {};
  const email = lead.email.trim();
  const phone = lead.telefono.trim();

  if (!lead.nombre.trim()) errors.nombre = "Escribe tu nombre.";
  if (!email && !phone) errors.telefono = "Déjanos un teléfono o un correo para contestarte.";
  if (phone && !/^\+?[0-9\s-]{9,16}$/.test(phone)) errors.telefono = "Revisa el teléfono: faltan o sobran cifras.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Revisa el correo: falta la @ o el dominio.";
  if (lead.mensaje.trim().length < 10) errors.mensaje = "Cuéntanos un poco más: qué suelo es y cuántos metros tiene.";

  return errors;
}

/** Envía el contacto a la función de Firebase (`functions/`). Lanza un error legible si falla. */
export async function sendLead(lead: Lead) {
  const response = await fetch(
    `https://us-central1-${import.meta.env.VITE_FIREBASE_PROJECT_ID}.cloudfunctions.net/contactFormHandler`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lead, userAgent: navigator.userAgent }),
    },
  );
  if (response.status === 429) throw new Error("Has enviado varios mensajes seguidos. Espera unos minutos.");
  if (!response.ok) throw new Error("No hemos podido enviar el mensaje. Prueba otra vez o llámanos.");
}
