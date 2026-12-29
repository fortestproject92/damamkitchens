import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://damamkitchens.com',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
});
