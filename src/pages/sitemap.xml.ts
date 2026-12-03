import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { canonicalUrl } from '../site-config';
import { LANG_TAG, LOCALES, localePath } from '../lib/i18n';

// H4 — o currículo é página pública (link no Sobre), então entra no sitemap (só em PT).
const translatedPaths = ['/', '/projetos', '/sobre', '/contato'];
const ptOnlyPaths = ['/curriculo'];

// 4.1 — cada página traduzida aparece nas duas línguas, com os pares em xhtml:link (hreflang).
const alternateLinks = (path: string) =>
	[
		...LOCALES.map(
			(code) =>
				`    <xhtml:link rel="alternate" hreflang="${LANG_TAG[code]}" href="${canonicalUrl(localePath(code, path))}"/>`
		),
		`    <xhtml:link rel="alternate" hreflang="x-default" href="${canonicalUrl(path)}"/>`
	].join('\n');

const urlEntry = (loc: string, alternates?: string) =>
	`  <url>\n    <loc>${loc}</loc>${alternates ? `\n${alternates}` : ''}\n  </url>`;

export const GET: APIRoute = async () => {
	const projects = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
	const paths = [
		...translatedPaths,
		...projects.map((project) => `/projetos/${project.data.slug}`)
	];

	const entries = [
		...paths.flatMap((path) =>
			LOCALES.map((code) => urlEntry(canonicalUrl(localePath(code, path)), alternateLinks(path)))
		),
		...ptOnlyPaths.map((path) => urlEntry(canonicalUrl(path)))
	];

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;

	return new Response(body, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8'
		}
	});
};
