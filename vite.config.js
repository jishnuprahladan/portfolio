import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site's public address, used for link previews (LinkedIn, WhatsApp, X).
// Set VITE_SITE_URL (e.g. https://jishnuprahladan.dev) in Vercel; otherwise Vercel's
// production domain is used automatically, and plain relative paths elsewhere.
const site = (
  process.env.VITE_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
).replace(/\/$/, '');

const siteUrl = () => ({
  name: 'site-url',
  transformIndexHtml: (html) => html.replaceAll('__SITE_URL__/', site ? `${site}/` : './'),
});

export default defineConfig({
  base: './',
  plugins: [react(), siteUrl()],
  define: { __ON_VERCEL__: JSON.stringify(Boolean(process.env.VERCEL)) },
  build: { chunkSizeWarningLimit: 1200 },
});
