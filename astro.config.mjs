// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Quando o domínio estiver definido, preencha PUBLIC_SITE_URL (ex.: no painel da hospedagem).
// Com ele, o site passa a gerar URLs canônicas absolutas e o sitemap.
const site = process.env.PUBLIC_SITE_URL || undefined;

const imageHosts = [
  'https://static-images.ifood.com.br',
  'https://instadelivery-public.nyc3.cdn.digitaloceanspaces.com',
];

export default defineConfig({
  site,
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: site ? [sitemap({ filter: (page) => !page.includes('404') })] : [],
  security: {
    // CSP em <meta>, com hashes dos scripts gerados pelo Astro.
    // style-src permite 'unsafe-inline' por causa dos atributos style (atraso das animações).
    csp: {
      directives: [
        "default-src 'self'",
        `img-src 'self' data: ${imageHosts.join(' ')}`,
        "font-src 'self'",
        "connect-src 'self'",
        'frame-src https://www.google.com',
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'none'",
      ],
      styleDirective: { resources: ["'self'", "'unsafe-inline'"] },
    },
  },
  // Sem Markdown no projeto: desliga o Shiki, incompatível com a CSP
  markdown: { syntaxHighlight: false },
  vite: { plugins: [tailwindcss()] },
});
