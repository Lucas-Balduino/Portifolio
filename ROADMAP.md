# ROADMAP — Portfólio Lucas Balduino

Spec em `docs/context/`. Este arquivo é **execução**: uma tarefa por conversa, aceite testável, um commit.

Agente: **não ler o ROADMAP inteiro**. Ler só **Como usar**, **Progresso** e a **tarefa escolhida**.

## Como usar

SDD neste repo: uma tarefa = um objetivo, docs explícitos, aceite testável, um commit. Sem “faça a fase inteira”. Tipo `autor` ou bloqueada: parar e mostrar o prompt do autor. Fases 0, 1 e E já cumpridas no site estático — não reabrir.

## Prompt mestre — agente

```text
Uma tarefa por conversa.
Ler AGENTS.md por completo.
Pegar a primeira - [ ] da fase mais baixa não bloqueada.
Tipo autor ou bloqueada: parar e dizer o prompt do autor.
Decisão registrada (pendente): perguntar, não chutar.
Só arquivos permitidos; fora de escopo à risca.
Testar → aceite → checkbox → commit da mensagem sugerida (Conventional Commits).
Não executar a próxima na mesma conversa.
```

## Prompt mestre — autor

Tarefas `autor` / `autor+agente`: o humano passa fatos; o agente só formata. Não confirmado = `pendente`. O agente não marca revisão humana como verdadeira. Forks (pacotes, URL Vercel, acento, fonte): responder na tarefa com **Decisão registrada** antes de o agente implementar.

## Prompt de continuação

```text
Continuar o ROADMAP: uma tarefa, a primeira aberta da fase mais baixa não bloqueada. Não pular gate do autor.
```

## Fechar uma tarefa

1. Implementar só o escopo da tarefa.
2. Testar com os passos de "Como testar".
3. Conferir todos os critérios de aceite.
4. Se passou: marcar `[x]` no Progresso **e** no título da tarefa.
5. Commit com a mensagem sugerida, só arquivos permitidos + `ROADMAP.md`.
6. Parar. Não puxar a próxima tarefa na mesma conversa.

Não marcar `[x]` por “quase pronto”, linter verde sem o teste da tarefa, ou arquivos escritos sem o aceite.

## Decisão do autor

Se a tarefa tiver **PARAR — decisão do autor** e **Decisão registrada:** `(pendente)`: não implementar. Perguntar. Esperar o autor gravar a decisão na tarefa.

## Regras permanentes

- Não `git add -A`; não amend; não force push; não `--no-verify`.
- Windows: `git commit -m "type(id): descrição"` (Conventional Commits, uma linha).
- Sem datas no ROADMAP. Horizonte ≠ backlog.
- Não commitar `js/config.js` nem segredos.
- Paths de imagem com `/`.
- Não apagar o site estático antes da paridade da Fase 2 (tarefa 2.14).

## Progresso

- [x] Fase 0 — Setup do site estático e ROADMAP legado
- [x] Fase 1 — Docs, i18n hero, render unificado, lazy, SEO, EmailJS, XSS, admin
- [x] Fase E — Sitemap, cases UnB, currículo, estabilidade, inscrição
- [x] Fase 2 — Migração paridade Astro + MDX + Vercel
- [x] Tarefa 2.1 — Decidir gerenciador de pacotes
- [x] Tarefa 2.2 — Scaffold Astro com ilhas React
- [x] Tarefa 2.3 — Schema Content Collections e Kinetic em MDX
- [x] Tarefa 2.4 — Migrar os quatro projetos restantes para MDX
- [x] Tarefa 2.5 — Layout: header, footer, nav e tema
- [x] Tarefa 2.6 — Página home em paridade
- [x] Tarefa 2.7 — Listagem de projetos e cards
- [x] Tarefa 2.8 — Página de detalhe (seções, galeria, Figma)
- [x] Tarefa 2.9 — Página Sobre e download do CV
- [x] Tarefa 2.10 — Página Contato (mailto)
- [x] Tarefa 2.11 — SEO: sitemap, robots, Open Graph
- [x] Tarefa 2.12 — Criar projeto na Vercel
- [x] Tarefa 2.13 — Ligar SITE_URL à URL Vercel
- [x] Tarefa 2.14 — Aposentar HTML legado, admin e JSON runtime
- [x] Fase 3 — Identidade dark-first
- [x] Tarefa 3.1 — Decidir acento e fonte display
- [x] Tarefa 3.2 — Tokens dark-first e light como alternativa
- [x] Tarefa 3.3 — Aplicar identidade nas páginas
- [x] Fase 4 — i18n PT + EN
- [x] Tarefa 4.1 — Rotas `/` e `/en/` com seletor
- [x] Tarefa 4.2 — Traduzir chrome (nav, hero, sobre, contato)
- [x] Tarefa 4.3 — Fallback PT quando o case não tiver EN
- [x] Fase 5 — Cases novos
- [x] Tarefa 5.1 — Case Gêmeos Digitais CAL (Acervo-CAL)
- [x] Tarefa 5.2 — Case Contraverso
- [x] Tarefa 5.3 — Case EcoTrack Wert
- [x] Tarefa 5.4 — Case Livro Adriana Varejão
- [ ] Fase 6 — Cases em inglês
- [ ] Tarefa 6.1 — Estrutura do case EN + Gêmeos Digitais CAL
- [ ] Tarefa 6.2 — Case Contraverso em inglês
- [ ] Tarefa 6.3 — Case Livro Adriana Varejão em inglês
- [ ] Tarefa 6.4 — Case Kinetic em inglês
- [ ] Tarefa 6.5 — Case Mapa Virtual do IdA em inglês
- [ ] Tarefa 6.6 — Case Descubra Cerrado em inglês
- [ ] Tarefa 6.7 — Case JetPack Guy em inglês
- [ ] Tarefa 6.8 — Case EcoTrack Wert em inglês

### Decisões do autor

| Tarefa | O que decidir | Registrada |
|---|---|---|
| 2.1 | Gerenciador de pacotes (npm / pnpm / yarn) | **npm** |
| 2.12 | Projeto Vercel e URL de produção | **https://lucasbalduino.vercel.app** |
| 3.1 | Hex de acento + família display | **`#F5F5F6` + Inter** (Syne descartada; no B7 o autor decidiu manter a Inter também nos títulos — detalhes em `docs/context/04-design-system.md`) |
| 4.3 | Quais cases ganham EN depois do fallback | **Todos podem; principais primeiro** (Fase 6) |
| 5.1 | Acervo-CAL entra como case; papel; como citar o aprendizado; fotos com a equipe | **Entra agora, em andamento.** Papel: site + escaneamento + pós-processamento. Aprendizado de escaneamento = prática no projeto (não curso). Luara e Vinicius concordam com as fotos. `outcome` `(pendente)` — não bloqueia. Depois do primeiro commit: cor `main` = terracota do museu `#a9452c` (capas em terracota) e o case em 1º na lista (`order: 1`; os outros descem um) |
| 5.2 | Contraverso: papel no grupo; cor principal (`#662483` provável, não confirmada); nomes da equipe e período como devem aparecer; `outcome` | **Papel:** todo o processo, do nome e dos pilares em diante; na reta final, refinou a marca e montou o manual. Cor `main` = `#662483`. Ficha com os nomes completos do grupo e da professora como estão nos arquivos do projeto; período 2026.2 (10/08 a 14/12/2026). `outcome`: rascunho do agente, aprovado pelo autor. Depois do primeiro commit, o autor pediu o manual da marca em PDF para baixar no fim do case. Depois do merge: o case em 2º na lista (`order: 2`, depois do CAL e antes do Kinetic; os outros descem um) |
| 5.3 | EcoTrack: pode citar a Wert e o Banco do Brasil em público?; papel; quais telas e se o link do sistema (com login) aparece; `outcome` | **Citar a Wert:** sim; o projeto foi descontinuado e a Wert não vai usar o sistema. Banco do Brasil: não citar; o case diz “agências bancárias”, sem nome nem marca do banco nas telas. **Papel:** Scrum Master e code reviewer; desenhou todas as telas finais (Figma) e fez a implantação (Docker e HTTPS). **Ficha:** nomes da equipe e da professora como estão nos arquivos; agosto a dezembro de 2026. **Telas:** todas podem entrar; sem link do sistema (`live_url` vazio: era demonstração e a hospedagem vai expirar) e sem link do código. `outcome`: rascunho do agente, aprovado pelo autor. **Capa:** fundo petróleo `#0D3538` com a marca colorida |
| 5.4 | Livro Adriana Varejão: livro impresso e fotografado; memorial; papel no grupo; como creditar as obras da artista; `outcome` | **Imagens:** o livro foi impresso, mas saiu com erros de impressão; o case usa **mockups** feitos dos PDFs finais, não fotos do impresso. **Memorial:** os slides da entrega final, que o substituem. **Papel:** refinou a diagramação, montou o grid, desenvolveu o sumário e a lógica dos dois momentos (sem destacar quem fez a capa). **Ficha:** nomes completos do grupo como no Contraverso (Vinicius sem acento), Profa. Ana Mansur, período 2026.2. **Crédito:** obra, ano e “© Adriana Varejão” nas legendas; fotos da artista ficam, com “autoria não identificada”; frase geral no fim do texto. Cor `main` = azul `#153C62`. `outcome`: rascunho do agente, aprovado pelo autor. Depois do primeiro commit: o case em 3º na lista (`order: 3`; os outros descem um) e o Affinity com ícone próprio, traçado do ícone enviado pelo autor |
| 6.1 | Formato do case EN | **Collection de tradução `projectsEn`** em `src/content/projects/en/<slug>.mdx`, só texto; imagens, ordem e cores seguem no MDX PT (`02`) |
| 6.x | Quais são os principais | **Os 4 primeiros da lista:** Gêmeos Digitais CAL, Contraverso, Livro Adriana Varejão, Kinetic (6.1–6.4) |
| 6.x | Títulos em inglês | **Descritivos traduzidos, nomes próprios ficam**; currículo EN mostra o título EN. Título EN do CAL, do Livro e do IdA: `(pendente)` até o autor aprovar na tarefa. Cerrado: marca ou descritivo `(pendente)` |
| Cases futuros | Quando entra o EN de um case novo | **Na mesma tarefa, depois do PT aprovado**, no mesmo PR; o autor revisa o inglês antes do merge |

