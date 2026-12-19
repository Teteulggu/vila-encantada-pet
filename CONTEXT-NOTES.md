# CONTEXT-NOTES — Preview site Vila Encantada Pet (React)

## Objetivo atual
Gerar o preview one-page do pet shop **Vila Encantada Pet Shop e Day Care**
(Santa Cruz do Sul/RS) a partir do pacote `design.md` + `spec.md` + `inf/`,
com testes Playwright, publicado num repo GitHub **via PR (nada direto na main)**
com link público de preview.

## Decisões tomadas (e porquê)
- **Stack:** Vite + React + prerender SSG (`vite build --ssr` + `scripts/prerender.mjs`).
  Motivo: usuário pediu React; spec §9.2 exige preço/FAQ no HTML sem depender de JS
  (crawler sem renderização) → React com HTML pré-renderizado no build.
- **Pré-render:** `npm run build` = `vite build` → `vite build --ssr src/entry-server.jsx --outDir dist-ssr`
  → `node scripts/prerender.mjs` injeta `renderToString(<App/>)` no `#root`.
- **`base: './'`** no `vite.config.js` pra funcionar em página de projeto do GitHub Pages.
- **Domínio:** não veio no prompt → canonical/OG/sitemap/robots/llms usam
  `https://teteulggu.github.io/vila-encantada-pet/` (trocar por `[DOMINIO]` real no fechamento).
- **Preços:** estimativa de mercado local, sempre "a partir de", tabela única em
  `src/dados.js` (spec §8). Confirmar com o dono.
- **Depoimentos/nota:** NÃO existem reais em `inf/cases.md` → seção virou **"Quem já está na Vila"**
  com 3 fatos públicos datados (5.269 seguidores dez/2026, 2 anos, "livre de baias e gaiolas").
  **Nunca** usar nota 5 / 114 avaliações no site nem no schema (não confirmado no Google Business).
- **Vacinas:** spec §4 manda checklist V8/V10, antirrábica, tosse dos canis com "confirmar com o negócio"
  → FAQ diz os 3 + "confirme no WhatsApp". Marcar pra validar com o cliente.
- **"Leva e traz" e "formas de pagamento":** não encontrados em `inf/` → resposta honesta
  combinando no WhatsApp, sem inventar serviço.
- **JSON-LD:** `@type: "LocalBusiness"` (não existe `PetCare` em schema.org; `PetStore` é varejo).
  5 blocos `Service` com `offers.price` = menor preço ("a partir de") e `FAQPage` espelhando o FAQ.
  Sem `AggregateRating`.
- **WhatsApp verde:** texto branco não passa em AA nesse verde → botão usa `--ink` escuro.
- **Horários:** seg–sex 8h30–12h e 13h30–18h, sáb 8h–12h (ficha do Google, dez/2026), dom fechado.
- **Logo (2026-12-18):** geração de imagem por IA indisponível (`Invalid credential`) → selo desenhado
  em Pillow (`tools/gerar-logo.py`, paleta do design.md) → `public/img/logo-128/256.webp` no header.
  **Trocar pela logo oficial** quando o cliente mandar.
- **Mapa:** iframe Google Maps `output=embed` com `q=` nas coordenadas de `CLIENTE.geo` (pin exato),
  `loading="lazy"`, título p/ axe; vem antes do endereço em `.local-info`.
