/** URL canônica de produção (tarefa 2.12). */
export const SITE_URL = 'https://lucasbalduino.vercel.app';
export const SITE_NAME = 'Lucas Balduino';

/** G4 — título da aba: "Página · Lucas Balduino" (o ponto médio não briga com o travessão do Kinetic). */
export const pageTitle = (page: string) => `${page} · ${SITE_NAME}`;

export const META = {
	home: {
		title: `${SITE_NAME} · Portfólio`,
		description:
			'Portfólio de Lucas Balduino — designer e desenvolvedor UX/UI em formação. Projetos de interface, front-end e case studies.'
	},
	projects: {
		title: pageTitle('Projetos'),
		description:
			'Cases de design e projetos de código de Lucas Balduino: UX/UI, protótipos no Figma e front-end.'
	},
	project: {
		title: pageTitle('Projeto'),
		description: 'Case study de projeto — detalhes técnicos, stack e links.'
	},
	about: {
		title: pageTitle('Sobre mim'),
		description:
			'Lucas Gonçalves Balduino estuda Design na UnB e Ciência da Computação no UniCEUB. Como trabalha e o que procura: estágio em UX/UI e front-end.'
	},
	contact: {
		title: pageTitle('Contato'),
		description:
			'Fale com Lucas Balduino sobre estágio em UX/UI e front-end ou projetos freelance: email, LinkedIn e GitHub.'
	},
	notFound: {
		title: pageTitle('Página não encontrada'),
		description: 'O endereço pode ter mudado ou não existir mais.'
	}
} as const;

/** 4.2 — os mesmos títulos e descrições em inglês, para as páginas em /en/. */
export const META_EN = {
	home: {
		title: `${SITE_NAME} · Portfolio`,
		description:
			'Portfolio of Lucas Balduino — UX/UI designer and developer in training. Interface projects, front-end and case studies.'
	},
	projects: {
		title: pageTitle('Projects'),
		description:
			'Design case studies and code projects by Lucas Balduino: UX/UI, Figma prototypes and front-end.'
	},
	project: {
		title: pageTitle('Project'),
		description: 'Project case study — technical details, stack and links.'
	},
	about: {
		title: pageTitle('About me'),
		description:
			'Lucas Gonçalves Balduino studies Design at UnB and Computer Science at UniCEUB. How he works and what he is looking for: an internship in UX/UI and front-end.'
	},
	contact: {
		title: pageTitle('Contact'),
		description:
			'Talk to Lucas Balduino about an internship in UX/UI and front-end or freelance projects: email, LinkedIn and GitHub.'
	},
	notFound: META.notFound
} as const;

/** Títulos e descrições na língua da página (`Astro.currentLocale`). */
export const metaFor = (locale?: string) => (locale === 'en' ? META_EN : META);

export function canonicalUrl(pathname: string): string {
	const trimmed = pathname.replace(/\/+$/, '');
	if (trimmed === '' || trimmed === '/') return `${SITE_URL}/`;
	const path = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
	return `${SITE_URL}${path}`;
}

export function absoluteUrl(pathOrUrl: string): string {
	if (/^https?:\/\//.test(pathOrUrl)) return pathOrUrl;
	const path = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
	return `${SITE_URL}${path}`;
}