---

## Fase 0 — Setup (histórico)

**Objetivo:** ROADMAP legado e baseline do estático.
**Pronto quando:** cumprido (commit `87de5d8` e seguintes).
**Depende de:** nada

Não reexecutar. Detalhe antigo não vira tarefa SDD.

## Fase 1 — Alta prioridade (histórico)

**Objetivo:** consertar docs, i18n, render, SEO, contato, XSS, admin.
**Pronto quando:** 8/8 no ROADMAP legado.
**Depende de:** Fase 0

## Fase E — Estabilização e candidatura (histórico)

**Objetivo:** cases UnB, currículo, checklist de estabilidade, inscrição CEIA.
**Pronto quando:** 5/5 no ROADMAP legado (`65401fd` e anteriores).
**Depende de:** Fase 1

---

## Fase 2 — Migração paridade Astro + MDX + Vercel

**Objetivo:** o mesmo portfólio (cinco projetos, sobre, contato, CV) em Astro com Content Collections, no ar na Vercel, sem perder conteúdo.
**Pronto quando:** critérios da 2.14 + URL Vercel servindo o build; site estático legado removido.
**Depende de:** Fase E (já `[x]`); gate 2.1

### Tarefa 2.1 — Decidir gerenciador de pacotes [x]

- **Tipo:** autor
- **Bloqueada por:** nada
- **Docs obrigatórios:** `docs/context/03-tech-stack.md`, `docs/context/06-roadmap-briefing.md`
- **Arquivos permitidos (novos):** nenhum
- **Arquivos permitidos (editar):** `ROADMAP.md`

**Pergunta:** Qual gerenciador de pacotes este repositório passa a usar no Astro?
**Opções:** npm / pnpm / yarn
**Decisão registrada:** `npm`

**Fazer:**

1. O autor responde com uma das opções.
2. O agente grava a escolha nesta tarefa (Decisão registrada + tabela Progresso) e commita só o ROADMAP.

**Fora de escopo:** criar `package.json`; instalar Astro; escolher hex ou URL.

**Critérios de aceite:**

- Decisão registrada diferente de `(pendente)`.
- Tabela de decisões do Progresso atualizada.

**Como testar:**

- Abrir este arquivo e ler a linha **Decisão registrada** da 2.1.

**Commit sugerido:** `docs(2.1): registra gerenciador de pacotes da migracao`

### Tarefa 2.2 — Scaffold Astro com ilhas React [x]

- **Tipo:** agente
- **Bloqueada por:** 2.1
- **Docs obrigatórios:** `AGENTS.md`, `docs/context/03-tech-stack.md`, `docs/context/01-information-architecture.md`
- **Arquivos permitidos (novos):** `package.json`, lockfile do gerenciador escolhido, `astro.config.*`, `tsconfig.json` se o scaffold gerar, `src/pages/index.astro`, `src/layouts/` se o scaffold gerar, `.gitignore` entradas de `node_modules`/`dist`, arquivos mínimos que o `create astro` exigir
- **Arquivos permitidos (editar):** `README.md`, `AGENTS.md`, `ROADMAP.md`, `.gitignore`

**Fazer:**

1. Scaffold Astro **estático** com integração React (`@astrojs/react`) no mesmo repositório, usando o gerenciador da 2.1.
2. Não apagar `index.html`, `data/`, `admin/` nem `img/` nesta tarefa.
3. `astro build` deve passar. Página index do Astro pode ser placeholder.
4. Documentar em `AGENTS.md` / `README.md` os comandos reais (`dev`, `build`) — sem inventar versão; usar a que o scaffold instalou.

**Fora de escopo:** MDX; migrar páginas; Vercel; dark-first; i18n; apagar o estático.

**Critérios de aceite:**

- `package.json` existe; lockfile do gerenciador da 2.1 existe.
- `astro.config` com output estático e React.
- `astro build` conclui sem erro.
- Arquivos HTML/JSON atuais ainda no repo.

**Como testar:**

- Rodar o comando de build do gerenciador escolhido.
- Confirmar que `index.html` da raiz e `data/projects.json` ainda existem.

**Commit sugerido:** `build(2.2): adiciona scaffold astro com ilhas react`

### Tarefa 2.3 — Schema Content Collections e Kinetic em MDX [x]

- **Tipo:** agente
- **Bloqueada por:** 2.2
- **Docs obrigatórios:** `docs/context/02-content-model.md`, `data/projects.json`
- **Arquivos permitidos (novos):** `src/content.config.*` (ou path equivalente do Astro), `src/content/projects/kineticFitnessApp.mdx`
- **Arquivos permitidos (editar):** `ROADMAP.md`, `astro.config.*` se precisar habilitar MDX

**Fazer:**

1. Definir collection `projects` com os campos do `02` (frontmatter + body).
2. Migrar **somente** Kinetic: metadados, galeria como lista, seções no corpo, ordem `1`.
3. Não reescrever o case; copiar o conteúdo já publicado no JSON (HTML→MDX fiel).
4. Schema rejeita slug vazio.

**Fora de escopo:** os outros quatro projetos; páginas de detalhe visíveis; admin.

**Critérios de aceite:**

- Collection valida no build.
- Um arquivo MDX Kinetic com `slug` `kineticFitnessApp` e os campos obrigatórios do `02`.
- `astro build` passa.

**Como testar:**

- Conferir frontmatter contra `02` e contra o objeto Kinetic no JSON.
- Rodar `astro build`.

**Commit sugerido:** `feat(2.3): adiciona collection de projetos e case kinetic em mdx`

### Tarefa 2.4 — Migrar os quatro projetos restantes para MDX [x]

- **Tipo:** agente
- **Bloqueada por:** 2.3
- **Docs obrigatórios:** `docs/context/02-content-model.md`, `data/projects.json`
- **Arquivos permitidos (novos):** `src/content/projects/mapaVirtualIdA.mdx`, `src/content/projects/descubraCerrado.mdx`, `src/content/projects/jetPackGuy.mdx`, `src/content/projects/agenciaDeViagens.mdx`
- **Arquivos permitidos (editar):** `ROADMAP.md`

**Fazer:**

1. Migrar IdA, Cerrado, JetPack Guy e Agência com a mesma fidelidade da 2.3.
2. Preservar `section_titles` onde existirem; embeds Figma (parâmetros já estáveis) no corpo de IdA e Cerrado.
3. `order`: IdA 2, Cerrado 3, JetPack 4, Agência 5.
4. Paths de imagem com `/`.

**Fora de escopo:** novas screenshots; redesign dos cases; página de detalhe.

**Critérios de aceite:**

