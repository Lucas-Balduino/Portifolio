// Gera os PDFs do currículo (PT e EN) a partir de /curriculo e /en/curriculo, usando o Chrome ou o
// Edge instalado (headless, sem pacote extra). A Vercel não tem navegador no build: rode isto na sua
// máquina sempre que mudar o currículo ou o título/ordem/ficha (summary) de um case, e commite os PDFs
// e o carimbo. O `astro build` falha enquanto o PDF estiver desatualizado.
//
// Uso: npm run cv:pdf            (sobe um `astro dev` próprio na porta 4329 e desliga no fim)
//      npm run cv:pdf -- <url>   (usa um site que já está rodando, ex.: http://localhost:4321)
// Outro navegador: defina CHROME_PATH com o caminho do executável.
//
// Para cada idioma: confere se a folha cabe numa A4 (atributo data-cv-fit da página), imprime
// public/Resume/CurriculoXX.pdf, copia para Resume/ e, no fim, grava scripts/cv-pdf-stamp.json.

import { spawn } from 'node:child_process';
import { copyFileSync, existsSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { CV_PDFS, writeStamp } from './cv-pdf-stamp.mjs';

const root = resolve(import.meta.dirname, '..');
const OWN_PORT = 4329;

const browser = [
	process.env.CHROME_PATH,
	'C:/Program Files/Google/Chrome/Application/chrome.exe',
	'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
	'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
	'/usr/bin/google-chrome',
	'/usr/bin/chromium'
]
	.filter(Boolean)
	.find((path) => existsSync(path));

if (!browser) {
	console.error('Nenhum Chrome/Edge encontrado. Defina CHROME_PATH com o caminho do navegador.');
	process.exit(1);
}

function run(command, args) {
	return new Promise((done, fail) => {
		let stdout = '';
		const child = spawn(command, args, { stdio: ['ignore', 'pipe', 'ignore'] });
		child.stdout.on('data', (chunk) => (stdout += chunk));
		child.on('error', fail);
		child.on('exit', (code) => (code === 0 ? done(stdout) : fail(new Error(`${command} saiu com código ${code}`))));
	});
}

// Janela larga: abaixo de 820px a página troca para o layout de celular.
const chromeArgs = [
	'--headless=new',
	'--disable-gpu',
	'--window-size=1280,1800',
	// Dá tempo para a fonte Inter e a foto carregarem.
	'--virtual-time-budget=10000'
];

async function fits(url) {
	const dom = await run(browser, [...chromeArgs, '--dump-dom', url]);
	return {
		fit: dom.match(/data-cv-fit="(\w+)"/)?.[1],
		height: dom.match(/data-cv-height="([\d/]+)"/)?.[1]
	};
}

async function printPdf(url, output) {
	const startedAt = Date.now();
	await run(browser, [
		...chromeArgs,
		'--no-pdf-header-footer',
		'--run-all-compositor-stages-before-draw',
		`--print-to-pdf=${output}`,
		url
	]);
	if (!existsSync(output) || statSync(output).mtimeMs < startedAt) throw new Error(`o PDF ${output} não foi gravado`);
}

async function waitFor(url, timeoutMs) {
	const end = Date.now() + timeoutMs;
	while (Date.now() < end) {
		try {
			if ((await fetch(url)).ok) return;
		} catch {}
		await new Promise((r) => setTimeout(r, 500));
	}
	throw new Error(`${url} não respondeu em ${timeoutMs / 1000}s`);
}

let server;
let base = process.argv[2]?.replace(/\/$/, '');

try {
	if (!base) {
		base = `http://localhost:${OWN_PORT}`;
		server = spawn(
			process.execPath,
			[join(root, 'node_modules/astro/bin/astro.mjs'), 'dev', '--port', String(OWN_PORT)],
			// CV_PDF=1 desliga a barra de dev do Astro, para ela não sair no PDF.
			{ cwd: root, stdio: 'ignore', env: { ...process.env, CV_PDF: '1' } }
		);
		console.log(`Subindo astro dev em ${base}…`);
	}
	await waitFor(`${base}/curriculo`, 90_000).catch((error) => {
		if (!server) throw error;
		throw new Error(
			`${error.message}. Há outro \`astro dev\` deste projeto aberto? Feche-o ou passe a URL dele: ` +
				'npm run cv:pdf -- http://localhost:4321'
		);
	});

	for (const { page, file } of CV_PDFS) {
		const url = `${base}${page}`;
		const { fit, height } = await fits(url);
		if (fit !== 'ok') {
			throw new Error(
				`${page}: a folha passou da A4 (data-cv-fit=${fit ?? 'ausente'}, altura/A4 em px: ${height ?? '?'}). ` +
					'Diminua CV_PROJECTS ou o texto em src/pages/curriculo.astro.'
			);
		}
		const output = join(root, 'public/Resume', file);
		await printPdf(url, output);
		copyFileSync(output, join(root, 'Resume', file));
		console.log(`PDF gerado: public/Resume/${file} (cópia em Resume/${file})`);
	}

	writeStamp(root);
	console.log('Carimbo atualizado: scripts/cv-pdf-stamp.json. Commite os PDFs e o carimbo.');
} catch (error) {
	console.error(`Falha ao gerar o PDF: ${error.message}`);
	process.exitCode = 1;
} finally {
	server?.kill();
}
