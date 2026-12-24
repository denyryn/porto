// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';
import mdx from '@astrojs/mdx';
import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  // SSR by default (Vercel serverless); the existing pages opt back into
  // prerendering so the portfolio stays static. Any new route is server-rendered
  // unless it also exports `prerender = true`.
  output: 'server',

  markdown: {
    shikiConfig: { theme: 'css-variables' },
  },

  vite: {
    plugins: [tailwindcss()],
  },

  adapter: vercel(),
  integrations: [
    mdx(),
    icon({
      include: {
        lucide: ['clipboard', 'check', 'wrap-text', 'link-2', 'share-2', 'x', 'mail', 'rss'],
        'simple-icons': ['whatsapp', 'x', 'instagram', 'telegram', 'linkedin', 'facebook'],
      },
    }),
  ],
});
