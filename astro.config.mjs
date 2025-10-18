// astro.config.mjs
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.config.mjs
export default defineConfig({
  integrations: [tailwind()]
});