import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://hollanddm.github.io',
  trailingSlash: 'always',
  markdown: { shikiConfig: { theme: 'github-dark' } },
});
