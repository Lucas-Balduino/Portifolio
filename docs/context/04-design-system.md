# 04 — Sistema visual

Direção **do site**. Não aplicar tokens novos nesta conversa da spec. Hex novo só com o autor nesta tabela.

## Intenção (quando houver UI)

**Agora:** vitrine clara, light-first, acento quase preto, Inter, cards com tags separadas das ações (E4). Serve para ler cases e baixar CV.

**Horizonte (A4):** dark-first premium — dark como padrão, tipografia display grande, gradientes sutis; light vira alternativa. Não é “tema genérico de SaaS”: é o mesmo portfólio, mais próximo de produto de design do que de template de desenvolvedor.

## Paleta

### Agora (código em `src/styles/tokens.css`)

| Token | Hex / valor | Uso |
|---|---|---|
| `--bg` | `#0b0b0d` escuro (padrão) / `#ffffff` claro | Fundo |
| `--surface` | `#0f1113` / `#f7f7f8` | Cards, blocos, item ativo do menu |
| `--text` | `#f5f5f6` / `#0b0b0b` | Texto |
| `--muted` | `#9a9aa2` / `#5d5d66` | Descrições (contraste ≥ 4.5:1 nos dois temas) |
| `--accent` | `#f5f5f6` / `#111111` | Títulos, links, botão primário |
| `--line` | `--text` a 10% | Linhas finas de separação e bordas de capa |
| Raios | `8px` / `6px` (sem token) | Cards, blocos, foto em 8px; botões e chips em 6px; pílulas e círculos ficam como estão |

### Horizonte (A4)

| Token | Hex / família | Uso |
|---|---|---|
| Acento | `#F5F5F6` | CTA, links, foco. Monocromático (3.1): contraste com os prints coloridos dos cases. Não é Kinetic `#005CEE` nem Cursor `#F54E00`. |
| Display | **Inter** (decidido no B7) | Títulos grandes (hero / títulos de página) via `--font-display`. Sem fonte display própria: o autor testou e recusou Syne, Archivo largo, Host Grotesk, Geist, Mona Sans, Fraunces e Space Grotesk, e também Inter maior em peso 600. |
| Fundo dark | `(pendente)` até a 3.2 | Escuro é o padrão desde a 3.2; o claro é `body.theme-light` (`src/styles/tokens.css`) |

Não copiar a paleta por modalidade do Kinetic para o site inteiro.

### Conceito G1 — "o site é neutro; a cor vem dos projetos" (etapa 8, escolhido pelo autor)

O site continua preto, branco e cinza. A única cor que aparece é a do projeto: a cor marcada com `main: true` em `design_system.colors` do MDX (`src/lib/project-colors.ts`). Nenhum hex novo: as variantes saem dessa cor misturada com branco (tema escuro) ou preto (tema claro) até passar AA.

| Variável | Uso |
|---|---|
| `--pc-a` | Acento: ≥ 4,5:1 com `--bg` e `--surface` do tema ativo (`--pc-a-d` / `--pc-a-l`) |
| `--pc-a-ink` | Texto sobre o acento (seleção, botão do case), ≥ 4,5:1 |
| `--pc-t` | Fundo tingido do card de `/projetos` em foco; o cinza `--muted` continua ≥ 4,5:1 |

| Projeto | Cor principal | Acento escuro / claro |
|---|---|---|
| Gêmeos Digitais CAL | Terracota do museu `#A9452C` | `#b86652` / `#a9452c` |
| Kinetic | Primary `#005CEE` | `#2e79f1` / `#005cee` |
| Mapa Virtual do IdA | Amarelo institucional `#FFEB6A` | `#ffeb6a` / `#7a7133` |
| Descubra Cerrado | Verde cerrado `#006633` | `#3d8b64` / `#006633` |
| JetPack Guy | Superfície `#183251` | `#708093` / `#183251` |