- Cinco MDX no total; slugs iguais aos do JSON.
- Build valida a collection.
- Nenhum path com `\`.

**Como testar:**

- Diff conceitual: cada campo do JSON tem correspondente no MDX.
- `astro build`.

**Commit sugerido:** `feat(2.4): migra ida cerrado jetpack e agencia para mdx`

### Tarefa 2.5 — Layout: header, footer, nav e tema [x]

- **Tipo:** agente
- **Bloqueada por:** 2.2
- **Docs obrigatórios:** `docs/context/04-design-system.md`, `index.html`, `style.css`, `main.js`
- **Arquivos permitidos (novos):** componentes/layouts em `src/` (Header, Footer, Layout)
- **Arquivos permitidos (editar):** `src/` CSS ou `style.css` importado, `ROADMAP.md`

**Fazer:**

1. Replicar nav (Início, Projetos, Sobre, Contato), brand `lucas.`, footer social (email, GitHub, LinkedIn, Instagram) e toggle de tema com `localStorage`.
2. Default **light** (paridade). Não implementar dark-first (Fase 3).
3. Ilha React só se o toggle precisar; senão script Astro/vanilla.

**Fora de escopo:** i18n seletor; hex novo; páginas de conteúdo; PWA.

**Critérios de aceite:**

- Layout usado por uma página de teste ou index Astro mostra nav e footer.
- Toggle persiste recarregando a página.
- Links sociais iguais aos do HTML atual.

**Como testar:**

- `astro dev`: clicar cada link da nav; alternar tema; recarregar.

**Commit sugerido:** `feat(2.5): replica header footer nav e toggle de tema`

### Tarefa 2.6 — Página home em paridade [x]

- **Tipo:** agente
- **Bloqueada por:** 2.3, 2.5
- **Docs obrigatórios:** `index.html`, `docs/context/01-information-architecture.md`
- **Arquivos permitidos (novos):** `src/pages/index.astro` (substituir placeholder)
- **Arquivos permitidos (editar):** componentes da home em `src/`, `ROADMAP.md`

**Fazer:**

1. Hero com o copy atual (designer + UX/UI), foto `img/FotoMinha.jpg`, CTAs Ver projetos / Contrate-me, skills rápidas.
2. Três projetos: os de `order` 1–3 (Kinetic, IdA, Cerrado), não hardcodar títulos no HTML além do que vier da collection.
3. Sem cards estáticos duplicados.

**Fora de escopo:** listagem completa; detalhe; i18n EN.

**Critérios de aceite:**

- Home mostra exatamente 3 cards, ordem Kinetic → IdA → Cerrado.
- Copy do hero igual ao `index.html` atual (PT).

**Como testar:**

- `astro dev`: conferir textos e ordem dos cards contra a home estática.

**Commit sugerido:** `feat(2.6): implementa home astro em paridade`

### Tarefa 2.7 — Listagem de projetos e cards [x]

- **Tipo:** agente
- **Bloqueada por:** 2.4, 2.5
- **Docs obrigatórios:** `projetos.html`, `projects.js` (`renderProjectCard`), `style.css` (`.card-tags`, `.card-actions`)
- **Arquivos permitidos (novos):** `src/pages/projetos.astro` (ou slug equivalente da IA), componente de card
- **Arquivos permitidos (editar):** `ROADMAP.md`, CSS do card

**Fazer:**

1. Página lista os cinco projetos por `order`.
2. Card: capa, título, `short_desc`, tags, ações GitHub / Live Demo / Ver detalhes só quando houver URL — grid de ações no rodapé (paridade E4), sem `margin-left: auto` misturando tags e botões.

**Fora de escopo:** filtros; playground.

**Critérios de aceite:**

- Cinco cards; Kinetic sem Live Demo; IdA/Cerrado sem GitHub; JetPack com os três links; Agência sem Live Demo.
- Tags e botões em regiões separadas.

**Como testar:**

- Abrir `/projetos` e comparar com `projetos.html` servido pelo `npx serve` legado.

**Commit sugerido:** `feat(2.7): lista projetos com cards em paridade`

### Tarefa 2.8 — Página de detalhe (seções, galeria, Figma) [x]

- **Tipo:** agente
- **Bloqueada por:** 2.4, 2.5
- **Docs obrigatórios:** `projeto.html`, `projects.js` (`renderProjectDetail`, `formatRichText`), `docs/context/02-content-model.md`
- **Arquivos permitidos (novos):** `src/pages/projetos/[slug].astro` (ou equivalente)
- **Arquivos permitidos (editar):** `ROADMAP.md`, CSS de detalhe/galeria/`.figma-embed`

**Fazer:**

1. Rota por slug; 404 se não existir.
2. Renderizar seções na ordem do modelo; omitir seção vazia; usar `section_titles` quando houver.
3. Galeria: paisagem vs retrato como hoje (`is-landscape`).
4. Embeds Figma: mesmos parâmetros estáveis; `allowfullscreen`.
5. Copiar `img/` para `public/img/` **se** o Astro não servir a pasta atual — só o necessário para as imagens dos cinco projetos + capa.

**Fora de escopo:** admin; i18n do corpo; lightbox novo.

**Critérios de aceite:**

- Os cinco slugs abrem. Slug inexistente não quebra o build e mostra fallback.
- IdA e Cerrado mostram iframe Figma.
- Imagens das galerias carregam.

**Como testar:**

- Abrir cada slug; inspecionar um iframe; quebrar um slug na URL.

**Commit sugerido:** `feat(2.8): renderiza detalhe de projeto a partir do mdx`

### Tarefa 2.9 — Página Sobre e download do CV [x]

- **Tipo:** agente
- **Bloqueada por:** 2.5
- **Docs obrigatórios:** `sobre.html`
- **Arquivos permitidos (novos):** `src/pages/sobre.astro`
- **Arquivos permitidos (editar):** `ROADMAP.md`; copiar `Resume/` para `public/Resume/` se necessário

**Fazer:**

1. Paridade de seções: quem sou, formação (Design UnB e CC UniCEUB), experiência (CAL, monitor, projetos), skills, idiomas, disponibilidade.
2. Botão Baixar Currículo aponta para `Resume/CurriculoPT.pdf` (não renomear o arquivo).

**Fora de escopo:** reescrever biografia; CV EN na UI (arquivo já existe; link EN só na Fase 4 se o autor pedir).

**Critérios de aceite:**

- Copy PT alinhado a `sobre.html`.
- Download do PDF responde 200 no `astro preview` / `dev`.

**Como testar:**

- Diff visual/textual contra `sobre.html`; clicar o download.

**Commit sugerido:** `feat(2.9): implementa pagina sobre e download do cv`

### Tarefa 2.10 — Página Contato (mailto) [x]

- **Tipo:** agente
- **Bloqueada por:** 2.5
- **Docs obrigatórios:** `contato.html`, `js/contact.js`, `docs/context/03-tech-stack.md`
- **Arquivos permitidos (novos):** `src/pages/contato.astro`
- **Arquivos permitidos (editar):** `ROADMAP.md`

**Fazer:**

1. Página com email direto `lucasgbalduino@gmail.com` e o mesmo copy de disponibilidade.
2. Formulário: ou mailto/`mailto:` de fallback visível, ou estados de “use o email direto” se EmailJS não estiver configurado. **Não** commitar chaves.
3. Não implementar env Vercel nesta tarefa (fork em aberto).

**Fora de escopo:** `js/config.js` no git; backend.

**Critérios de aceite:**

- Email direto clicável.
- Sem 404 de `config.js` no HTML publicado.
- Sem segredos no commit.

**Como testar:**

- Network: nenhum `config.js` obrigatório no `index.html` da página.
- Clique no mailto.

**Commit sugerido:** `feat(2.10): implementa contato com mailto como fallback`

### Tarefa 2.11 — SEO: sitemap, robots, Open Graph [x]

- **Tipo:** agente
- **Bloqueada por:** 2.6, 2.7, 2.8, 2.9, 2.10
- **Docs obrigatórios:** `docs/context/01-information-architecture.md`, `js/site-config.js`, `sitemap.xml`, `robots.txt`
- **Arquivos permitidos (novos):** integração sitemap Astro se o scaffold precisar
- **Arquivos permitidos (editar):** `src/pages` heads, `public/robots.txt`, `ROADMAP.md`, `js/site-config.js` só se ainda for a fonte — senão equivalente Astro

**Fazer:**

1. Cada rota pública: `title`, `description`, OG, canonical. Detalhe: title do projeto.
2. Sitemap com home, projetos, sobre, contato e os cinco slugs.
3. `robots.txt` aponta para o sitemap. Favicon linkado.
4. URL base: enquanto 2.12 estiver pendente, usar a Pages atual **ou** placeholder documentado — não inventar `*.vercel.app`.

**Fora de escopo:** analytics; domínio custom pago.

**Critérios de aceite:**

- Build gera sitemap cobrindo as rotas da IA “horizonte” em PT (sem `/en/` ainda).
- Nenhuma página pública sem description.

**Como testar:**

- Abrir o sitemap gerado; view-source de home e de um detalhe.

**Commit sugerido:** `feat(2.11): adiciona seo sitemap e open graph no astro`

### Tarefa 2.12 — Criar projeto na Vercel [x]

- **Tipo:** autor
- **Bloqueada por:** 2.11
- **Docs obrigatórios:** `docs/context/03-tech-stack.md`, `DECISOES.md`
- **Arquivos permitidos (novos):** nenhum
- **Arquivos permitidos (editar):** `ROADMAP.md`

> **PARAR — decisão do autor.** Não inventar URL.

**Pergunta:** Qual é a URL de produção na Vercel (projeto criado, deploy de preview ou production ok)?
**Opções:** colar a URL `https://….vercel.app` (ou domínio que o autor ligou)
**Decisão registrada:** `https://lucasbalduino.vercel.app`

**Fazer:**

1. Autor cria o projeto na Vercel apontando este repo, output estático.
2. Agente grava a URL nesta tarefa e na tabela de decisões.

**Fora de escopo:** desligar GitHub Pages; custom domain pago se o autor não tiver.

**Critérios de aceite:**

- URL registrada ≠ `(pendente)`.
- Autor confirma que um deploy respondeu 200.

**Como testar:**

- Abrir a URL no browser (autor confirma).

**Commit sugerido:** `docs(2.12): registra url de producao na vercel`

### Tarefa 2.13 — Ligar SITE_URL à URL Vercel [x]

- **Tipo:** agente
- **Bloqueada por:** 2.12
- **Docs obrigatórios:** tarefa 2.12 (URL gravada), `docs/context/03-tech-stack.md`
- **Arquivos permitidos (editar):** config de site/canonical/sitemap/`README.md`/`AGENTS.md`/`ROADMAP.md`

**Fazer:**

1. Substituir `https://lucas-balduino.github.io/Portifolio` pela URL da 2.12 em canonical, OG, sitemap, README.
2. Não deixar `SITE_URL` apontando para Pages se a produção passou a ser Vercel.

**Fora de escopo:** apagar HTML legado (2.14); DNS extra.

**Critérios de aceite:**

- Nenhuma canonical de página Astro aponta para github.io, salvo menção histórica no README.
- Sitemap usa a URL nova.

**Como testar:**

- Grep por `github.io/Portifolio` nos arquivos da build Astro / `src/`.

**Commit sugerido:** `chore(2.13): aponta canonical e sitemap para a vercel`

### Tarefa 2.14 — Aposentar HTML legado, admin e JSON runtime [x]

- **Tipo:** agente
- **Bloqueada por:** 2.13
- **Docs obrigatórios:** `docs/context/01-information-architecture.md`, `CRUD_GUIDE.md`
- **Arquivos permitidos (editar):** remover ou parar de publicar: `index.html`, `projetos.html`, `projeto.html`, `sobre.html`, `contato.html`, `admin/`, `projects.js` de runtime, `data/projects.json` **se** os cinco MDX já forem a fonte; `CRUD_GUIDE.md` (marcar obsoleto ou apagar); `README.md`; `AGENTS.md`; `ROADMAP.md`

**Fazer:**

1. Só depois de a URL Vercel servir home, lista, cinco detalhes, sobre, contato e CV.
2. Remover o pipeline JSON+admin da produção. Manter `img/` e `Resume/` onde o Astro servir (`public/`).
3. README descreve `astro dev` / `astro build`, não `npx serve .` como fluxo principal.

