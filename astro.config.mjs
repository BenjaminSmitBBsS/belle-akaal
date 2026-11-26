import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://benjaminsmitbbss.github.io',
  base: process.env.GITHUB_ACTIONS ? '/belle-akaal' : '/',
});
