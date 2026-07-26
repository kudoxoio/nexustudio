
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://kudoxoio.github.io',
  base: '/nexustudio',
  integrations: [react(), tailwind()],
  output: 'static'
});
