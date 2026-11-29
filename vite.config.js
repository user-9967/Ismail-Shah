import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function resolveSiteUrl() {
  const explicit = process.env.VITE_SITE_URL || process.env.URL;
  if (explicit) return explicit.replace(/\/+$/, '');

  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  if (vercelHost) return `https://${vercelHost.replace(/\/+$/, '')}`;

  return '';
}

const injectSiteUrlPlugin = () => ({
  name: 'inject-site-url',
  transformIndexHtml(html) {
    return html.replaceAll('__SITE_URL__', resolveSiteUrl());
  },
});

export default defineConfig({
  plugins: [react(), injectSiteUrlPlugin()],
});