**Fora de escopo:** Fase 3 visual; i18n; reescrever cases.

**Critérios de aceite:**

- Produção não serve `admin/index.html`.
- Conteúdo dos cinco projetos ainda visível via MDX.
- README sem instruir o admin como fluxo atual.

**Como testar:**

- `astro build` + `astro preview`: rotas da Fase 2 abrem; `/admin` não.
- Conferir os cinco slugs.

**Commit sugerido:** `refactor(2.14): aposenta html admin e json em favor do astro`

---

## Fase 3 — Identidade dark-first

**Objetivo:** A4 — dark como padrão, light alternativa, acento e display definidos pelo autor.
**Pronto quando:** 3.3 aceita; tema default é dark.
**Depende de:** Fase 2 (2.14)

### Tarefa 3.1 — Decidir acento e fonte display [x]

- **Tipo:** autor
- **Bloqueada por:** 2.14
- **Docs obrigatórios:** `docs/context/04-design-system.md`, `DECISOES.md`
- **Arquivos permitidos (editar):** `docs/context/04-design-system.md`, `ROADMAP.md`

> **PARAR — decisão do autor.** Não implementar tokens enquanto **Decisão registrada** for `(pendente)`.

**Pergunta:** Qual hex de acento e qual família display?
**Opções:** (a) Kinetic `#005CEE` + Lexend; (b) outros valores que o autor gravar aqui
**Decisão registrada:** `#F5F5F6` + Syne (monocromático; não Kinetic nem Cursor). **Revisão do autor:** Syne descartada — títulos voltam para Inter até o autor escolher outra display.

**Fazer:**

1. Autor escolhe. Agente preenche a tabela de paleta no `04` e esta tarefa.

**Fora de escopo:** aplicar CSS; GSAP; ícones SVG (artefato opcional, ver Fora).

**Critérios de aceite:**

- `04` com hex e fonte **sem** `(pendente)` nesses dois tokens.
- Tabela de decisões do Progresso atualizada.

**Como testar:**

- Ler `04` seção horizonte.

**Commit sugerido:** `docs(3.1): registra acento e fonte display`

### Tarefa 3.2 — Tokens dark-first e light como alternativa [x]

- **Tipo:** agente
- **Bloqueada por:** 3.1
- **Docs obrigatórios:** `docs/context/04-design-system.md`
- **Arquivos permitidos (editar):** CSS/tokens em `src/`, `ROADMAP.md`

**Fazer:**

1. Default do documento = dark. Light via toggle (persistir `localStorage`).
2. Aplicar acento e display da 3.1. Não inventar hex extra.

**Fora de escopo:** redesenhar cases no Figma; animações de scroll.

**Critérios de aceite:**

- Sem classe extra, a primeira pintura é dark.
- Toggle light funciona e persiste.
- Acento = hex da 3.1.

**Como testar:**

- Janela anônima: fundo dark. Alternar, recarregar.

**Commit sugerido:** `feat(3.2): define tokens dark-first e acento do autor`

### Tarefa 3.3 — Aplicar identidade nas páginas [x]

- **Tipo:** agente
- **Bloqueada por:** 3.2
- **Docs obrigatórios:** `docs/context/04-design-system.md`
- **Arquivos permitidos (editar):** páginas/componentes em `src/`, `ROADMAP.md`

**Fazer:**

1. Hero, cards, detalhe, sobre, contato usando os tokens. Display grande no hero/títulos de página.
2. Embeds Figma continuam usáveis (não voltar `overflow: hidden` que quebra fullscreen).

**Fora de escopo:** playground; PWA; novos projetos.

**Critérios de aceite:**

- Nenhuma página pública com acento hardcoded antigo (`#111111` como marca) se o `04` mandou outro.
- Cards ainda com tags e ações separadas.

**Como testar:**

- Percorrer home, lista, um case Figma, sobre, contato em dark e light.

**Commit sugerido:** `feat(3.3): aplica identidade dark-first nas paginas`

---

## Fase 4 — i18n PT + EN

**Objetivo:** A5 — PT na `/`, EN em `/en/`, seletor manual; cases em EN só quando o autor traduzir.
**Pronto quando:** 4.3 aceita (chrome EN + fallback de case).
**Depende de:** Fase 2; default sequencial depois da Fase 3 (ver `06`)

### Tarefa 4.1 — Rotas `/` e `/en/` com seletor [x]

- **Tipo:** agente
- **Bloqueada por:** 3.3
- **Docs obrigatórios:** `docs/context/01-information-architecture.md`, `DECISOES.md`, `docs/context/03-tech-stack.md`
- **Arquivos permitidos (novos):** `src/pages/en/**`
- **Arquivos permitidos (editar):** `astro.config.*`, header (seletor), `ROADMAP.md`

**Decisão registrada:**

1. Endereços separados `/` (PT, padrão) e `/en/`, com `hreflang` e links alternados no `<head>` e as duas línguas no sitemap. `/en/` funciona como link direto (para mandar em candidaturas).
2. Seletor: um link de texto discreto no cabeçalho, sem interruptor e sem bandeira — "EN" na versão em português, "PT" na versão em inglês — para a mesma página na outra língua, com nome acessível que começa pelo texto visível (WCAG 2.5.3: "EN, Read in English" / "PT, Ler em português") e `hreflang`/`lang` no próprio link.
3. Aviso na primeira visita: navegador preferindo inglês (`navigator.languages`) na versão em português → aviso pequeno e não intrusivo ("This site is also in English", link para a mesma página em `/en/` e botão de fechar). A escolha (link usado ou aviso fechado) fica no `localStorage` e o aviso não volta. Nunca redirecionar sozinho. Sem aviso no caso contrário (navegador em PT na versão EN) por enquanto. O aviso sobrevive às transições do `<ClientRouter />` sem reaparecer, funciona com teclado e não desloca o layout.

**Fazer:**

1. i18n nativo Astro: default PT, prefixo `/en/` para EN.
2. Seletor no header (manual). Detecção `navigator.language` vira fallback no máximo, não substitui o seletor.
3. Não adicionar ES como locale.

**Fora de escopo:** traduzir cases; CV EN obrigatório no botão.

**Critérios de aceite:**

- `/` e `/en/` (ou `/en`) abrem a home.
- Seletor troca o locale e persiste (localStorage ou cookie — o que o Astro i18n já usar; não inventar terceiro sistema).

**Como testar:**

- Navegar PT→EN→PT; recarregar; conferir prefixo na URL.

**Commit sugerido:** `feat(4.1): adiciona rotas pt en e seletor de idioma`

### Tarefa 4.2 — Traduzir chrome (nav, hero, sobre, contato) [x]

- **Tipo:** agente
- **Bloqueada por:** 4.1
- **Docs obrigatórios:** `main.js` (dicionário `en` existente), `sobre.html`, `contato.html`
- **Arquivos permitidos (novos):** arquivos de mensagem `src/` i18n
- **Arquivos permitidos (editar):** páginas, `ROADMAP.md`

**Fazer:**

1. Traduzir nav, hero, footer, sobre (seções), contato (labels). Reusar o EN já existente em `main.js` como base — não inventar tom novo.
2. PT permanece a fonte no HTML/MD das páginas PT.

**Fora de escopo:** traduzir corpos dos cinco MDX.

**Critérios de aceite:**

- `/en/` mostra nav e hero em inglês.
- `/` permanece em português.

**Como testar:**

- Comparar chaves EN de `main.js` com o que aparece em `/en/`.

**Commit sugerido:** `feat(4.2): traduz chrome do site para ingles`

### Tarefa 4.3 — Fallback PT quando o case não tiver EN [x]

- **Tipo:** agente
- **Bloqueada por:** 4.2
- **Docs obrigatórios:** `docs/context/02-content-model.md`, `docs/context/06-roadmap-briefing.md`
- **Arquivos permitidos (editar):** páginas de detalhe/lista, collection se precisar de campo de locale, `ROADMAP.md`

**Fazer:**

1. Em `/en/projetos/...`, se não houver corpo EN, mostrar o PT com aviso curto (“conteúdo em português”) — não inventar tradução.
2. Não traduzir os cinco cases nesta tarefa.

**Fora de escopo:** quota de tradução; ES.

**Critérios de aceite:**

- Detalhe EN de um case só-PT não fica em branco e não alucina texto.
- Lista EN ainda lista os cinco projetos.

**Como testar:**

- Abrir `/en/` + slug Kinetic (sem MDX EN): aviso + texto PT visível.

**Commit sugerido:** `feat(4.3): usa fallback pt nos cases sem traducao`

---

## Fase 5 — Cases novos

**Objetivo:** adicionar projetos novos à collection `projects`, um case por tarefa, só com fatos confirmados pelo autor. Começa pelo Acervo-CAL (vínculo com a extensão da UnB e resultado público). Cases de design gráfico e editorial entram como cases normais: sem agrupamento, filtro, página ou collection nova (`06`).
**Pronto quando:** 5.1–5.4 aceitas. A fase pode ficar aberta enquanto 5.2–5.4 esperam o autor.
**Depende de:** Fase 4 (4.3)

Regras para todos os cases desta fase:

