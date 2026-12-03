# 03 — Stack técnica

O site Astro está no ar desde a 2.14; o HTML legado foi aposentado. Decisões A1–A5 estão em [`DECISOES.md`](../../DECISOES.md).

## Agora

| Decisão | Escolha | Por quê |
|---|---|---|
| Framework | **Astro 7 + ilhas React** (A1; `astro@7.4.12`, `@astrojs/react@6.0.6`, `@astrojs/mdx@^7.0.8`) | React já usado no Kinetic; islands sem SPA inteira; OG por rota |
| Saída | Estática (`output: 'static'` em `astro.config.mjs`) | A3; build em `dist/` |
| Conteúdo | **MDX + Content Collections** (A2): `src/content/projects/*.mdx`, schema Zod em `src/content.config.ts` | Cases longos; schema validado no build |
| Imagens | `astro:assets` (`getImage` em `src/lib/images.ts`): WebP em várias larguras, `srcset`, largura e altura | Imagens dos cases em `src/assets/img/` |
| Estilo | CSS do próprio site em `src/styles/`: `tokens.css` (único lugar com variáveis), `base.css`, `layout.css`, `components.css`, `case.css`, importados no `Layout.astro` | Sem framework de CSS |
| Tema | Escuro por padrão (A4); `body.theme-light` troca a paleta; persistência em `localStorage` (`theme`) | Script inline no `Layout.astro` reaplica o tema antes de pintar e depois de cada troca de página |
| Fonte | Inter variável por `@fontsource-variable/inter`, servida pelo próprio site; o arquivo latino é pré-carregado | Decisão B7: fica a Inter (ver `04`) |
| Transições | `<ClientRouter />` (`astro:transitions`); a capa do card passa para o case (`transition:name="capa-<slug>"`) | Scripts por página rodam por `onPage` (`src/lib/page.ts`), a cada `astro:page-load` |
| Ícones de tecnologia | `simple-icons` | |
| SEO | `src/site-config.ts` (URL, títulos "Página · Lucas Balduino", descrições), Open Graph por case, `/sitemap.xml` gerado, `public/robots.txt` | |
| Contato | mailto `lucasgbalduino@gmail.com` + LinkedIn e GitHub (sem formulário) | E2/E4; EmailJS fora |
| i18n | Só PT (`<html lang="pt-BR">`) | Fase 4 acrescenta EN |
| Deploy | **Vercel** (A3), push na `main` publica; preview por PR | Produção: `https://lucasbalduino.vercel.app` |
| Gerenciador de pacotes | **npm** (2.1) | Decisão do autor |
| Runtime | **Node ≥ 22.23.4** (`.nvmrc`, `engines`) | Mínimo exigido pelo Astro 7.4 |

## Quando (Fase 4 do ROADMAP)

| Decisão | Escolha | Por quê |
|---|---|---|
| i18n | **PT + EN** com o i18n nativo do Astro: PT padrão na raiz, EN em `/en/`, seletor manual no cabeçalho (A5) | `navigator.language` no máximo como apoio; ES não entra sem o autor |
| Cases em EN | Fallback PT com aviso até o autor traduzir (4.3) | Não inventar tradução |

Forks ainda abertos: listar no `06`, não escolher aqui. Não inventar versão de pacote.
