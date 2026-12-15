// Carimbo do PDF do currículo: um hash de tudo o que aparece no PDF (a página, a foto, a lista de
// ferramentas e o título/ordem/ficha de cada case) e dos próprios PDFs. `npm run cv:pdf` grava o
// carimbo; o `astro build` (integração em astro.config.mjs) recalcula e falha se não bater, porque
// o PDF é estático e só muda quando alguém o gera de novo.

import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export const STAMP_FILE = 'scripts/cv-pdf-stamp.json';

/** PDFs publicados e a cópia de cada um em Resume/. */
export const CV_PDFS = [
	{ page: '/curriculo', file: 'CurriculoPT.pdf' },
	{ page: '/en/curriculo', file: 'CurriculoEN.pdf' }
];

const TEXT_INPUTS = [
	'src/pages/curriculo.astro',
	'src/pages/en/curriculo.astro',
	'src/components/TechList.astro',
	'src/lib/technologies.ts',
	'src/lib/projects.ts'
];
const BINARY_INPUTS = ['img/FotoMinha.jpg'];
const PROJECTS_DIR = 'src/content/projects';

// CRLF no Windows, LF na Vercel: o hash não pode depender disso.
const readText = (root, path) => readFileSync(join(root, path), 'utf8').replace(/\r\n/g, '\n');

/** Do frontmatter do case, só o que o currículo usa: title, slug, order e o bloco summary. */
function cvFieldsOf(mdx) {
	const front = mdx.split('\n---')[0];
	const kept = [];
	let inSummary = false;
	for (const line of front.split('\n')) {
		if (/^\S/.test(line)) inSummary = line.startsWith('summary:');
		if (inSummary || /^(title|slug|order):/.test(line)) kept.push(line);
	}
	return kept.join('\n');
}

export function cvInputsHash(root) {
	const hash = createHash('sha256');
	for (const path of TEXT_INPUTS) hash.update(`${path}\n${readText(root, path)}\n`);
	for (const path of BINARY_INPUTS) hash.update(path).update(readFileSync(join(root, path)));
	const cases = readdirSync(join(root, PROJECTS_DIR))
		.filter((name) => name.endsWith('.mdx'))
		.sort();
	for (const name of cases) hash.update(`${name}\n${cvFieldsOf(readText(root, `${PROJECTS_DIR}/${name}`))}\n`);
	return hash.digest('hex');
}

const fileHash = (path) => createHash('sha256').update(readFileSync(path)).digest('hex');

export function writeStamp(root) {
	const pdfs = Object.fromEntries(
		CV_PDFS.map(({ file }) => [file, fileHash(join(root, 'public/Resume', file))])
	);
	const stamp = { inputs: cvInputsHash(root), pdfs };
	writeFileSync(join(root, STAMP_FILE), `${JSON.stringify(stamp, null, '\t')}\n`);
}

/** Lista o que está errado; vazia = os PDFs batem com a página e os cases. */
export function checkStamp(root) {
	const stampPath = join(root, STAMP_FILE);
	if (!existsSync(stampPath)) return [`falta ${STAMP_FILE}`];
	const stamp = JSON.parse(readFileSync(stampPath, 'utf8'));
	const problems = [];
	if (stamp.inputs !== cvInputsHash(root)) {
		problems.push('o currículo ou os cases (título, ordem ou summary) mudaram depois da última geração do PDF');
	}
	for (const { file } of CV_PDFS) {
		const published = join(root, 'public/Resume', file);
		const copy = join(root, 'Resume', file);
		if (!existsSync(published)) {
			problems.push(`falta public/Resume/${file}`);
			continue;
		}
		const hash = fileHash(published);
		if (hash !== stamp.pdfs?.[file]) problems.push(`public/Resume/${file} não é o PDF gerado por npm run cv:pdf`);
		if (!existsSync(copy) || fileHash(copy) !== hash) problems.push(`Resume/${file} difere de public/Resume/${file}`);
	}
	return problems;
}