- Campos e moldes do `02` (ficha `summary`, `design_system` com uma cor `main`, D10). Sem campo novo na collection.
- Case só em PT; `/en/projetos/<slug>` usa o fallback da 4.3 sem mudança. Sem MDX em EN. (Valeu para 5.1–5.4. Case novo depois da Fase 5 inclui o EN: ver “Case novo” abaixo.)
- `outcome`, `role`, `team` e `period` só com o que o autor confirmou; o resto fica `pendente` (não aparece). Sem métrica inventada.
- Capa de marca (`image`, 1600×1000) e capa com as telas (`hover_image`) no molde das existentes (`src/assets/img/Kinetic/KineticMarca.png` e `KineticTelas.jpg`; `04`, linha Motion). Se o agente não conseguir reproduzir o molde, **PARAR** e pedir as duas imagens ao autor.
- Decisões visuais que não mudam: acento branco monocromático, sem blockquote (`>`), raios 8/6px, fundo liso, 2 cards por linha em `/projetos`. A cor do projeto só entra pelo `main` (G1).
- `order`: próximo número livre (depois do último case). Reordenar a lista é decisão do autor, fora destas tarefas.
- Ferramenta nova com logo no Simple Icons: mapear em `src/lib/technologies.ts`; sem logo, fica como competência (texto).
- O case não é marcado como revisado nem “pronto”: o autor revisa o texto depois do commit.

### Tarefa 5.1 — Case Gêmeos Digitais CAL (Acervo-CAL) [x]

- **Tipo:** agente (fatos do autor já registrados abaixo)
- **Bloqueada por:** nada
- **Docs obrigatórios:** `AGENTS.md`, `docs/context/02-content-model.md`, `docs/context/04-design-system.md`, `src/content/projects/kineticFitnessApp.mdx` (molde Design + bloco técnico), `src/content/projects/descubraCerrado.mdx` (ficha com orientador e equipe); no projeto do acervo (`C:\Users\Lucas\Programas\Acervo-CAL`, só leitura): `sobre.html`, `css/tokens.css`, `img/processo/`
- **Arquivos permitidos (novos):** `src/content/projects/gemeosDigitaisCAL.mdx`; imagens em `src/assets/img/CAL/` (capa de marca, capa com as telas, fotos do processo, telas do site)
- **Arquivos permitidos (editar):** `src/pages/sobre.astro` (frase sobre o CAL, PT e EN), `src/lib/technologies.ts` (só para mapear ferramentas novas), `ROADMAP.md`

**Decisão registrada (autor):**

1. O case entra agora, como **projeto em andamento**.
2. Papel: além do site, o autor participou ativamente do **escaneamento e do pós-processamento** das peças.
3. O escaneamento 3D com os dois scanners foi aprendido **na prática, dentro do projeto** — não é curso nem “capacitação” com certificado. Nada de “capacitação”, “curso” ou “certificado” no case nem no Sobre.
4. Luara Piccinin e Vinicius Deleon concordam em aparecer nas fotos.
5. `outcome`: o autor escreve. Até lá, `pendente`.

**Fatos do projeto (confirmados ou lidos no acervo):**

- Site no ar: `https://lucas-balduino.github.io/Acervo-CAL/` (`live_url`); repo público `https://github.com/Lucas-Balduino/Acervo-CAL` (`repo_url`). Nome no site: “Gêmeos Digitais CAL”.
- HTML, CSS e JS sem framework, three.js e model-viewer. Páginas: início, obras (busca e filtros), obra (visualizador 3D, cubo de vistas, download do modelo), museu virtual 3D, sobre (processo do escaneamento ao site), 404. 10 de 20 obras no ar (conferir no site ao executar; usar o número que estiver lá).
- Cor da CAL `#1d5c86` (`css/tokens.css`) = cor `main`. Trocada pelo autor depois do primeiro commit: `main` = terracota do museu `#a9452c`, e as capas usam esse fundo. Outras cores e a fonte: só as de `css/tokens.css`.
- Créditos (`sobre.html`): projeto de extensão PJ772-2026 “Expansão do Acervo da CAL e Consolidação de Gêmeos Digitais”; Laboratório Protip, IdA/UnB, com a Casa da Cultura da América Latina; orientação Prof. Miguel Eduardo Gutierrez Paredes; bolsistas Lucas Balduino e Luara Piccinin; voluntário Vinicius Deleon; maio a dezembro de 2026.
- Ferramentas: Creality CR-Scan Raptor + Creality Scan, EinScan H (Shining 3D, usado nos testes), KIRI Engine (fotogrametria), Blender.

**Fazer:**

1. Criar `gemeosDigitaisCAL.mdx` (título “Gêmeos Digitais CAL”), `order` no próximo número livre, molde **Design + bloco técnico** (D10): Contexto e Problema → Decisões de Design → Identidade e Telas (painel + galeria) → Como Funciona (three.js, model-viewer, modelos e download) → Processo (escaneamento → pós-processamento → site) → Resultado e Aprendizados. Sem Protótipo Interativo nem Como Executar: o site está no ar.
2. Ficha `summary` só com os fatos acima: tipo (extensão, em andamento), contexto (Protip, IdA/UnB, com a CAL), período, orientador, papel (decisão 2), equipe (Luara e Vinicius com o vínculo de cada um), entregável (site público, N de 20 obras no ar).
3. `design_system` com `#1d5c86` como `main`, as demais cores e a fonte de `css/tokens.css` (`webfont: true` só se a família existir no Google Fonts), link para o site.
4. Galeria: fotos de `img/processo/` (escaneamento, pós-processamento, equipe) e telas do site capturadas da versão no ar (início, obras, obra com o 3D, museu virtual, sobre). Uma legenda curta por imagem, dizendo o que mostra.
5. Capa de marca (fundo `#1d5c86`, nome na identidade do site do acervo) e capa com as telas, no molde das existentes. Não redesenhar a marca UnB | CAL.
6. Texto do case: resumir o que está no `sobre.html` do acervo e nos fatos acima, sem copiar blocos inteiros e sem inventar número ou reflexão. Aprendizado do escaneamento como prática no projeto (decisão 3). A pergunta que guiou o projeto, se houver, em itálico no texto.
7. `technologies`: mapear three.js e Blender em `src/lib/technologies.ts` (existem no Simple Icons); scanners, KIRI Engine, model-viewer, escaneamento 3D e fotogrametria ficam como competências.
8. `src/pages/sobre.astro`, PT e EN: a frase do CAL passa a apontar para o case (`/projetos/gemeosDigitaisCAL` e `/en/projetos/gemeosDigitaisCAL`), com o papel da decisão 2 e o nome “Casa da Cultura da América Latina” (como no site do acervo; hoje está “Casa de Cultura”). O resto da seção não muda.

**Fora de escopo:** `outcome`; versão EN do case; `src/pages/curriculo.astro` e o PDF do CV; a linha “Agora” da home; reordenar os outros cases; mexer no repo Acervo-CAL; cases 5.2–5.4.

**Critérios de aceite:**

- `npm run build` passa; a collection valida o MDX novo; nenhum path com `\`.
- `/projetos/gemeosDigitaisCAL` abre com capa, ficha, painel de design system, telas e as seções na ordem do item 1; `/en/projetos/gemeosDigitaisCAL` mostra o aviso da 4.3 e o texto em PT.
- O card aparece na home e em `/projetos`; no hover a capa de marca dá lugar à capa com as telas; com o projeto em foco, a cor é `#1d5c86`.
- Botões levam ao site no ar e ao repo.
- Ficha sem dado fora da lista de fatos; `outcome` pendente não aparece.
- Galeria com legenda em todas as imagens; fotos de pessoas só da equipe (decisão 4).
- Nenhuma ocorrência de “capacitação”, “curso” ou “certificado” no case e na frase do Sobre.
- Sobre PT e EN apontam para o case e dizem “Casa da Cultura”.

**Como testar:**

- `npm run build`, depois `npm run dev`: abrir home, `/projetos`, o case em PT e em EN, `/sobre` e `/en/sobre`.
- Passar o mouse no card; navegar até o case por teclado.
- `grep -i -E "capacita|curso|certificado"` no MDX novo e em `src/pages/sobre.astro`.

**Commit sugerido:** `feat(5.1): adiciona case gemeos digitais cal`

### Tarefa 5.2 — Case Contraverso [x]

- **Tipo:** autor+agente (decisões do autor registradas abaixo)
- **Bloqueada por:** nada
- **Docs obrigatórios:** `docs/context/02-content-model.md`, `docs/context/04-design-system.md`, `src/content/projects/descubraCerrado.mdx` (molde Design com peças); pasta do projeto (`C:\Users\Lucas\Unb - Design\Quinto Semestre\Programacao Visual`, só leitura)
- **Arquivos permitidos (novos):** `src/content/projects/contraverso.mdx`; imagens em `src/assets/img/Contraverso/`
- **Arquivos permitidos (editar):** `src/lib/technologies.ts` (só ferramentas novas), `ROADMAP.md`

> **PARAR — decisão do autor.** Não escrever o case enquanto **Decisão registrada** for `(pendente)`.

**O que se sabe:** sistema de identidade visual (SIV) da disciplina Programação Visual 2, UnB; grupo de Lucas, Malu, Maria Clara e Vinicius.

**Pergunta:**

1. Qual foi o seu papel no grupo?
2. A cor principal do projeto é `#662483`?
3. Como os nomes da equipe e o período devem aparecer na ficha?
4. `outcome` (opcional: sem ele, fica `pendente` e não aparece).

**Decisão registrada (autor):**

