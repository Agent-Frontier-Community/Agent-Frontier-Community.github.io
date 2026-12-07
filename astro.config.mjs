import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://agent-frontier-community.github.io',
  markdown: {
    shikiConfig: { theme: 'vitesse-light' },
  },
});
