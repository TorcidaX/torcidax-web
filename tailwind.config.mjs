// tailwind.config.mjs
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'neon-green': '#92E426',
        'brand-dark-blue': '#10192F',
        'brand-gold': '#F59E0B',
        'vision-blue': '#2563EB', // <-- Nuestro nuevo color para la Visión
      },
      boxShadow: {
        'neon-green': '0px 4px 25px rgba(146, 228, 38, 0.4)',
      }
    },
  },
  plugins: [],
}