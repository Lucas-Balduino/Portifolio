/**
 * 4.2 — textos do "chrome" do site (cabeçalho, rodapé, contato, cards), em PT e EN.
 * O texto de cada página (home, sobre, projetos, contato) fica na própria página.
 * O EN parte do dicionário antigo do `main.js` (nav, "View projects", "Get in touch").
 */
import { toLocale, type Locale } from '../lib/i18n';

export const ui = {
	pt: {
		skipLink: 'Pular para o conteúdo',
		nav: {
			label: 'Principal',
			home: 'Início',
			projects: 'Projetos',
			about: 'Sobre mim',
			contact: 'Contato'
		},
		theme: { label: 'Tema escuro', title: 'Alternar tema claro/escuro' },
		menu: { open: 'Abrir menu', close: 'Fechar menu' },
		footer: { social: 'Redes sociais' },
		contact: {
			heading: 'Vamos conversar?',
			pageHeading: 'Contato',
			text: 'Sobre uma vaga, um projeto ou algum dos cases acima.',
			cta: 'Entrar em contato',
			copy: 'Copiar',
			copyLabel: 'Copiar email',
			copied: 'Copiado',
			copiedLabel: 'Email copiado'
		},
		card: {
			cta: 'Ver case →',
			tools: 'Ferramentas',
			technologies: 'Tecnologias',
			skills: 'Competências'
		},
		cv: { page: '/curriculo', pdf: '/Resume/CurriculoPT.pdf' },
		/** Língua do conteúdo dos cases (MDX), que ainda é só PT: marca o trecho quando a página é EN. */
		contentLang: undefined as string | undefined
	},
	en: {
		skipLink: 'Skip to content',
		nav: {
			label: 'Main',
			home: 'Home',
			projects: 'Projects',
			about: 'About',
			contact: 'Contact'
		},
		theme: { label: 'Dark theme', title: 'Toggle light/dark theme' },
		menu: { open: 'Open menu', close: 'Close menu' },
		footer: { social: 'Social links' },
		contact: {
			heading: "Let's talk",
			pageHeading: 'Contact',
			text: 'About a job opening, a project or one of the case studies above.',
			cta: 'Get in touch',
			copy: 'Copy',
			copyLabel: 'Copy email',
			copied: 'Copied',
			copiedLabel: 'Email copied'
		},
		card: {
			cta: 'View case →',
			tools: 'Tools',
			technologies: 'Technologies',
			skills: 'Skills'
		},
		cv: { page: '/en/curriculo', pdf: '/Resume/CurriculoEN.pdf' },
		contentLang: 'pt-BR' as string | undefined
	}
} satisfies Record<Locale, unknown>;

/** Textos do chrome na língua da página (`Astro.currentLocale`). */
export const useUi = (locale?: string) => ui[toLocale(locale)];
