// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import { checkStamp } from './scripts/cv-pdf-stamp.mjs';

/**
 * O PDF do currículo é estático (public/Resume/) e a Vercel não tem navegador para gerá-lo. O build
 * falha se a página do currículo ou os cases mudaram depois da última `npm run cv:pdf`.
 * Escape, só se for de propósito: CV_PDF_STALE_OK=1.
 */
const cvPdfCheck = {
  name: 'cv-pdf-check',
  hooks: {
    'astro:build:start': ({ logger }) => {
      const problems = checkStamp(process.cwd());
      if (problems.length === 0) return;
      const message = `PDF do currículo desatualizado: ${problems.join('; ')}. Rode \`npm run cv:pdf\` e commite os PDFs e scripts/cv-pdf-stamp.json.`;
      if (process.env.CV_PDF_STALE_OK === '1') logger.warn(message);
      else throw new Error(message);
    }
  }
};

// Output estático (A3). site = URL de produção da 2.12.
export default defineConfig({
  site: 'https://lucasbalduino.vercel.app',
  output: 'static',
  integrations: [react(), mdx(), cvPdfCheck],
  // `npm run cv:pdf` sobe o dev com CV_PDF=1: sem a barra de dev, que sairia no PDF.
  devToolbar: { enabled: process.env.CV_PDF !== '1' },
  // 4.1 (A5) — PT na raiz, sem prefixo; EN em /en/. Sem ES. Caminhos em src/lib/i18n.ts.
  i18n: {
    locales: ['pt', 'en'],
    defaultLocale: 'pt',
    routing: { prefixDefaultLocale: false }
  }
});