1. Papel: participou de todo o processo documentado, da escolha do nome e dos pilares em diante. Na parte final, refinou a marca e montou o manual da marca.
2. Cor principal: `#662483` é a cor `main`.
3. Ficha: nomes completos dos integrantes e o nome da professora, como estão nos arquivos do projeto (relatório final e cronograma da disciplina: Malu Clauzet de Oliveira, Maria Clara de Azevedo Lisboa, Vinicius Deleon Neri de Castro; Profa. Ana Mansur). Período: este semestre, com as datas do cronograma (2026.2, 10/08 a 14/12/2026).
4. `outcome`: o autor pediu um rascunho ao agente e aprovou o texto.
5. Depois do primeiro commit, o autor pediu um botão para baixar o manual da marca no fim do case: seção “Manual da Marca” (`section_titles.how_to_run`) e o PDF em `public/Contraverso/`, numa cópia mais leve para a web (fotos recomprimidas, vetores intactos).
6. Antes do merge, o autor pediu a tipologia fotográfica no case (ponto destacado pela professora): virou uma decisão de design, e as páginas 29 a 32 do manual entraram na galeria.
7. Depois do merge, o autor pôs o case em 2º na lista: `order: 2`, depois do CAL e antes do Kinetic; os outros descem um.

**Fazer:**

1. Com as respostas gravadas, criar o MDX no molde **Design** (D10), sem Protótipo Interativo; as telas viram peças (`section_titles.images`, como “Telas e Peças” no Cerrado).
2. Ficha, `design_system` (cor `main` da resposta 2), galeria das peças com legenda, capa de marca e capa de hover no molde da fase.

**Fora de escopo:** agrupamento ou filtro “design gráfico”; versão EN; outros cases.

**Critérios de aceite:**

- Decisão registrada ≠ `(pendente)` antes de qualquer arquivo novo.
- `npm run build` passa; case abre em PT e em EN (aviso 4.3); card na home e em `/projetos` com a cor `main`.
- Ficha e texto só com fatos confirmados.

**Como testar:**

- `npm run build`; abrir o case, o card e o hover.

**Commit sugerido:** `feat(5.2): adiciona case contraverso`

### Tarefa 5.3 — Case EcoTrack Wert [x]

- **Tipo:** autor+agente (decisões do autor registradas abaixo)
- **Bloqueada por:** nada
- **Docs obrigatórios:** `docs/context/02-content-model.md`, `docs/context/04-design-system.md`, `src/content/projects/kineticFitnessApp.mdx` (molde Design + bloco técnico); pasta do projeto (`C:\Users\Lucas\Programas\EcoTrack`, só leitura)
- **Arquivos permitidos (novos):** `src/content/projects/ecoTrack.mdx`; imagens em `src/assets/img/EcoTrack/`
- **Arquivos permitidos (editar):** `src/lib/technologies.ts` (só ferramentas novas), `ROADMAP.md`

> **PARAR — decisão do autor.** Não escrever o case enquanto **Decisão registrada** for `(pendente)`.

**O que se sabe:** Projeto Integrador II, CEUB; equipe de 4; Lucas como Scrum Master e no code review; repositório interno da organização CAMPUSCEUB; sistema no ar com login.

**Pergunta:**

1. Pode citar a Wert e o Banco do Brasil publicamente?
2. Como descrever o seu papel (Scrum Master, code review, o que mais)?
3. Quais telas podem aparecer (sem dado real de cliente) e o link do sistema entra como `live_url`?
4. `outcome` (opcional: sem ele, fica `pendente` e não aparece).

**Decisão registrada (autor):**

1. Citar a empresa: sim. O projeto foi descontinuado, a Wert não vai usar o sistema, e o autor não vê problema em citar que foi desenvolvido para ela. Banco do Brasil: não citar. O case diz “agências bancárias” e nenhuma tela publicada mostra o nome ou a marca do banco.
2. Papel: Scrum Master e code reviewer; desenhou todas as telas finais, que existem no Figma, e fez a implantação com Docker e HTTPS.
3. Telas: todas podem entrar. O link do sistema não entra (`live_url` vazio): era só demonstração e a hospedagem vai expirar. `repo_url: ""` (repositório interno).
4. `outcome`: o autor pediu um rascunho ao agente e aprovou o texto.
5. Depois do primeiro commit, o autor recusou a capa verde: capa de marca e capa de hover com fundo petróleo `#0D3538` e a marca nas cores originais (comparada com a vazada, toda branca). A cor `main` segue `#45B892`.
6. Ficha: Artur Feitoza, Davi Oliveira Maia, Eduardo Martins e Profa. Adriana Falcomer Pontes; período de agosto a dezembro de 2026. Frase de encerramento aprovada: concluído, publicado só para demonstração, descontinuado e fora de uso.

O case não pode sugerir que o sistema está em uso nem que teve impacto na empresa.

**Fazer:**

1. Com as respostas gravadas, criar o MDX no molde **Design + bloco técnico** (D10), com o que a resposta 1 permitir citar.
2. `repo_url: ""` (repositório interno, sem link para o código).
3. Ficha, `design_system`, galeria com legenda, capa de marca e capa de hover no molde da fase.

**Fora de escopo:** link para o código; o fluxo de trabalho com IA deste projeto; dados reais do sistema; versão EN; outros cases.

**Critérios de aceite:**

- Decisão registrada ≠ `(pendente)` antes de qualquer arquivo novo.
- `npm run build` passa; case abre em PT e em EN (aviso 4.3).
- Sem botão GitHub; sem nome de empresa que a resposta 1 não liberou; telas sem dado real.

**Como testar:**

- `npm run build`; abrir o case; procurar no MDX os nomes da resposta 1.

**Commit sugerido:** `feat(5.3): adiciona case ecotrack`

### Tarefa 5.4 — Case Livro Adriana Varejão [x]

- **Tipo:** autor+agente
- **Bloqueada por:** nada. O bloqueio “livro impresso e fotografado” não vale mais: o case usa mockups (decisão 1)
- **Docs obrigatórios:** `docs/context/02-content-model.md`, `docs/context/04-design-system.md`, `src/content/projects/descubraCerrado.mdx` (molde Design com peças); pasta do projeto (`C:\Users\Lucas\Unb - Design\Quinto Semestre\Analise Grafica II`, só leitura)
- **Arquivos permitidos (novos):** `src/content/projects/livroAdrianaVarejao.mdx`; imagens em `src/assets/img/LivroVarejao/`
- **Arquivos permitidos (editar):** `src/lib/technologies.ts` (só ferramentas novas), `ROADMAP.md`

> **PARAR — decisão do autor.** Não escrever o case enquanto o livro não estiver impresso, o memorial não existir e **Decisão registrada** for `(pendente)`.

**O que se sabe:** diagramação de livro na disciplina Análise Gráfica 2, UnB; grupo de 4; capa feita pela Malu.

**Pergunta:**

1. O livro já foi impresso? Quais fotos dele entram?
2. Onde está o memorial?
3. Qual foi o seu papel no grupo (e como creditar a capa da Malu)?
4. Como creditar as obras da Adriana Varejão que aparecem nas fotos e páginas?
5. `outcome` (opcional: sem ele, fica `pendente` e não aparece).

**Decisão registrada (autor):**

1. O livro foi impresso, mas saiu com erros de impressão. Por isso as imagens do case são **mockups** feitos a partir dos PDFs finais (`MioloAdrianaVarejao.pdf` e `CapaAdrianaVarejao.pdf`), não fotos do impresso. As fotos de `fotos-impresso/` não entram.
2. Memorial: os slides da entrega final (`SlidesAdrianaVarejao.pdf`) substituíram o memorial; o texto do case sai deles e da leitura do livro em `entregas/`.
3. Papel: refinou a diagramação, montou o grid, desenvolveu o sumário e a lógica dos dois momentos. O case diz só o que o autor fez, sem destacar quem fez a capa. Ficha: Malu Clauzet de Oliveira, Maria Clara de Azevedo Lisboa e Vinicius Deleon Neri de Castro; Profa. Ana Mansur; período 2026.2.
4. Crédito das obras: legenda com obra, ano e “© Adriana Varejão”; no fim do texto, uma frase geral (obras de Adriana Varejão, reproduzidas no livro só para fins acadêmicos; dados do site da artista, do Instituto Inhotim e da Galeria Gagosian). As fotos da artista ficam, com “autoria não identificada”. A capa usa detalhes de *Celacanto provoca maremoto* (confirmado pelo autor).
5. `outcome`: fala do trabalho de diagramação no contexto da taça de cristal e da taça de cobre (funcionalidade × expressão) e de o livro ser uma exposição de bolso da artista; rascunho do agente, aprovado pelo autor. O autor confirmou os grampos no mockup e que a quarta capa também usa detalhes de *Celacanto provoca maremoto*.
6. Imagens: capa fechada, capa aberta e os spreads 2–3, 6–7, 8–9, 10–11, 14–15, 16–17 e 18–19; as aberturas ficam fora da galeria. Cor `main` = azul `#153C62`; vinho `#63151D` como segunda cor.
7. Depois do primeiro commit, o autor pediu o livro completo na galeria (folha de rosto, abertura 2 e colofão entraram), o case em 3º na lista (`order: 3`, depois do Contraverso e antes do Kinetic; os outros descem um) e o Affinity com ícone junto do Figma. O Affinity não está no Simple Icons: o ícone foi traçado do ícone do app enviado pelo autor e mapeado em `src/lib/technologies.ts`.

**Fazer:**

1. Com as respostas gravadas, criar o MDX no molde **Design** (D10), sem Protótipo Interativo; as telas viram mockups das páginas do livro (`section_titles.images`).
2. Texto a partir do memorial, sem inventar decisão de diagramação.
3. Crédito das obras da artista e da capa como a resposta 3–4 mandar, nas legendas e no texto.
4. Ficha, `design_system`, capa de marca e capa de hover no molde da fase.

**Fora de escopo:** reproduzir obras da artista sem o crédito da resposta 4; agrupamento “editorial”; versão EN; outros cases.

**Critérios de aceite:**

- Decisão registrada ≠ `(pendente)` antes de qualquer arquivo novo.
- `npm run build` passa; case abre em PT e em EN (aviso 4.3).
- Toda imagem com obra da artista tem o crédito; a capa credita a Malu.

**Como testar:**

