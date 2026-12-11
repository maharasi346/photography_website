// @ts-check
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';

const astroPrerenderEntry = fileURLToPath(
  new URL('./node_modules/astro/dist/entrypoints/prerender.js', import.meta.url),
);

// https://astro.build/config
export default defineConfig({`r`n  site: 'https://maharasi346.github.io',`r`n  base: '/photography_website',
  vite: {
    resolve: {
      alias: {
        'astro/entrypoints/prerender': astroPrerenderEntry,
      },
    },
  },
});
