import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://anentspannt.de',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  compressHTML: false,
});