- `npm run build`; abrir o case e conferir as legendas da galeria.

**Commit sugerido:** `feat(5.4): adiciona case livro adriana varejao`

---

## Fase 6 — Cases em inglês

**Objetivo:** dar a cada case uma versão em inglês em `/en/projetos/<slug>`, no lugar do fallback da 4.3, um case por tarefa. Primeiro os principais (Gêmeos Digitais CAL, Contraverso, Livro Adriana Varejão, Kinetic); depois o resto, na ordem do site. A 6.1 monta a estrutura junto com o CAL.
**Pronto quando:** 6.1–6.8 aceitas, com o inglês de cada case revisado pelo autor. A fase pode ficar aberta depois da primeira leva (6.1–6.4): 6.5–6.8 não têm pressa.
**Depende de:** Fase 5

Regras para todas as tarefas desta fase:

- Formato e regras de tradução: `docs/context/02-content-model.md`, seção “Idioma dos cases”. Um arquivo `src/content/projects/en/<slug>.mdx` por case, só com texto; imagens, `order`, cores e links ficam no MDX PT.
- **Não editar o MDX PT** (`src/content/projects/*.mdx`) nem imagens. Erro no PT: avisar o autor no PR, não corrigir na tarefa.
- Traduzir só o que o PT diz: sem frase, número ou reflexão nova. `outcome`, ficha e créditos dizem o mesmo que no PT.
- Título: nome próprio fica igual (Contraverso, Kinetic, JetPack Guy, EcoTrack Wert); título descritivo é traduzido. O agente propõe o título EN e o autor aprova na revisão. A tarefa registra o título aprovado. Slug e URL não mudam.
- Créditos de obras, nomes do design system, `title` de iframe e botões: regras do `02`.
- Ficha EN coerente com o `summaryEn` do currículo (`src/pages/curriculo.astro`): o case pode ter mais detalhe, mas não pode contradizê-lo.
- Case que está no currículo (os 3 primeiros da lista) com título EN diferente do PT: rodar `npm run cv:pdf` e commitar `public/Resume/CurriculoEN.pdf`, `Resume/CurriculoEN.pdf` (e o PT, se o script o regravar) e `scripts/cv-pdf-stamp.json`, senão o build falha.
- **Revisão do autor:** o agente abre o PR com uma tabela PT | EN no corpo (título, `short_desc`, `outcome`, ficha, títulos de seção, legendas, nomes do design system e o corpo, seção por seção). O autor revisa o inglês no preview da Vercel. Pedido de ajuste: novo commit no mesmo PR. O `[x]` da tarefa entra no último commit do PR, **só depois de o autor dizer na conversa que aprovou o inglês**. O agente nunca marca a revisão como feita.
- Uma tarefa = um case. Não traduzir o case seguinte na mesma conversa.

### Tarefa 6.1 — Estrutura do case EN + Gêmeos Digitais CAL [ ]

- **Tipo:** agente + revisão do autor
- **Bloqueada por:** nada
- **Docs obrigatórios:** `AGENTS.md`, `docs/context/02-content-model.md` (“Idioma dos cases”), `docs/context/06-roadmap-briefing.md`, `src/content.config.ts`, `src/pages/projetos/[slug].astro`, `src/i18n/ui.ts`, `src/pages/curriculo.astro`, `scripts/cv-pdf-stamp.mjs`
- **Arquivos permitidos (novos):** `src/content/projects/en/gemeosDigitaisCAL.mdx`; um helper em `src/lib/` (ex.: `src/lib/project-locale.ts`)
- **Arquivos permitidos (editar):** `src/content.config.ts`, `src/lib/projects.ts`, `src/pages/projetos/[slug].astro`, `src/pages/en/projetos/[slug].astro`, `src/pages/index.astro`, `src/pages/projetos.astro`, `src/pages/404.astro` (só se precisar do filtro), `src/components/ProjectCard.astro`, `ProjectRow.astro`, `CaseSummary.astro`, `DesignSystem.astro`, `Gallery.astro` (só o `lang`), `src/i18n/ui.ts`, `src/pages/curriculo.astro` (só o título EN), `scripts/cv-pdf-stamp.mjs`, PDFs do currículo e `scripts/cv-pdf-stamp.json` (se o título mudar), `docs/context/02-content-model.md` (só se a implementação mudar um detalhe do formato), `ROADMAP.md`

**Decisão registrada (autor):**

1. Formato: collection de tradução `projectsEn` em `src/content/projects/en/<slug>.mdx`, só com texto (campos no `02`).
2. Principais, nesta ordem: Gêmeos Digitais CAL, Contraverso, Livro Adriana Varejão, Kinetic.
3. Títulos descritivos são traduzidos; nomes próprios ficam. O currículo EN mostra o título EN.
4. Título EN do CAL: `(pendente)` — o agente propõe, o autor aprova na revisão.

**Fazer:**

1. `src/content.config.ts`: o loader do `projects` passa a `*.mdx` (só a pasta raiz); nova collection `projectsEn` (loader em `./src/content/projects/en`) com o schema de texto do `02`.
2. Helper que, para um case e um locale, devolve o texto EN quando existe e o PT quando não existe, mais a língua do conteúdo (`undefined` com EN; `pt-BR` no fallback). As legendas entram pelo `src`; os nomes de cor e os papéis de fonte, pelo hex e pela família. O build falha, com o nome do arquivo, se um EN tiver slug, `src`, hex ou família sem par no PT, ou se faltar legenda EN para uma imagem do PT.
3. A página do case usa o helper: sem aviso da 4.3 e sem `lang="pt-BR"` quando há EN; título, descrição e Open Graph em EN; o “próximo projeto” em EN quando o próximo tiver EN. Os componentes recebem a língua do conteúdo por case, não mais só pelo locale (`t.contentLang`).
4. Home e `/projetos` (PT e EN): o card usa o texto EN do case em `/en/`, e o PT com `lang="pt-BR"` no resto. Nenhum card duplicado.
5. Currículo EN: o título do case vem do EN quando existe. `scripts/cv-pdf-stamp.mjs` passa a incluir os MDX de `src/content/projects/en/` (mesmos campos: `title`, `slug`, `order`, `summary`).
6. Traduzir o CAL em `src/content/projects/en/gemeosDigitaisCAL.mdx`: título (propor), `short_desc`, `outcome` (se o PT tiver), ficha, títulos de seção, legenda de todas as imagens, nomes do design system e o corpo inteiro.
7. Depois do título aprovado: `npm run cv:pdf` (o CAL está no currículo) e commitar os PDFs e o carimbo.
8. PR com a tabela PT | EN (regras da fase).

**Fora de escopo:** traduzir outro case; mudar o fallback da 4.3 para os cases sem EN; mexer no MDX PT, em imagens ou no `summaryEn` do currículo; sitemap e `hreflang` (já cobrem as duas línguas); ES.

**Critérios de aceite:**

- `npm run build` passa, sem `CV_PDF_STALE_OK`.
- `/en/projetos/gemeosDigitaisCAL`: sem o aviso “only available in Portuguese”, `<html lang="en">` e nenhum `lang="pt-BR"` no conteúdo do case; `<title>` e `og:description` em inglês; ficha, legendas, `alt` e design system em inglês.
- `/en/projetos/kineticFitnessApp` (sem EN) igual a antes: aviso da 4.3 e texto PT com `lang="pt-BR"`.
- `/projetos/gemeosDigitaisCAL` (PT) sem mudança visível.
- `/en` e `/en/projetos`: card do CAL em inglês, os outros em PT com `lang="pt-BR"`; `/projetos` e `/en/projetos` com os mesmos 8 cases, sem duplicata; sitemap com as mesmas URLs de antes.
- Teste negativo: tirar uma imagem da galeria EN faz o build falhar com o nome do arquivo (desfazer depois).
- `/en/curriculo` mostra o título EN aprovado do CAL; o PDF EN bate com a página.
- O autor aprovou o inglês na conversa (o agente não marca sozinho). Título aprovado registrado no item 4 da Decisão.

**Como testar:**

- `npm run build`; em `dist/`, procurar `lang="pt-BR"` e “only available in Portuguese” no HTML do CAL EN (nenhum) e do Kinetic EN (os dois).
- `npm run dev`: abrir o CAL em PT e EN, `/en`, `/en/projetos`, `/en/curriculo`; navegar pela galeria EN e conferir o `alt` das imagens.
- Contar as entradas de case em `dist/sitemap.xml` antes e depois (16).

**Commit sugerido:** `feat(6.1): adiciona estrutura de case em ingles e traduz o cal`

### Tarefa 6.2 — Case Contraverso em inglês [ ]

- **Tipo:** agente + revisão do autor
- **Bloqueada por:** 6.1
- **Docs obrigatórios:** `docs/context/02-content-model.md` (“Idioma dos cases”), `src/content/projects/contraverso.mdx`, `src/content/projects/en/gemeosDigitaisCAL.mdx` (molde da 6.1)
- **Arquivos permitidos (novos):** `src/content/projects/en/contraverso.mdx`
- **Arquivos permitidos (editar):** `ROADMAP.md`

**Decisão registrada:** título fica “Contraverso” (nome próprio).

**Fazer:**

1. Traduzir o case inteiro no formato do `02`.
2. Botão do manual da marca: texto em inglês com “(in Portuguese)”; o PDF não muda.
3. PR com a tabela PT | EN.

**Fora de escopo:** traduzir o manual da marca; outros cases.

**Critérios de aceite:**

- `npm run build` passa; `/en/projetos/contraverso` sem aviso e sem `lang="pt-BR"` no conteúdo; legendas e `alt` em inglês.
- Nomes da equipe e da professora iguais ao PT.
- O autor aprovou o inglês na conversa.

**Como testar:**

