# AGENTS.md

Contexto operacional para qualquer agente trabalhando **neste** repositório. Leia este arquivo inteiro antes de alteração estrutural.

## O que é este projeto

Portfólio pessoal publicado de Lucas Balduino (Astro na Vercel; HTML legado aposentado na 2.14). Visão completa: `docs/context/00-project-brief.md` — leia-o. Não resuma o brief aqui.

## Spec vs execução

A spec está em `docs/context/`. A lista de execução está em `ROADMAP.md`.

Se o autor pediu para avançar o projeto, implementar uma fase, ou “continuar o roadmap”:

- **Com** `ROADMAP.md`: não invente um plano. Siga o **Prompt mestre — agente** no topo. Uma tarefa.
- **Sem** `ROADMAP.md`: não invente um plano. A spec está em `docs/context/` (o `06` é o briefing). Gerar a lista é trabalho do `roadmap-sdd`.

Checkpoint A (stack, CMS, host, visual, idioma): `DECISOES.md`. Não contradizer A1–A5.

## Documentos de contexto (só os que existem)

- `docs/context/00-project-brief.md` — o que o repo é, para quem, dentro/fora, horizonte
- `docs/context/01-information-architecture.md` — páginas e pastas agora vs sitemap Astro
- `docs/context/02-content-model.md` — campos de projeto (JSON hoje, MDX depois)
- `docs/context/03-tech-stack.md` — stack agora vs migração
- `docs/context/04-design-system.md` — tokens atuais; acento/display pendentes
- `docs/context/06-roadmap-briefing.md` — restrições se for **alterar** o ROADMAP

Não há `05-editorial-guidelines.md`: este repo não é caderno de notas.

`ROADMAP.md` — SDD: prompts mestre, progresso, tarefas, aceite, commit.

`CRUD_GUIDE.md` — obsoleto (admin JSON aposentado na 2.14). `README.md` — `astro dev` / `astro build`.

## Onde está o conteúdo / o código

- Código e páginas: `src/`, `astro.config.mjs`, `package.json`; CSS global em `src/styles/` (tokens só em `tokens.css`)
- Cases: `src/content/projects/*.mdx` + imagens em `src/assets/img/` (o Astro gera WebP; no MDX o caminho é `img/...`). `img/` na raiz só tem foto, og-image e favicon
- CV: página `src/pages/curriculo.astro` → `public/Resume/CurriculoPT.pdf` e `CurriculoEN.pdf` (cópias em `Resume/`). O PDF é estático: mudou o currículo ou o título/ordem/`summary` de um case, rode `npm run cv:pdf` e commite os PDFs e `scripts/cv-pdf-stamp.json` — senão o build falha
- Spec: `docs/context/`
- Não misturar copy de case na spec nem copiar o AgentHub para este repo

## Regras que um agente não deve quebrar

- Não tratar horizonte (playground, PWA, GSAP, dark-first, `/en/`) como a próxima tarefa se o ROADMAP ainda está na paridade Astro.
- Não inventar dado não confirmado (usar `pendente`).
- Não marcar revisão humana / “case pronto” como verdadeira.
- Não scaffoldar Astro a menos que a **tarefa escolhida** do ROADMAP seja essa.
- Não escolher sozinho fork importante (pacotes, hex, fonte, URL Vercel).
- Não commitar `js/config.js` nem segredos.
- Paths de imagem com `/`. Não `git add -A`, não amend, não `--no-verify`, não force push.
- Uma tarefa por conversa; Windows: `git commit -m "type(id): descrição"`.

## Comandos esperados

Astro (`astro@7.4.12`, `@astrojs/react@6.0.6`, `@astrojs/mdx@^7.0.8`, npm). Node **≥22.23.4** (exigido pelo Astro 7.4; local: 22.23.5). Produção: `https://lucasbalduino.vercel.app`.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # saída em dist/
npm run preview
npm run cv:pdf   # PDFs do currículo (PT e EN); precisa de Chrome/Edge, não roda na Vercel
```
