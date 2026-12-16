# 02 — Modelo de conteúdo

Fonte de verdade dos campos de **projeto**. Não inventar campo no JSON/MDX sem atualizar este arquivo. Valores não confirmados: `pendente`.

## Rascunho vs. revisado

Não há flag `revisado_por_curador`. Publicação = o autor commita `data/projects.json` (hoje) ou o `.mdx` (horizonte). O agente **não** marca case como “pronto para vaga” nem inventa atuação individual (`[CONFIRMAR]` e equivalentes).

## Tipos

### Projeto (único tipo de conteúdo de vitrine)

Um registro por case. Campos **agora** em `data/projects.json`:

```text
id: number
title: string
slug: string                    # único; usado na query ?slug=
short_desc: string              # card
image_url: string               # capa; path com / nunca \
repo_url: string                # "" se não houver
live_url: string                # "" se não houver (demo Figma ou site)
technologies: string            # lista separada por vírgula
description: string             # fallback se seções ricas vazias; hoje em geral ""
introduction: string            # HTML rico ou vazio (seção some)
main_idea: string
images_section: string          # paths separados por vírgula
technical_details: string
presentation: string
how_to_run: string              # pode incluir <iframe> de embed Figma
section_titles: object|ausente  # chaves opcionais: introduction, main_idea, images,
                                # technical_details, presentation, how_to_run
```

`section_titles` ausente = rótulos padrão de código (“Detalhes Técnicos”, “Como Executar”). Cases de design (IdA, Cerrado) **já usam** o objeto.

Campos simples (`title`, `short_desc`, `technologies`, URLs, `alt`) são escapados na renderização. Campos ricos passam por `formatRichText()` — conteúdo confiável, só o autor edita.

### Mapeamento horizonte (MDX, não criar arquivos agora)

Quando A2 valer: um arquivo `src/content/projects/<slug>.mdx`. Frontmatter = metadados; corpo = seções em Markdown/MDX no lugar das strings HTML.

```text
title, slug, short_desc, image, repo_url, live_url, technologies[]
                                # technologies: nomes listados em src/lib/technologies.ts
                                # viram "Ferramentas" com ícone (simple-icons); o resto
                                # vira "Competências" em texto. Ferramenta nova = mapear lá.
                                # image: capa de marca (cor principal do projeto com o
                                # nome na identidade dele), 1600×1000, feita no Figma.
hover_image: string opcional    # F3: capa com as telas do projeto (mesmo molde), no
                                # hover dos cards. Sem ela, o hover mostra a tela abaixo.
order: number                   # substitui a ordem do array JSON; preservar a ordem atual
playable: boolean (padrão false)
                                # D8: true = o projeto (live_url) roda no lugar da capa,
                                # num iframe que só carrega no botão "Jogar" e recebe o
                                # foco. Hoje só o JetPack Guy.
section_titles: record opcional
gallery: (string | {src, caption})[]
                                # substitui images_section CSV. Faixa de telas no
                                # case; `caption` aparece sob a tela e vira o alt.
                                # Uma legenda curta por tela, descrevendo o que ela mostra.
                                # Sem hover_image, a primeira tela diferente da capa
                                # aparece inteira no hover dos cards (F3).
outcome: string opcional        # D2: uma frase "problema → o que fiz → o que saiu",
                                # abaixo do título do case e no lugar da descrição no
                                # card. Só o autor escreve; "pendente" não aparece.
                                # Sem métrica inventada.
design_system: objeto opcional  # painel visual após a ideia principal:
                                # title?, colors[{name, hex, main?}] (com botão de
                                # copiar; `main: true` em uma cor = cor do projeto
                                # no site, conceito G1: card em foco e acento do
                                # case. Sem `main`, o projeto fica neutro), fonts[{role, family, weights?, webfont}],
                                # link?{href, label}. Padrão único para todos os
                                # cases: sem escalas de tom nem prints de
                                # componentes. `webfont: true` só se a família
                                # existir no Google Fonts.
summary: objeto opcional        # ficha no topo do case: type, context, period,
                                # advisor, role, team, deliverable (todos string).
                                # "pendente" ou ausente = não aparece. Só o autor
                                # confirma role/team/period — agente não inventa.
                                # `period` = só o semestre de desenvolvimento, entre
                                # aspas: "2026.2" (vários: "2025.2 – 2026.1"). Sem
                                # datas nem meses. Em andamento: "<início> – atual"
                                # (CAL: "2025 – atual"); o currículo EN traduz
                                # "atual" para "present".
draft: não usar                 # publicação = arquivo no repo
```

