# Easywood

Web de ejemplo de 404studios para empresas que instalan y restauran suelos de madera. La empresa no existe: los trabajos, las opiniones y los datos de contacto son de muestra.

**Demo:** https://easywood.vercel.app · **Ficha:** https://www.404studios.es/casos-de-exito/easywood

## Qué enseña

- Portada con imagen a sangre y dos caminos: pedir presupuesto o ver trabajos.
- Trabajos con filtro y ficha propia (zona, metros, días y qué se hizo).
- Seis servicios con lo que incluye cada uno y un proceso en cinco pasos.
- Formulario con validación y campo trampa contra el spam.

## Stack

Vite, React 18, TypeScript estricto, Tailwind CSS y React Router. `functions/` y `firestore.rules` guardan la parte de servidor del formulario (Firebase), que la demo no usa.

## Cómo ejecutarlo

```bash
npm install
npm run dev      # desarrollo
npm run build    # tipos + build en dist/
npm test         # validación del formulario
npm run lint
```

## Adaptarla a un cliente

1. `src/lib/demo.ts`: `IS_DEMO = false`. Desaparece el aviso, los enlaces de contacto funcionan y el formulario envía a la función de Firebase.
2. `src/data/`: contacto, trabajos y servicios. Las fotos van en `public/images/suelos/`.
3. `index.html`: quitar `noindex` y poner el dominio en `og:image`.
4. Cambiar las opiniones de ejemplo de `src/pages/Home.tsx` y el texto de `src/pages/Notice.tsx` por el aviso legal y la política de privacidad del cliente.
5. Rellenar `.env` con los valores de `.env.example` y desplegar `functions/`.
