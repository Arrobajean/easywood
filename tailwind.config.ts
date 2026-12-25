import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ["Montserrat", "sans-serif"],
        body: ["Merriweather", "serif"],
        sans: ["Montserrat", "sans-serif"],
      },
      colors: {
        marble: "#F5F4F2",
        bark: "#2A2520",
        ink: { DEFAULT: "#1E1A16", soft: "#5A534A" },
        line: "#D9D4CB",
        /** Verde del logo: fondo de botones y detalles; `deep` para texto sobre claro. */
        leaf: { DEFAULT: "#74BD51", deep: "#3B7420" },
      },
    },
  },
  plugins: [],
} satisfies Config;
