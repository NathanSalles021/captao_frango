// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Quando o domínio estiver definido, preencha PUBLIC_SITE_URL (ex.: no painel da hospedagem).
// Com ele, o site passa a gerar URLs canônicas absolutas.
const site = process.env.PUBLIC_SITE_URL || undefined;

export default defineConfig({
  site,
  trailingSlash: 'never',
  build: { format: 'file' },
  vite: { plugins: [tailwindcss()] },
});
