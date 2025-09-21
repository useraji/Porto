import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
	pages : true,
  compatibilityDate: "2025-07-15",
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  modules: ["@nuxt/icon", "nuxt-marquee"],
});