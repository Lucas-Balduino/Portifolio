# 01 — Arquitetura de informação

Duas camadas. **Agora** = o site Astro no ar (paridade fechada na 2.14, identidade na Fase 3). **Horizonte** = o que a Fase 4 (i18n) acrescenta.

## Agora

```
Portifolio/
├── src/
│   ├── pages/                  # Uma rota por arquivo (ver "Rotas")
│   ├── layouts/Layout.astro    # <head>, cabeçalho, rodapé, <ClientRouter />, tema
│   ├── components/             # Header, Footer, ProjectCard, ProjectRow, Gallery, CaseSummary…
│   ├── content/projects/*.mdx  # Fonte de verdade dos cases (schema em src/content.config.ts)
│   ├── assets/img/             # Imagens dos cases, otimizadas pelo astro:assets
│   ├── lib/                    # Projetos, imagens, cores (G1), foco, onPage
│   ├── styles/                 # CSS global (tokens.css, base, layout, components, case)
│   └── site-config.ts          # SITE_URL, títulos e descrições das páginas
├── public/                     # favicon.svg, robots.txt, Resume/CurriculoPT.pdf
├── img/                        # FotoMinha.jpg, og-image.png, favicon.svg
├── Resume/                     # CurriculoPT.pdf, CurriculoEN.pdf, rascunho .md
├── scripts/cv-pdf.mjs          # Gera o PDF do currículo a partir de /curriculo
├── docs/context/               # Spec (este conjunto)
├── ROADMAP.md / DECISOES.md / README.md / AGENTS.md
```

Restos do site antigo, fora do build do Astro: `main.js`, `js/`, `sitemap.xml` e `robots.txt` na raiz, `CRUD_GUIDE.md` (obsoleto).

### Rotas

| Rota | Arquivo | O que é |
|---|---|---|
| `/` | `src/pages/index.astro` | Home: hero, faixa de resumo, todos os projetos em linhas, contato |
| `/projetos` | `src/pages/projetos.astro` | Lista em cards (2 por linha) |
| `/projetos/[slug]` | `src/pages/projetos/[slug].astro` | Case; o fim leva ao próximo projeto |
| `/sobre` | `src/pages/sobre.astro` | Página de leitura com link para o currículo |
| `/contato` | `src/pages/contato.astro` | Email com copiar, LinkedIn e GitHub (sem formulário) |
| `/curriculo` | `src/pages/curriculo.astro` | Currículo em HTML, página própria (sem o Layout) |
| 404 | `src/pages/404.astro` | Página não encontrada, com o JetPack Guy jogável |
| `/sitemap.xml` | `src/pages/sitemap.xml.ts` | Gerado no build a partir das rotas e da collection |

### O que vai em cada lugar

- **Página de vitrine** — `src/pages/`. Texto de case não entra na página: ela lê a collection.
- **Case / projeto** — um arquivo em `src/content/projects/<slug>.mdx` + imagens em `src/assets/img/<Pasta>/` (no MDX o caminho é `img/...`). Um arquivo = um card + uma URL `/projetos/<slug>`.
- **Currículo** — `/curriculo` (HTML) e `public/Resume/CurriculoPT.pdf` (cópia de `Resume/`). `Resume/CurriculoEN.pdf` existe no repo, mas não está publicado.
- **Spec vs execução** — `docs/context/` descreve; `ROADMAP.md` executa. `DECISOES.md` é o registro do Checkpoint A, não a lista de tarefas.

### Relações

Uma fonte de verdade por tipo de link:

| Relação | Fonte | Não duplicar em |
|---|---|---|
| Lista e ordem dos projetos | campo `order` no frontmatter de cada MDX | HTML de cards (o sitemap lê a collection) |
| Cor de cada projeto (G1) | `design_system.colors` do MDX → `src/lib/project-colors.ts` | CSS fixo por projeto |
| Textos de UI (nav, hero, sobre) | as próprias páginas e componentes em `src/` | MDX dos projetos |
| URL canônica / OG / títulos | `src/site-config.ts` + `Layout.astro` | |
| Contato | mailto + links no `ContactCta` e no rodapé | |

Ordem atual dos projetos: Kinetic → Mapa Virtual do IdA → Descubra Cerrado → JetPack Guy (quatro; a Agência de Viagens foi retirada pelo autor).

### Sitemap público (agora)

`/` · `/projetos` · `/sobre` · `/contato` · `/curriculo` · `/projetos/{slug}` para os quatro slugs. A 404 não entra.

## Horizonte (Fase 4 do ROADMAP)

i18n nativo do Astro: PT na raiz (padrão, sem prefixo), EN em `/en/…` com as mesmas rotas (`/en/`, `/en/projetos`, `/en/projetos/[slug]`, `/en/sobre`, `/en/contato`). Seletor manual no cabeçalho. Sem ES. Cases em EN só quando o autor traduzir (4.3: fallback PT com aviso).