Onde a cor aparece:
- **Home e `/projetos`:** o projeto em foco (mouse, teclado ou, sem eles, o card mais perto do meio da janela) ganha sublinhado de 2px no "Ver case →" e, em `/projetos`, fundo tingido. A cor dele também vai para a seleção de texto, o sublinhado dos links e o ponto do "lucas.". Sem projeto em foco (topo da home), tudo fica neutro. A capa fica com a borda neutra (sem anel colorido, nem no hover) e a capa com as telas ocupa a caixa inteira, sem margem colorida (decisão do autor).
- **Página do case:** herda a cor como acento: caminho (nome do case), botão principal ("Ver demo"/"Ver protótipo"/"Jogar"), índice (traço atual e linha de progresso), seleção, sublinhados e ponto do "lucas.". A capa do case fica com a borda neutra. O "Próximo projeto" usa a cor do projeto seguinte no hover.
- **Fica neutro:** fundo (liso), títulos, texto, botões secundários, foco do teclado e o sublinhado do email no fechamento (branco/preto, decisão do autor).
- Projeto sem `main: true` fica neutro. Transições de cor (300ms) somem com `prefers-reduced-motion`.

Fundo liso (`--bg`), sem brilho radial. Contorno de foco e barra de rolagem usam a paleta (branco/cinza no escuro, preto/cinza no claro); a seleção de texto também, quando não há projeto em foco.

Arquivos de estilo (B6): os globais ficam em `src/styles/` e o `Layout.astro` importa nesta ordem: `tokens.css` (todas as variáveis, temas e a cor do projeto do G1) → `base.css` (elementos, foco, seleção, barra de rolagem, utilitários, entrada ao rolar) → `layout.css` (grade, cabeçalho, menu, interruptor de tema, rodapé) → `components.css` (botões, títulos de página, grade de `/projetos`) → `case.css` (topo e texto do case, embeds do Figma). O resto fica no `<style>` de cada página ou componente. Transições sempre com propriedades nomeadas (nada de `transition: all`).

## Tipo e espaço