Corpo: headings alinhados às chaves `introduction` / `main_idea` / `technical_details` / `presentation` / `how_to_run` (ou aos títulos custom). Embed Figma continua iframe no MDX, com os parâmetros já estabilizados (`scaling=scale-down-width`, `content-scaling=fixed`, `hide-ui=1`, sem `show-proto-sidebar`), seguido do botão `.figma-open` "Abrir em tela cheia no Figma".

Menos texto corrido no corpo:

- Seção `##` com dois ou mais `###` vira **grade de cards**, um por subtítulo (2 ou 4 cards = duas colunas). Texto antes do primeiro `###` vira introdução da seção.
- Uma linha `![alt](/img/...)` (com `/` no início, senão o MDX tenta importar o arquivo) dentro do `###` vira a **imagem do card**. Se a imagem estiver na `gallery`, clicar nela abre a galeria ampliada.
- A pergunta que orientou o projeto fica no texto, em itálico. O autor não quer citação em destaque (`>`).
- Escrever para cards: 1 a 3 frases ou até 4 tópicos curtos por subtítulo.

### Dois moldes de case (D10)

A ordem das seções `##` segue um de dois moldes. A barra de seções do case lista os `##`, o painel de design system e as telas, nessa ordem.

| Molde | Ordem | Cases |
|---|---|---|
| **Design** | Contexto (e Problema) → Decisões de Design → Identidade/Design System e Telas → Processo e Pesquisa → Resultado e Aprendizados → Protótipo Interativo | Mapa Virtual do IdA, Descubra Cerrado |
| **Design + bloco técnico** | Molde Design, com **Como Funciona** (stack, arquitetura) depois das telas e **Como Executar** no fim | Kinetic (sem Processo nem Resultado: `pendente`, só o autor escreve) |
| **Código** | Visão Geral (+ demo) → Decisões Técnicas → Design System e Telas → Como Funciona → Como Executar | JetPack Guy |

Não usar os títulos genéricos "Introdução", "Ideia Principal" nem "Imagens". `section_titles.main_idea` diz depois de qual seção entram o design system e as telas; `section_titles.images` dá o título das telas (padrão: "Telas").

### Idioma dos cases (4.3 e Fase 6)

O MDX em português (`src/content/projects/<slug>.mdx`) é a fonte do case. A versão em inglês é opcional por case (decisão do autor em 16/12/2026: todos podem ganhar EN, os principais primeiro).

**Case sem versão EN (fallback da 4.3, continua valendo).** Em `/en/projetos/<slug>` o case aparece em português, sem tradução inventada:

- Antes do título, um aviso em inglês: "This case study is only available in Portuguese for now."
- O texto que vem do MDX (título, `outcome`, `short_desc`, valores da ficha, seções, legendas das telas, nomes do design system, próximo projeto) leva `lang="pt-BR"`, para leitor de tela e buscadores.
- Os rótulos da página (ficha, barra de seções, galeria, botões, próximo projeto) ficam em inglês, em `src/i18n/ui.ts` (`caseStudy`).

**Case com versão EN (Fase 6; a estrutura entra na tarefa 6.1).** Collection de tradução `projectsEn`, um arquivo por case traduzido em `src/content/projects/en/<slug>.mdx`, com o mesmo nome de arquivo e o mesmo `slug` do PT. O loader do `projects` passa a ler só a pasta raiz (`*.mdx`), para o EN não virar case duplicado. O arquivo EN guarda **só texto**:

