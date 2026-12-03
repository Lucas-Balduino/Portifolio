/**
 * 4.1 — i18n nativo do Astro (`i18n` em `astro.config.mjs`): PT é o padrão, na raiz; EN fica em
 * `/en/…`, com as mesmas rotas. Os caminhos seguem o resto do site, sem barra no fim (`/en/projetos`).
 */
export const LOCALES = ['pt', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'pt';

/** Valor de `lang` / `hreflang` de cada locale. */
export const LANG_TAG: Record<Locale, string> = { pt: 'pt-BR', en: 'en' };

/** Chave do `localStorage` com o idioma escolhido no seletor (o tema usa `theme`). */
export const LANG_STORAGE_KEY = 'lang';

export const toLocale = (value?: string): Locale => (value === 'en' ? 'en' : DEFAULT_LOCALE);

/** Caminho sem o prefixo de idioma e sem barra no fim: `/en/projetos/` → `/projetos`. */
export function basePath(pathname: string): string {
	const trimmed = pathname.replace(/\/+$/, '') || '/';
	const stripped = trimmed.replace(/^\/en(?=\/|$)/, '');
	return stripped === '' ? '/' : stripped;
}

/** O mesmo caminho no idioma pedido: (`en`, `/projetos`) → `/en/projetos`; (`en`, `/`) → `/en`. */
export function localePath(locale: string | undefined, path: string): string {
	const base = basePath(path);
	if (toLocale(locale) === DEFAULT_LOCALE) return base;
	return base === '/' ? '/en' : `/en${base}`;
}
