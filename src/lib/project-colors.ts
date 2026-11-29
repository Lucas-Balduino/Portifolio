/**
 * G1 — "o site é neutro; a cor vem dos projetos". A cor marcada com `main: true` em
 * `design_system.colors` vira variáveis CSS no card e no case. Nenhuma cor nova: as variantes saem
 * dessa cor misturada com branco ou preto até passar AA em cada tema.
 */

type Rgb = [number, number, number];

const hexToRgb = (hex: string): Rgb => {
	const value = hex.replace('#', '');
	const full = value.length === 3 ? [...value].map((c) => c + c).join('') : value;
	return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16)) as Rgb;
};

const rgbToHex = (rgb: Rgb) =>
	'#' + rgb.map((c) => Math.round(c).toString(16).padStart(2, '0')).join('');

const luminance = ([r, g, b]: Rgb) => {
	const channel = (c: number) => {
		const s = c / 255;
		return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
	};
	return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
};

export const contrast = (a: string, b: string) => {
	const [hi, lo] = [luminance(hexToRgb(a)), luminance(hexToRgb(b))].sort((x, y) => y - x);
	return (hi + 0.05) / (lo + 0.05);
};

/** Mistura `a` com `b` (t = quanto de `b`). */
const mix = (a: string, b: string, t: number) => {
	const [ra, rb] = [hexToRgb(a), hexToRgb(b)];
	return rgbToHex(ra.map((c, i) => c + (rb[i] - c) * t) as Rgb);
};

/** Puxa a cor para `toward` até ter `min` de contraste com todos os fundos. */
const ensureContrast = (color: string, backgrounds: string[], toward: string, min: number) => {
	for (let t = 0; t <= 1.0001; t += 0.02) {
		const candidate = mix(color, toward, t);
		if (backgrounds.every((bg) => contrast(candidate, bg) >= min)) return candidate;
	}
	return toward;
};

/** Tinta (texto) sobre a cor: o tom do site que contrasta mais. */
const inkOn = (color: string, dark: string, light: string) =>
	contrast(color, dark) >= contrast(color, light) ? dark : light;

/** Fundo tingido do card: o máximo de cor em que o texto cinza ainda passa AA. */
const tint = (color: string, surface: string, text: string, muted: string) => {
	for (let t = 0.2; t > 0; t -= 0.02) {
		const candidate = mix(surface, color, t);
		if (contrast(muted, candidate) >= 4.5 && contrast(text, candidate) >= 7) return candidate;
	}
	return surface;
};

// Valores de src/styles/tokens.css.
const DARK = { bg: '#0b0b0d', surface: '#0f1113', text: '#f5f5f6', muted: '#9a9aa2' };
const LIGHT = { bg: '#ffffff', surface: '#f7f7f8', text: '#0b0b0b', muted: '#5d5d66' };

type Color = { name: string; hex: string; main?: boolean };

/**
 * Variáveis do projeto num `style` inline. `-d`/`-l` são as variantes do tema escuro/claro:
 * acento (`--pc-a`, ≥4,5:1 com o fundo), tinta sobre o acento (`--pc-a-ink`) e fundo tingido do card (`--pc-t`). O CSS escolhe pelo tema.
 * Sem cor marcada, nada: o projeto fica neutro.
 */
export function projectColorStyle(colors: Color[] | undefined) {
	const main = colors?.find((color) => color.main)?.hex.toLowerCase();
	if (!main) return undefined;
	const accentDark = ensureContrast(main, [DARK.bg, DARK.surface], '#ffffff', 4.5);
	const accentLight = ensureContrast(main, [LIGHT.bg, LIGHT.surface], '#000000', 4.5);
	return [
		`--pc-a-d:${accentDark}`,
		`--pc-a-ink-d:${inkOn(accentDark, DARK.bg, LIGHT.bg)}`,
		`--pc-t-d:${tint(main, DARK.surface, DARK.text, DARK.muted)}`,
		`--pc-a-l:${accentLight}`,
		`--pc-a-ink-l:${inkOn(accentLight, LIGHT.text, LIGHT.bg)}`,
		`--pc-t-l:${tint(main, LIGHT.surface, LIGHT.text, LIGHT.muted)}`
	].join(';');
}

/** Nomes das variáveis acima, para o script que leva a cor do card em foco para a página. */
export const PROJECT_COLOR_VARS = [
	'--pc-a-d',
	'--pc-a-ink-d',
	'--pc-t-d',
	'--pc-a-l',
	'--pc-a-ink-l',
	'--pc-t-l'
];