```text
slug: string                    # igual ao do PT; o build falha se não existir case PT
title: string                   # nome próprio fica igual ao PT (Contraverso, Kinetic,
                                # JetPack Guy, EcoTrack Wert); título descritivo é
                                # traduzido (ex.: Livro Adriana Varejão, Mapa Virtual
                                # do IdA). O EN de cada título: o agente propõe, o
                                # autor aprova na revisão. O slug e a URL não mudam.
short_desc: string
outcome: string opcional        # mesma regra do PT: só o que o autor aprovou
section_titles: objeto opcional # mesmas chaves do PT
summary: objeto opcional        # mesmas chaves do PT; nomes de pessoas, disciplinas
                                # com nome próprio e instituições não se traduzem
gallery: [{src, caption}]       # mesmos `src` do PT, um por imagem; a legenda EN
                                # também vira o alt. O build falha se faltar ou
                                # sobrar `src`
design_system: objeto opcional  # title?, colors[{hex, name}], fonts[{family, role}],
                                # link?{label}: ligados ao PT pelo hex e pela família;
                                # hex, família, pesos e href não são repetidos
corpo                           # as mesmas seções `##`/`###`, na mesma ordem do PT
```

Tudo o que não é texto (imagens, `image`, `hover_image`, `order`, `technologies`, `repo_url`, `live_url`, `playable`, hex, fontes, cor `main`) fica só no MDX PT, e o EN herda. Mudou a ordem, uma imagem ou uma cor no PT: o EN não precisa mudar. Mudou o texto do PT: o EN do mesmo case precisa acompanhar (o agente avisa no PR).

Na página EN de um case traduzido: sem aviso, sem `lang="pt-BR"` nos trechos (a página inteira fica `lang="en"`), e o texto EN também no card da home e de `/en/projetos`, no `<title>`, na descrição/Open Graph e no “próximo projeto”. `hreflang` e sitemap já listam as duas línguas de todos os cases e não mudam.

**Regras de tradução:**

- Só traduzir o que está no PT. Sem frase, número ou reflexão nova; sem “melhorar” o case no inglês.
- Créditos de obras: título da obra no original, em itálico (*Celacanto provoca maremoto*); ano e “© Adriana Varejão” iguais; “autoria não identificada” vira “photographer unknown”.
- Nomes do design system: nome da cor e papel da fonte em inglês; hex e família iguais.
- HTML dentro do corpo: `title` de iframe do Figma e texto de botão em inglês. Arquivo que só existe em PT (ex.: manual do Contraverso) continua o mesmo, com “(in Portuguese)” no botão.
- Currículo EN: lê o título EN quando existe. O `summaryEn` de `src/pages/curriculo.astro` continua como resumo próprio do currículo, e o case EN não pode contradizê-lo. O carimbo do PDF (`scripts/cv-pdf-stamp.mjs`) passa a incluir `src/content/projects/en/`: título EN novo em case do currículo pede `npm run cv:pdf`.

**Revisão:** o agente traduz e o autor revisa o inglês antes do merge, como na 4.2. O agente não marca a tradução como revisada nem aprovada.

**Case novo (depois da Fase 5):** a versão EN é a última etapa da tarefa do case. Depois que o autor aprovar o texto PT, o agente cria o arquivo EN no mesmo PR, e o autor revisa o inglês antes do merge.

### Página estática (não é collection)

Sobre, contato, hero: copy no layout/página, não no modelo de projeto. i18n hoje = `main.js`; horizonte = strings por locale do Astro, cases traduzidos **gradualmente** (A5).

## Regras

- Não criar tipo “artigo”, “playground” ou “zine” até existir um arquivo real que não caiba em Projeto.
- Agência de Viagens **retirada do site pelo autor** (por enquanto). O MDX e a imagem estão no histórico do git; voltar só se o autor pedir.
- Não inventar URL, hex, data de formatura diferente da que já está em `sobre.html`, nem atuação de grupo não confirmada.
- Path de imagem: sempre `/` (Windows Explorer gera `\` — rejeitar).
- Onde ficam as imagens: `src/assets/img/`. No MDX (`image`, `gallery`, imagem do card) o caminho é relativo a `src/assets/`: `img/Kinetic/Kinetic.png`. O build gera WebP em vários tamanhos com largura e altura; caminho que não existe quebra o build com a mensagem do arquivo.
- Protótipo do Figma: `<div class="figma-embed figma-embed--mobile|desktop"><iframe src="https://embed.figma.com/..." loading="lazy" title="..." allowfullscreen></iframe></div>`. O protótipo aparece direto na página (decisão do autor: sem botão para carregar); `loading="lazy"` faz ele carregar quando o visitante chega perto.
