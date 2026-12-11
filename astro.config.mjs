import { defineConfig } from 'astro/config';

// SITE y BASE se pueden sobreescribir al desplegar (p. ej. GitHub Pages en /portfolio).
export default defineConfig({
  site: process.env.SITE ?? 'https://raullzn.github.io',
  base: process.env.BASE ?? '/',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