- **Eyebrow removido** do hero (pedido do usuário).
- **Rodada de polish (2026-12-18):** bastidor fora (sem "preview/fechamento/liberar/foto de
  referência/validação do cliente" visível; footer só © 2026 nome); zero travessão "—" em texto
  visível (só comentários); card padrão = **porte P** (mostra R$ 70 = "a partir de R$ 70" do
  hero/FAQ; botão do hero também P); suavizados: vacinas do FAQ sem lista inventada ("vacinas em
  dia obrigatórias, lista certinha no WhatsApp"), domingo "Sem atendimento", "área tranquila"
  no lugar de climatizado, "Pernoite na Vila" e "fotos e vídeos durante a estadia" no lugar de
  monitorado/todo dia; "Um dia na creche" sem "(exemplo de rotina)".
- **Testes:** 21/21 (novo teste de regressão: sem travessão/bastidor, card = preço do "a partir de").
- **`tools/verify-wa.mjs`:** confere 1 a 1 os 10 botões wa.me (número 5551991438709 + mensagem)
  e o tel: do rodapé ((51) 99143-8709).

## Arquivos-chave
- `index.html` — template Vite: head com title/meta/OG/canonical + JSON-LD (LocalBusiness,
  5 Service, FAQPage) + script inline que adiciona classe `js`.
- `src/dados.js` — fonte única: CLIENTE, SERVICOS (preços/dur/msg/fotos), FAQ, PASSOS,
  FAIXA_DIA, DIFERENCIAIS, GALERIA, PROVA, HORARIOS, helpers `brl`/`fmtDur`.
- `src/App.jsx` — todas as seções (header, hero, cards com chip P/M/G, day care,
  diferenciais, galeria, prova, FAQ `<details>`, local, CTA, rodapé, flutuante).
- `src/styles.css` — design system do `design.md` (tokens creme/amixa/framboesa/manteiga/água).
- `src/entry-server.jsx` + `scripts/prerender.mjs` — SSG.
- `public/` — img WebP (gerados por `tools/gerar-imagens.py`), robots/llms/sitemap **já preenchidos**,
  favicon.svg, apple-touch-icon.
- `tests/site.spec.js` + `playwright.config.js` — checklist §11, SEO/schema, axe AA, sem-JS, reduced-motion.
- `design.md`, `spec.md` — lei visual e especificação (não mexer).

## Estado (2026-12-18) — TUDO CONCLUÍDO
- `npm run build` ok (Vite + SSR + prerender); `npx playwright test` → **20/20 verdes** a 360px.
- Screenshots em `test-results/` (mobile topo/servicos/daycare/faq/inteiro + desktop).
- Repo: `https://github.com/Teteulggu/vila-encantada-pet` — main só tem commit bootstrap vazio;
  conteúdo todo na branch `site` → **PR #1 aberto aguardando aprovação**:
  `https://github.com/Teteulggu/vila-encantada-pet/pull/1`
- Preview no ar: **`https://teteulggu.github.io/vila-encantada-pet/`** (HTTP 200, HTML pré-renderizado;
  robots/llms/sitemap/img 200; canonical = URL ao vivo; 10 links wa.me no HTML).
- Deploy: workflow `.github/workflows/deploy.yml` (Pages `build_type=workflow`), dispara em push em
  `site`/`main`. **Armadilha resolvida:** o environment `github-pages` só aceitava a branch `main`
  (protection rule) → adicionada policy da branch `site`
  (`POST .../environments/github-pages/deployment-branch-policies -f name=site -f type=branch`).

## Pendências / próximos passos
1. Aprovar o PR #1 (merge na main só pelo usuário).
2. Trocar o domínio (canonical/OG/sitemap/robots/llms) quando o cliente tiver domínio próprio.
3. Validar com o cliente: preços ("a partir de"), vacinas no FAQ, nota Google, leva-e-traz,
   formas de pagamento, fotos/logotipo oficiais.

## Comandos de verificação
- Build: `npm run build`
- Testes: `npx playwright test` (sobe preview em :4173 e roda a 360px)
- Dev: `npm run dev`
- Regenerar imagens: `python tools/gerar-imagens.py`

## Cuidados
- Não commitar `node_modules/`, `dist/`, `dist-ssr/` (já no `.gitignore`).
- Não inventar: preço fechado, nota Google, depoimento, leva-e-traz, forms de pagamento.
- Toda alteração após o primeiro push vai por **PR**, esperando aprovação do usuário.
