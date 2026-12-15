## Portfólio — Lucas Balduino

Site em Astro (`astro@7.4.12` + `@astrojs/react@6.0.6`, npm). Produção: [https://lucasbalduino.vercel.app](https://lucasbalduino.vercel.app).

Cases em `src/content/projects/*.mdx`. Requer **Node ≥ 22.23.4** (`.nvmrc`).

### Desenvolvimento

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # saída em dist/
npm run preview  # conferir o build
npm run cv:pdf   # gera os PDFs do currículo (PT e EN); sobe um dev próprio na porta 4329
```

O currículo é a página `src/pages/curriculo.astro` (A4; `/en/curriculo` em inglês). Os projetos vêm do `summary` dos cases, na ordem do site, até o que cabe numa folha (`CV_PROJECTS`).

**O PDF não se atualiza sozinho.** `public/Resume/CurriculoPT.pdf` e `CurriculoEN.pdf` são estáticos (cópias em `Resume/`) e a Vercel não tem navegador para gerá-los. Sempre que mudar o currículo ou o título, a ordem ou o `summary` de um case, rode `npm run cv:pdf` (Chrome ou Edge instalado) e commite os PDFs e `scripts/cv-pdf-stamp.json`. O `npm run build`, local e na Vercel, falha enquanto o carimbo não bater (escape consciente: `CV_PDF_STALE_OK=1`). O script também falha se a folha passar da A4.

### Estrutura

```
Portifolio/
├── src/pages/              # Home, projetos, detalhe, sobre, contato
├── src/content/projects/   # Cases em MDX
├── src/layouts/            # Layout, header, footer
├── src/assets/img/         # Imagens dos cases (o build gera WebP em vários tamanhos)
├── public/Resume/          # CurriculoPT.pdf e CurriculoEN.pdf (gerados por npm run cv:pdf)
├── src/styles/             # CSS global: tokens, base, layout, componentes, case (importados pelo Layout)
└── astro.config.mjs
```

### Publicação

Vercel (output estático `dist/`). `SITE_URL` em `src/site-config.ts`.

### Documentação

- [`AGENTS.md`](AGENTS.md) — regras para agentes; aponta a spec
- [`docs/context/`](docs/context/00-project-brief.md) — spec do projeto (`00`–`04`, `06`)
- [`ROADMAP.md`](ROADMAP.md) — execução SDD (uma tarefa, um commit)
- [`DECISOES.md`](DECISOES.md) — Checkpoint A (Astro, MDX, Vercel, dark-first, PT+EN)
- [`CRUD_GUIDE.md`](CRUD_GUIDE.md) — obsoleto (admin JSON aposentado)