| Camada | Agora | Horizonte |
|---|---|---|
| UI | Inter variável servida pelo próprio site (`@fontsource-variable/inter`, arquivo latino pré-carregado), `system-ui` fallback | — |
| Escala de tipo | 7 degraus em `tokens.css`: `--text-xs` 12 · `--text-sm` 14 · `--text-base` 16 · `--text-md` 18 · `--text-lg` 24 · `--text-xl` 32–48 (título de página) · `--text-display` 44–76 (título da home). Nenhum `font-size` solto fora dos tokens (exceto `/curriculo`, que é A4) | — |
| Display (B7) | Inter no site inteiro, títulos inclusive. Título da home em peso 800 (`--text-display`, `--tracking-display` -0.04em); títulos de página em 700 (`--text-xl`). Em 19/11/2026 o autor viu no site real, só no h1, três caminhos (Inter 600 maior e mais apertada; Fraunces 400 só no h1; Space Grotesk 500 só no h1) e manteve o atual. Não propor fonte display de novo sem pedido do autor | — |
| Espaço | Escala `--space-1`…`--space-9` (4 · 8 · 12 · 16 · 24 · 32 · 48 · 72 · 112px); ritmos `--rhythm-item` (12), `--rhythm-group` (32), `--rhythm-section` (72–112) | — |
| Grade | Uma largura para todas as páginas: `--container: 1100px`, conteúdo alinhado ao "lucas." do cabeçalho. Texto longo limitado a `--measure` (68ch) e colunas de texto a `--column` (46rem), sempre à esquerda | — |
| Superfícies | Máximo 2 níveis. Seções do case sem caixa: linha fina (`--line`, texto a 10%) + título. Caixa só para objetos: card de projeto, card de decisão, ficha, bloco de código, amostras | — |
| Home | Topo (título, cargo, frase, botões de mesma largura) → faixa de uma linha entre linhas finas ("Agora", "Formação"; sem ferramentas) → projetos um por linha: capa 16:10 em 2/3 da largura e texto ao lado, alternando o lado (no celular, capa em cima), com tipo · ano, título `--text-xl`, descrição e até 3 ferramentas → fechamento "Vamos conversar?" | — |
| Página do case | Caminho "Projetos / case" → título → descrição → botões (demo/protótipo, GitHub) → capa na largura da grade, em 16:10 e sem faixas (no JetPack, botão "Jogar" embaixo; o jogo cresce para caber em pé depois do clique) → ficha ("Meu papel" em destaque à esquerda, campos curtos à direita, ferramentas embaixo) → seções com um índice perto da borda esquerda da janela, longe do texto, fixo no meio da altura da janela durante toda a página, como guia de rolagem (≥1536px: lista "Neste case" com a seção atual marcada; 1280–1535px: um traço por seção, nome no hover/foco; abaixo de 1280px: só uma linha de progresso de 2px sob o cabeçalho) → seções → "Próximo projeto" com a capa → fechamento de contato. Ferramentas aparecem uma vez (na ficha). Telas numa faixa horizontal com encaixe e setas, altura fixa (520px; 420px no celular), legenda sob cada tela | — |
| Fechamento | Mesmo bloco no fim da home, do Sobre e de cada case: "Vamos conversar?" entre 24 e 36px (menor que o título da página), email clicável com botão de copiar, "Entrar em contato", LinkedIn e GitHub. Rodapé sem slogan | Ícones SVG de redes `(pendente)` |
| Sobre | Página de leitura na largura da coluna: título e frase com foto redonda ao lado (em cima no celular) → "Por que Design e Computação" → "Como eu trabalho" (3 princípios numerados, cada um com o case de exemplo) → "Agora" → "O que procuro" com "Ver currículo" e "Baixar PDF" → fechamento. Sem listas de formação, ferramentas ou idiomas (ficam no currículo) | — |
| Contato | Sem formulário: o bloco de fechamento como página, com título "Contato", frase sobre o que procura, email com copiar, LinkedIn e GitHub | — |
| Detalhes (G4) | Título da aba "Página · Lucas Balduino" (home "Lucas Balduino · Portfólio"; `pageTitle` em `site-config.ts`), o mesmo no título do link compartilhado. Imagem de compartilhamento de cada case: a capa recortada em 1200×630 (`openGraphImage`, PNG nas capas de marca). Favicon "l." como o "lucas." do cabeçalho, sem fundo e desenhado em forma: segue o tema do navegador (não o botão do site), com l `#0b0b0d` e ponto `#5d5d66` em aba clara, l `#f5f5f6` e ponto `#9a9aa2` em aba escura. 404: "Você voou longe demais" com a capa do JetPack Guy e o mesmo botão "Jogar" do case (`PlayStage`), e os botões para o início e para os projetos | — |
| Rótulos | Maiúsculas com espaçamento só nos rótulos da ficha do case; nos demais lugares, texto normal em `--muted` | — |
| Motion | `--transition: 240ms`; topo da home entra em cascata (50ms entre itens, `cubic-bezier(0.23, 1, 0.32, 1)`), uma vez; botões afundam a 97% no clique, sem pular no hover. Transição entre páginas (`<ClientRouter />`): a capa do projeto passa do card/linha para o topo do case e volta, só quando está visível nas duas páginas; o resto da página faz um fade. Capas e imagens grandes abaixo da dobra entram com opacidade + 12px em 500ms, uma vez; texto não anima. Capas: cor principal do projeto com o nome na identidade dele, como uma marca (molde no Figma, 1600×1000). Hover nos projetos (só com mouse): a capa de marca dá lugar à capa com as telas (`hover_image`) em 300ms, inteira; no toque essa imagem nem é baixada. Scripts rodam a cada página com `onPage` (`src/lib/page.ts`). Respeita `prefers-reduced-motion` | GSAP = horizonte / fora do ROADMAP atual |
| Ícones sociais | Texto (“GitHub”, “LinkedIn”) | SVG `(pendente)` — artefato do autor |

## Fora (agora)

- Não tratar este arquivo como tarefa de implementar UI.
- Não inventar hex para “ficar completo”.
- Embeds Figma: wrapper `.figma-embed` já estabilizado (não `overflow: hidden` que quebra fullscreen; `scale-down-width` + `fixed` + `hide-ui=1`; `min-zoom` cortava o frame).
