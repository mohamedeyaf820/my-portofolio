import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/** Les liens entre langues et l'image de partage exigent des adresses complètes : Vercel donne la sienne, ailleurs définir SITE_URL. */
const host = process.env.SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);

const languageLinks: Plugin = {
  name: 'language-links',
  transformIndexHtml(_html, { path }) {
    if (!host) return;
    const fr = new URL('/', host).href;
    const en = new URL('/en/', host).href;
    const english = path.startsWith('/en/');
    const self = english ? en : fr;
    const link = (attrs: Record<string, string>) => ({ tag: 'link', attrs, injectTo: 'head' as const });
    const meta = (attrs: Record<string, string>) => ({ tag: 'meta', attrs, injectTo: 'head' as const });
    return [
      link({ rel: 'canonical', href: self }),
      link({ rel: 'alternate', hreflang: 'fr', href: fr }),
      link({ rel: 'alternate', hreflang: 'en', href: en }),
      link({ rel: 'alternate', hreflang: 'x-default', href: en }),
      meta({ property: 'og:url', content: self }),
      meta({ property: 'og:image', content: new URL(`/img/partage-${english ? 'en' : 'fr'}.jpg`, host).href }),
      meta({ property: 'og:image:width', content: '1200' }),
      meta({ property: 'og:image:height', content: '630' }),
      meta({ property: 'og:image:alt', content: english ? 'Portrait of Mohamed Faye, data scientist in Dakar' : 'Portrait de Mohamed Faye, data scientist à Dakar' }),
      meta({ name: 'twitter:card', content: 'summary_large_image' }),
    ];
  },
};

/** Les deux polices arrivent avec la page : le texte ne change pas de taille sous les yeux. */
const preloadFonts: Plugin = {
  name: 'preload-fonts',
  transformIndexHtml: {
    order: 'post',
    handler: (_html, { bundle }) =>
      Object.keys(bundle ?? {})
        .filter((file) => /(besley|instrument-sans)-latin-wght.*\.woff2$/.test(file))
        .map((file) => ({ tag: 'link', attrs: { rel: 'preload', href: `/${file}`, as: 'font', type: 'font/woff2', crossorigin: '' }, injectTo: 'head' })),
  },
};

export default defineConfig({
  plugins: [react(), languageLinks, preloadFonts],
  server: { port: 3000 },
  build: { rollupOptions: { input: ['index.html', 'en/index.html'] } },
});
