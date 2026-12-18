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

## Pendências / próximos passos
1. Aguardar `npm install` + `npx playwright install chromium` (shell de background).
2. `npm run build` → corrigir erros de build/hidratação.
3. `npx playwright test` → zerar falhas (axe pode apontar contraste; chip/foco; FAQ onToggle).
4. Screenshot de verificação (ícone WhatsApp, layout 360px) — preciso olhar a imagem.
5. `git init` → repo GitHub `vila-encantada-pet` (owner Teteulggu) → branch `site` →
   **PR pra main** (aguardar aprovação do usuário) → GitHub Pages a partir da branch `site`
   → link `https://teteulggu.github.io/vila-encantada-pet/`.
6. Relatório: checklist §11 + o que ficou "a confirmar com o cliente".

## Comandos de verificação
- Build: `npm run build`
- Testes: `npx playwright test` (sobe preview em :4173 e roda a 360px)
- Dev: `npm run dev`
- Regenerar imagens: `python tools/gerar-imagens.py`

## Cuidados
- Não commitar `node_modules/`, `dist/`, `dist-ssr/` (já no `.gitignore`).
- Não inventar: preço fechado, nota Google, depoimento, leva-e-traz, forms de pagamento.
- Toda alteração após o primeiro push vai por **PR**, esperando aprovação do usuário.
