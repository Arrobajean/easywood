import assert from "node:assert/strict";
import { test } from "node:test";
import { validateLead } from "./leads.ts";

const ok = { nombre: "Ana", telefono: "600 000 000", email: "", mensaje: "Parquet de 40 metros", website: "" };

test("basta con teléfono o con correo", () => {
  assert.deepEqual(validateLead(ok), {});
  assert.deepEqual(validateLead({ ...ok, telefono: "", email: "ana@ejemplo.es" }), {});
});

test("sin forma de contestar, avisa", () => {
  assert.ok(validateLead({ ...ok, telefono: "" }).telefono);
});

test("rechaza teléfono y correo mal escritos y mensajes vacíos", () => {
  const errors = validateLead({ nombre: " ", telefono: "12", email: "ana@", mensaje: "hola", website: "" });
  assert.deepEqual(Object.keys(errors).sort(), ["email", "mensaje", "nombre", "telefono"]);
});