- `npm run build`; abrir o case em EN e baixar o manual pelo botão.

**Commit sugerido:** `feat(6.2): traduz case contraverso para ingles`

### Tarefa 6.3 — Case Livro Adriana Varejão em inglês [ ]

- **Tipo:** agente + revisão do autor
- **Bloqueada por:** 6.1
- **Docs obrigatórios:** `docs/context/02-content-model.md` (“Idioma dos cases”), `src/content/projects/livroAdrianaVarejao.mdx`, decisão 5.4 (crédito das obras)
- **Arquivos permitidos (novos):** `src/content/projects/en/livroAdrianaVarejao.mdx`
- **Arquivos permitidos (editar):** PDFs do currículo e `scripts/cv-pdf-stamp.json` (o case está no currículo e o título é traduzido), `ROADMAP.md`

**Decisão registrada:** título descritivo, traduzido. Título EN: `(pendente)` — o agente propõe, o autor aprova.

**Fazer:**

1. Traduzir o case inteiro no formato do `02`.
2. Créditos (decisão 5.4): título da obra no original, em itálico; ano e “© Adriana Varejão” iguais; “autoria não identificada” → “photographer unknown”; a frase geral de crédito no fim do texto, traduzida.
3. Depois do título aprovado: `npm run cv:pdf` e commitar os PDFs e o carimbo.
4. PR com a tabela PT | EN.

**Fora de escopo:** traduzir títulos de obras; outros cases.

**Critérios de aceite:**

- `npm run build` passa; `/en/projetos/livroAdrianaVarejao` sem aviso e sem `lang="pt-BR"` no conteúdo.
- Toda legenda com obra da artista mantém título original, ano e “© Adriana Varejão”.
- `/en/curriculo` mostra o título EN aprovado.
- O autor aprovou o inglês na conversa.

**Como testar:**

- `npm run build`; conferir as legendas da galeria EN uma a uma contra as do PT.

**Commit sugerido:** `feat(6.3): traduz case livro adriana varejao para ingles`

### Tarefa 6.4 — Case Kinetic em inglês [ ]

- **Tipo:** agente + revisão do autor
- **Bloqueada por:** 6.1; a troca de capa do Kinetic em andamento precisa estar na `main` (conferir antes)
- **Docs obrigatórios:** `docs/context/02-content-model.md` (“Idioma dos cases”), `src/content/projects/kineticFitnessApp.mdx`
- **Arquivos permitidos (novos):** `src/content/projects/en/kineticFitnessApp.mdx`
- **Arquivos permitidos (editar):** `ROADMAP.md`

**Decisão registrada:** título fica “Kinetic — Fitness App” (nome próprio).

**Fazer:**

1. Traduzir o case inteiro no formato do `02`, com o `title` do iframe do Figma e o botão “Abrir em tela cheia no Figma” em inglês.
2. Seções `pendente` no PT continuam ausentes no EN.
3. PR com a tabela PT | EN.

**Fora de escopo:** escrever Processo ou Resultado que o PT não tem; outros cases.

**Critérios de aceite:**

- `npm run build` passa; `/en/projetos/kineticFitnessApp` sem aviso e sem `lang="pt-BR"` no conteúdo; protótipo do Figma abre.
- O autor aprovou o inglês na conversa.

**Como testar:**

- `npm run build`; abrir o case em EN e o protótipo.

**Commit sugerido:** `feat(6.4): traduz case kinetic para ingles`

### Tarefa 6.5 — Case Mapa Virtual do IdA em inglês [ ]

- **Tipo:** agente + revisão do autor
- **Bloqueada por:** 6.1
- **Docs obrigatórios:** `docs/context/02-content-model.md` (“Idioma dos cases”), `src/content/projects/mapaVirtualIdA.mdx`
- **Arquivos permitidos (novos):** `src/content/projects/en/mapaVirtualIdA.mdx`
- **Arquivos permitidos (editar):** `ROADMAP.md`

**Decisão registrada:** título descritivo, traduzido (“IdA” fica). Título EN: `(pendente)` — o agente propõe, o autor aprova.

**Fazer:** traduzir o case inteiro no formato do `02`, com iframe e botão do Figma em inglês; PR com a tabela PT | EN.

**Fora de escopo:** outros cases.

**Critérios de aceite:**

- `npm run build` passa; `/en/projetos/mapaVirtualIdA` sem aviso e sem `lang="pt-BR"` no conteúdo.
- O autor aprovou o inglês na conversa.

**Como testar:** `npm run build`; abrir o case em EN e o protótipo.

**Commit sugerido:** `feat(6.5): traduz case mapa virtual do ida para ingles`

### Tarefa 6.6 — Case Descubra Cerrado em inglês [ ]

- **Tipo:** agente + revisão do autor
- **Bloqueada por:** 6.1; a troca de capa do Descubra Cerrado em andamento precisa estar na `main` (conferir antes)
- **Docs obrigatórios:** `docs/context/02-content-model.md` (“Idioma dos cases”), `src/content/projects/descubraCerrado.mdx`
- **Arquivos permitidos (novos):** `src/content/projects/en/descubraCerrado.mdx`
- **Arquivos permitidos (editar):** `ROADMAP.md`

**Decisão registrada:** “Descubra Cerrado” é nome da marca do projeto ou título descritivo? `(pendente)` — perguntar ao autor antes de traduzir o título.

**Fazer:** traduzir o case inteiro no formato do `02`, com iframes e botão do Figma em inglês; PR com a tabela PT | EN.

**Fora de escopo:** traduzir textos dentro das imagens; outros cases.

**Critérios de aceite:**

- `npm run build` passa; `/en/projetos/descubraCerrado` sem aviso e sem `lang="pt-BR"` no conteúdo.
- O autor aprovou o inglês na conversa.

**Como testar:** `npm run build`; abrir o case em EN e os dois protótipos.

**Commit sugerido:** `feat(6.6): traduz case descubra cerrado para ingles`

### Tarefa 6.7 — Case JetPack Guy em inglês [ ]

- **Tipo:** agente + revisão do autor
- **Bloqueada por:** 6.1
- **Docs obrigatórios:** `docs/context/02-content-model.md` (“Idioma dos cases”), `src/content/projects/jetPackGuy.mdx`
- **Arquivos permitidos (novos):** `src/content/projects/en/jetPackGuy.mdx`
- **Arquivos permitidos (editar):** `ROADMAP.md`

**Decisão registrada:** título fica “JetPack Guy” (nome próprio).

**Fazer:** traduzir o case inteiro no formato do `02` (Como Executar com os comandos iguais); PR com a tabela PT | EN.

**Fora de escopo:** traduzir o jogo; outros cases.

**Critérios de aceite:**

- `npm run build` passa; `/en/projetos/jetPackGuy` sem aviso e sem `lang="pt-BR"` no conteúdo; botão “Jogar” em inglês continua carregando o jogo.
- O autor aprovou o inglês na conversa.

**Como testar:** `npm run build`; abrir o case em EN e jogar.

**Commit sugerido:** `feat(6.7): traduz case jetpack guy para ingles`

### Tarefa 6.8 — Case EcoTrack Wert em inglês [ ]

- **Tipo:** agente + revisão do autor
- **Bloqueada por:** 6.1
- **Docs obrigatórios:** `docs/context/02-content-model.md` (“Idioma dos cases”), `src/content/projects/ecoTrack.mdx`, decisão 5.3
- **Arquivos permitidos (novos):** `src/content/projects/en/ecoTrack.mdx`
- **Arquivos permitidos (editar):** `ROADMAP.md`

**Decisão registrada:** título fica “EcoTrack Wert” (nome próprio).

**Fazer:** traduzir o case inteiro no formato do `02`; manter as restrições da 5.3 (sem nome do banco: “bank branches”; não sugerir que o sistema está em uso); PR com a tabela PT | EN.

**Fora de escopo:** link do sistema ou do código; outros cases.

**Critérios de aceite:**

- `npm run build` passa; `/en/projetos/ecoTrack` sem aviso e sem `lang="pt-BR"` no conteúdo.
- Nenhuma menção ao Banco do Brasil; a frase de encerramento diz que o sistema foi descontinuado.
- O autor aprovou o inglês na conversa.

**Como testar:** `npm run build`; procurar “Banco do Brasil” e “BB” no MDX EN.

**Commit sugerido:** `feat(6.8): traduz case ecotrack para ingles`

---

## Case novo (depois da Fase 5)

Case novo entra como tarefa nova, no padrão da Fase 5 (decisões do autor, regras da Fase 5, um case por tarefa), com uma diferença (decisão do autor): **a versão EN é a última etapa da tarefa.**

- Depois que o autor aprovar o texto PT, o agente cria `src/content/projects/en/<slug>.mdx` no formato do `02`, no mesmo PR.
- O autor revisa o inglês antes do merge; o `[x]` só entra depois do sim dele (regras da Fase 6).
- Aceite da tarefa inclui `/en/projetos/<slug>` sem o aviso da 4.3.
- Exige a estrutura da 6.1: case novo antes da 6.1 aceita fica só em PT, e o EN entra numa tarefa da Fase 6.

---

## Fora do roadmap atual

Não executar até o autor pedir um novo briefing `06`:

- Playground na home; filtros por tecnologia; widget GitHub; animações GSAP; PWA (antiga Fase 3).
- Screenshots da Agência de Viagens; GIF/vídeo JetPack Guy; ícones SVG das redes.
- Terceiro idioma (ES do `main.js`).
- EmailJS com env na Vercel (mailto basta até o autor configurar).
- Agrupamento, filtro ou collection “design gráfico e editorial” (os cases dessas áreas entram soltos na Fase 5).
- Domínio custom pago; desligar GitHub Pages (o autor decide depois da 2.13).
