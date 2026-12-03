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
		contentLang: undefined as string | undefined,
		/** 4.3 — rótulos da página do case (o texto do case vem do MDX). */
		caseStudy: {
			/** Aviso de case só em PT; vazio na versão PT. */
			fallbackNotice: undefined as string | undefined,
			crumbs: 'Caminho',
			viewPrototype: 'Ver protótipo',
			viewDemo: 'Ver demo',
			play: 'Jogar',
			game: 'jogo',
			summary: {
				label: 'Ficha do projeto',
				role: 'Meu papel',
				type: 'Tipo',
				period: 'Período',
				context: 'Contexto',
				advisor: 'Orientação',
				team: 'Equipe',
				deliverable: 'Entrega'
			},
			toc: { label: 'Seções do case', heading: 'Neste case' },
			gallery: {
				prev: 'Telas anteriores',
				next: 'Próximas telas',
				scroll: 'role para o lado para ver mais',
				enlarge: 'Ampliar',
				enlargeImage: 'Ampliar imagem',
				label: 'Galeria',
				close: 'Fechar galeria',
				prevImage: 'Imagem anterior',
				nextImage: 'Próxima imagem',
				screen: 'tela {n} de {total}'
			},
			design: { colors: 'Cores', typography: 'Tipografia', copy: 'Copiar', copied: 'Copiado!', copiedStatus: 'copiado' },
			code: { copy: 'Copiar', copied: 'Copiado', copyLabel: 'Copiar comandos', copiedLabel: 'Comandos copiados' },
			next: { label: 'Próximo projeto', cta: 'Ver case →' },
			contact: 'Sobre uma vaga, um projeto ou este case.'
		}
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
		contentLang: 'pt-BR' as string | undefined,
		caseStudy: {
			fallbackNotice: 'This case study is only available in Portuguese for now.' as string | undefined,
			crumbs: 'Breadcrumb',
			viewPrototype: 'View prototype',
			viewDemo: 'View demo',
			play: 'Play',
			game: 'game',
			summary: {
				label: 'Project summary',
				role: 'My role',
				type: 'Type',
				period: 'Period',
				context: 'Context',
				advisor: 'Advisor',
				team: 'Team',
				deliverable: 'Deliverable'
			},
			toc: { label: 'Case study sections', heading: 'In this case study' },
			gallery: {
				prev: 'Previous screens',
				next: 'Next screens',
				scroll: 'scroll sideways to see more',
				enlarge: 'Enlarge',
				enlargeImage: 'Enlarge image',
				label: 'Gallery',
				close: 'Close gallery',
				prevImage: 'Previous image',
				nextImage: 'Next image',
				screen: 'screen {n} of {total}'
			},
			design: { colors: 'Colors', typography: 'Typography', copy: 'Copy', copied: 'Copied!', copiedStatus: 'copied' },
			code: { copy: 'Copy', copied: 'Copied', copyLabel: 'Copy commands', copiedLabel: 'Commands copied' },
			next: { label: 'Next project', cta: 'View case →' },
			contact: 'About a job opening, a project or this case study.'
		}
	}
} satisfies Record<Locale, unknown>;

/** Textos do chrome na língua da página (`Astro.currentLocale`). */
export const useUi = (locale?: string) => ui[toLocale(locale)];
