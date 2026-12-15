import {
	siBlender,
	siCaddy,
	siCss,
	siDocker,
	siExpo,
	siExpress,
	siFigma,
	siFirebase,
	siGit,
	siGithub,
	siHtml5,
	siJavascript,
	siLeaflet,
	siMysql,
	siNodedotjs,
	siOpenjdk,
	siReact,
	siThreedotjs,
	siWebgl,
	type SimpleIcon
} from 'simple-icons';

/**
 * Affinity não está no Simple Icons: ícone traçado a partir do ícone do app enviado pelo autor,
 * no mesmo formato (path único em 24 × 24, uma cor): o quadrado arredondado com o "a" vazado.
 */
const AFFINITY_PATH = 'M5.48 23.979C4.051 23.844 2.761 23.241 1.76 22.24C0.748 21.228 0.152 19.943 0.02 18.49C-0.007 18.189 -0.007 5.811 0.02 5.51C0.152 4.057 0.748 2.772 1.76 1.76C2.772 0.748 4.057 0.152 5.51 0.02C5.811 -0.007 18.189 -0.007 18.49 0.02C19.943 0.152 21.228 0.748 22.24 1.76C23.252 2.772 23.848 4.057 23.98 5.51C24.007 5.811 24.007 18.189 23.98 18.49C23.848 19.943 23.252 21.228 22.24 22.24C21.232 23.248 19.937 23.85 18.5 23.979C18.224 24.004 5.743 24.003 5.48 23.979ZM9.52 19.778C9.971 19.735 10.565 19.584 11.01 19.399C13.123 18.52 15.018 16.351 16.81 12.76C16.928 12.523 17.026 12.328 17.028 12.326C17.033 12.32 17.404 12.457 17.415 12.468C17.429 12.482 17.13 13.133 16.909 13.57C16.62 14.141 16.305 14.705 15.615 15.887C14.721 17.419 14.384 18.043 14.124 18.65C14.013 18.911 13.84 19.411 13.84 19.473C13.84 19.496 14.193 19.5 16.07 19.5L18.3 19.5L18.3 14.92L18.3 10.34L17.785 10.341L17.27 10.341L16.957 10.976C16.247 12.414 15.535 13.543 14.728 14.51C14.448 14.846 13.891 15.403 13.61 15.627C12.989 16.125 12.382 16.433 11.79 16.552C11.657 16.579 11.523 16.588 11.28 16.587C10.991 16.586 10.925 16.579 10.75 16.533C10.64 16.505 10.465 16.438 10.36 16.386C10.202 16.307 10.14 16.261 9.989 16.111C9.706 15.828 9.594 15.557 9.594 15.16C9.594 14.117 10.376 13.263 12.24 12.27C12.657 12.048 13.048 11.858 14.09 11.37C14.937 10.974 15.86 10.51 16.24 10.291C17.625 9.491 18.326 8.765 18.546 7.9C18.582 7.757 18.589 7.674 18.589 7.38C18.589 7.068 18.583 7.007 18.535 6.818C18.375 6.178 17.989 5.662 17.36 5.246C16.687 4.801 15.693 4.484 14.49 4.331C13.527 4.208 12.039 4.208 10.875 4.33C9.505 4.475 8.121 4.749 6.81 5.136L6.41 5.254L6.405 7.425L6.4 9.597L6.719 9.374C7.394 8.902 8.114 8.476 8.92 8.073C9.516 7.775 9.709 7.687 10.31 7.446C12.582 6.531 14.98 6.17 16.399 6.529C16.896 6.654 17.232 6.865 17.38 7.143C17.495 7.358 17.487 7.656 17.36 7.907C17.084 8.452 16.302 8.91 14.75 9.433C14.292 9.587 13.915 9.705 12.52 10.13C10.533 10.736 9.517 11.112 8.47 11.63C7.538 12.091 6.926 12.504 6.363 13.05C5.598 13.792 5.169 14.627 5.059 15.588C5.032 15.826 5.033 16.357 5.061 16.61C5.274 18.515 6.66 19.716 8.75 19.807C8.935 19.815 9.26 19.803 9.52 19.778Z';
const siAffinity: SimpleIcon = {
	title: 'Affinity',
	slug: 'affinity',
	hex: 'A8F076',
	source: '',
	path: AFFINITY_PATH,
	svg: `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Affinity</title><path d="${AFFINITY_PATH}"/></svg>`
};

/**
 * Ferramentas (linguagens, frameworks, softwares) ganham ícone.
 * Tudo que não estiver aqui é tratado como competência e vira etiqueta de texto.
 * `null` = ferramenta sem logo disponível no Simple Icons.
 */
const TOOL_ICONS: Record<string, SimpleIcon | null> = {
	Figma: siFigma,
	Affinity: siAffinity,
	Firebase: siFirebase,
	Expo: siExpo,
	React: siReact,
	'React Native': siReact,
	JavaScript: siJavascript,
	HTML: siHtml5,
	CSS: siCss,
	MySQL: siMysql,
	WebGL: siWebgl,
	'three.js': siThreedotjs,
	Blender: siBlender,
	Java: siOpenjdk,
	Git: siGit,
	GitHub: siGithub,
	'Node.js': siNodedotjs,
	Express: siExpress,
	Docker: siDocker,
	Caddy: siCaddy,
	Leaflet: siLeaflet,
	'SQL Server': null,
	CapCut: null,
	JavaSwing: null
};

export interface Tool {
	label: string;
	icon: SimpleIcon | null;
}

export function splitTechnologies(technologies: string[]) {
	const tools: Tool[] = [];
	const skills: string[] = [];
	for (const label of technologies) {
		if (label in TOOL_ICONS) tools.push({ label, icon: TOOL_ICONS[label] });
		else skills.push(label);
	}
	return { tools, skills };
}
