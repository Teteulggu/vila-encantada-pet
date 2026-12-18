# Spec de desenvolvimento — Preview de site para pet shop

> One-page mobile-first para pet shop local (banho e tosa, day care/creche, hospedagem).
> Primeiro alvo: Vila Encantada Pet, Santa Cruz do Sul/RS. Visual definido em `design.md`.
> Conteúdo do cliente vem de `inf/` (empresa.md, cases.md, textos.md, pets/) — fonte da verdade;
> dado marcado como não encontrado lá não deve ser inventado na página.
> Consistente com `prompt-preview-site-petshop.md`.

usar react e html

## 1\. Objetivo

O tutor que chega pelo Instagram/Google vê serviços e preços em segundos e agenda
pelo WhatsApp sem precisar perguntar nada no direct. Para o dono do pet shop, o site
reduz perguntas repetidas e transforma visita em agendamento. Para a venda do preview,
o dono precisa se reconhecer na página (nome, cores, fotos, serviços) em 10 segundos.

**Não é objetivo:** e-commerce, área de login, blog, agendamento online com calendário,
pagamento no site. Tudo isso é conversa pós-venda.

## 2\. Público

* **Primário:** tutor de cachorro da cidade, no celular, vindo do Instagram do pet shop
ou de busca "banho e tosa perto de mim". Quer: preço, confiança, agendar rápido.
* **Secundário:** o dono do pet shop avaliando o preview ("isso parece o meu negócio?").
* Linguagem: pt-BR, calorosa e concreta, tratando o tutor por "você".

## 3\. Estrutura de seções (nesta ordem)

|#|Seção|Conteúdo|
|-|-|-|
|1|Header fixo|Nome/logo à esquerda, botão "Agendar" à direita; âncoras no desktop (Serviços, Day Care, Depoimentos, Local)|
|2|Hero|Foto real grande ou mosaico de 3, headline com benefício, subtítulo de 1 frase, botões "Agendar banho" + "Ver serviços e preços", linha de prova (★ Google, +X pets, bairro/cidade)|
|3|Serviços e preços|Cards: Banho, Banho + Tosa, Tosa higiênica, Day Care, Hospedagem. Cada um: foto/ícone, 3 itens incluídos, seletor de porte P/M/G, etiqueta "a partir de R$ X" + duração, botão "Agendar este". Selo "Mais pedido" no principal|
|4|Como funciona o day care|4 passos numerados: avaliação → adaptação → rotina de brincadeiras → relatório com fotos. Faixa "um dia na creche" com horários|
|5|Por que a gente|4 diferenciais com ícone e frase concreta (equipe treinada, foto durante o banho, produtos hipoalergênicos, ambiente climatizado/seguro)|
|6|Galeria|Fotos reais de pets atendidos com nome do pet; antes/depois se houver|
|7|Depoimentos|3 avaliações: estrelas, texto curto, nome do tutor + nome do pet|
|8|FAQ|Acordeão: precisa agendar? aceita cachorro grande? vacinas exigidas (checklist), duração do banho, leva e traz, formas de pagamento|
|9|Localização e horários|Endereço, mapa incorporado ou botão "Como chegar", tabela de horários, foto do ambiente|
|10|Rodapé|Nome, endereço, telefone, Instagram, horários resumidos, crédito discreto|
|—|Botão flutuante|"Agendar no WhatsApp" fixo, visível o tempo todo no mobile|

## 4\. Conteúdo por seção (regras)

* Headline do hero: benefício + nome, máx. \~10 palavras. Ex.: "\[Nome]: banho, tosa e
creche com carinho de verdade".
* Preço sempre visível e sempre "a partir de" (nunca preço fechado inventado, nunca "consultar").
* Frases concretas, zero genérico: "Você recebe foto do seu pet durante o banho",
"Relatório do dia na creche com fotos e vídeos".
* Depoimento só real (Google/Instagram do negócio) ou claramente substituível no preview;
nunca inventar avaliação com nome de pessoa real.
* Vacinas exigidas como checklist curto (V8/V10, antirrábica, tosse dos canis — confirmar com o negócio).

## 5\. Funcionalidades

### 5.1 Agendamento via WhatsApp (principal)

* Todo botão de agendar abre `https://wa.me/\[NUMERO]?text=\[mensagem url-encoded]`.
* Mensagem diferente por serviço e porte selecionado. Ex.:

  * Banho: "Oi! Quero agendar banho pro meu cachorro (porte M). Quais horários vocês têm?"
  * Day care: "Oi! Quero saber sobre a creche pro meu cachorro (porte P). Como funciona a avaliação?"
  * Hospedagem: "Oi! Quero hospedagem pro meu cachorro (porte G) de \[data] a \[data]. Tem vaga?"
* Botão flutuante usa mensagem genérica: "Oi! Vim pelo site e quero agendar um horário pro meu pet."
* Número em formato internacional só dígitos (55 + DDD + número), configurável por cliente.

### 5.2 Seletor de porte

* Chips P / M / G em cada card de serviço; trocar atualiza preço e duração exibidos
e a mensagem do botão "Agendar este" daquele card.
* Padrão inicial: M. Seleção independente por card.
* Preços vêm de uma tabela de dados única (ver §8), nunca hardcoded espalhado no HTML.

### 5.3 Navegação e movimento

* Rolagem suave nas âncoras com `scroll-margin-top` (header fixo não cobre títulos).
* Animação de entrada leve por seção, respeitando `prefers-reduced-motion`.
* FAQ acordeão: um item aberto por vez, `aria-expanded`, teclado ok.

### 5.4 Fora de escopo

Login, carrinho, calendário de agendamento, pagamento, blog, área do cliente, chat próprio.

## 6\. Responsivo

* Mobile-first: layout desenhado para 360–430px primeiro; a maioria vem do Instagram.
* Breakpoints: ≤640px 1 coluna; 641–1024px cards em 2 colunas; >1024px container 1120px, cards em 3.
* Botão flutuante não pode cobrir preço, FAQ aberto nem rodapé (safe-area + espaçamento final).
* Toque mínimo 44px em botões, chips e FAQ. Nada de hover como única forma de ver informação.

## 7\. Performance

* Meta: abrir rápido no 4G — página leve, sem vídeo pesado no hero, sem biblioteca gigante.
* Imagens otimizadas (WebP, tamanhos responsivos `srcset`, `loading="lazy"` fora do hero,
hero com prioridade). Fontes Google com `display=swap`, só pesos usados.
* Sem framework pesado por padrão: HTML/CSS/JS enxuto ou gerador estático. Se usar
construtor com IA (Lovable/v0/Bolt), conferir peso final e remover o que não usa.
* Mapa: preferir botão "Como chegar" ou iframe com lazy-load (iframe de mapa é pesado).

## 8\. Dados variáveis por cliente (trocar sem mexer no layout)

Um único bloco de configuração/dados alimenta a página inteira:

```js
const CLIENTE = {
  nome: "Vila Encantada Pet",
  cidade: "Santa Cruz do Sul/RS",
  bairro: "\[bairro]",
  whatsapp: "55\[DDD]\[NUMERO]",        // só dígitos
  instagram: "@vilaencantada.pet",
  endereco: "\[endereço completo]",
  horarios: { segSex: "8h–18h", sab: "8h–16h", dom: "fechado" },
  notaGoogle: 4.9, totalAvaliacoes: 0, petsAtendidos: 0,
  cores: { primaria: "#C2255C", apoio: "#2EC4B6" },  // --berry / --aqua do design.md
  servicos: \[
    { id: "banho", nome: "Banho", inclui: \["Banho com shampoo neutro", "Secagem e escovação", "Foto pro tutor"],
      precos: { P: 0, M: 0, G: 0 }, duracaoMin: { P: 60, M: 90, G: 120 }, destaque: true },
    { id: "banho-tosa", nome: "Banho + Tosa", inclui: \["Tudo do banho", "Tosa na máquina ou tesoura", "Corte de unhas"],
      precos: { P: 0, M: 0, G: 0 }, duracaoMin: { P: 90, M: 120, G: 150 } },
    { id: "tosa-higienica", nome: "Tosa higiênica", inclui: \["Patinhas e barriga", "Região íntima", "Limpeza de ouvidos"],
      precos: { P: 0, M: 0, G: 0 }, duracaoMin: { P: 30, M: 40, G: 50 } },
    { id: "daycare", nome: "Day Care (creche)", inclui: \["Brincadeiras supervisionadas", "Descanso em ambiente climatizado", "Relatório com fotos"],
      precos: { P: 0, M: 0, G: 0 }, duracaoMin: null },
    { id: "hospedagem", nome: "Hospedagem", inclui: \["Pernoite monitorado", "Rotina de creche inclusa", "Foto e vídeo todo dia"],
      precos: { P: 0, M: 0, G: 0 }, duracaoMin: null },
  ],
  depoimentos: \[ /\* { texto, tutor, pet, estrelas } — só reais \*/ ],
  fotos: \[ /\* { src, alt, nomePet } \*/ ],
};
```

Preço `0` = preencher antes de enviar o preview (estimado do mercado local é aceitável
no preview, sempre como "a partir de"; confirmar com o dono no fechamento).

## 9\. SEO + AEO + GEO (completo — ranquear no Google e ser citado por IA)

> Meta: aparecer em 1º nas buscas locais ("banho e tosa em \[Cidade]", "creche para
> cachorro \[Bairro]") e ser a resposta citada por buscadores de IA (ChatGPT, Gemini,
> Perplexity, AI Overviews). Nenhuma técnica garante 1º lugar sozinha: o pacote abaixo
> é o conjunto que dá a melhor chance — conteúdo claro, dados estruturados, velocidade
> e presença local consistente. Arquivos prontos em `public/` (robots.txt, llms.txt, sitemap.xml).

### 9.1 SEO técnico (head)

* `<html lang="pt-BR">`, charset UTF-8, viewport mobile.
* `<title>` único, ≤60 caracteres, serviço + cidade + marca:
`Banho, Tosa e Creche para Cães em \[Cidade] | \[Nome do Pet Shop]`
* Meta description 150–160 caracteres com serviço, bairro/cidade, preço "a partir de"
e CTA: ex. "Banho e tosa a partir de R$ \[X], day care e hospedagem em \[Bairro], \[Cidade].
Agende pelo WhatsApp e receba foto do seu pet durante o banho."
* Canonical absoluta `https://\[DOMINIO]/`, `meta robots: index, follow, max-image-preview:large`.
* Open Graph + Twitter Card: og:title, og:description, og:image 1200×630 (foto real do
hero), og:type=website, og:locale=pt\_BR, og:url. Preview bonito ao compartilhar.
* Favicon + apple-touch-icon com a marca; theme-color da cor primária.
* Um único H1; H2 por seção; H3 nos cards/perguntas; nunca pular nível por estética.
* URL limpa e estável; HTTPS obrigatório; sem conteúdo duplicado; 404 amigável.

### 9.2 Estrutura semântica HTML5 (pra buscador e IA entenderem)

* `<header>` (logo/nav), `<nav aria-label>`, `<main>`, uma `<section>` por bloco com
`id` e heading próprio, `<article>` nos cards/depoimentos, `<address>` no rodapé/local,
`<footer>`, `<figure>/<figcaption>` nas fotos com nome do pet, `<time>` nos horários.
* Listas reais (`<ul>`) pra serviços/inclusos; tabela ou lista de definição pra preços
por porte quando possível — preço em TEXTO no HTML, nunca só dentro de imagem/canvas.
* `alt` descritivo em toda foto: "Cachorro porte médio após banho e tosa no \[Nome], \[Cidade]"
(sem keyword stuffing). Link com texto descritivo ("Agendar banho pelo WhatsApp"),
nunca "clique aqui".
* Conteúdo principal renderizado no HTML (SSR/estático); nada de preço/FAQ só via JS
que crawler sem renderização não vê. Se usar construtor SPA, exigir prerender/SSG.

### 9.3 Dados estruturados schema.org (JSON-LD no head)

Incluir os três blocos, com dados reais do cliente (nunca inventar nota/avaliação):

1. **LocalBusiness** (subtipo `PetCare` quando aplicável; senão `LocalBusiness`):
name, description, url, telephone, priceRange "R$ \[min]–R$ \[max]", image/logo,
address (PostalAddress completo), geo (lat/long), openingHoursSpecification,
sameAs (Instagram, Google Business), areaServed (\[Cidade] e bairros).
2. **Service** por serviço (Banho, Banho+Tosa, Day Care, Hospedagem) com
`provider` apontando pro negócio e `offers` (priceCurrency BRL, price = menor
"a partir de", availability InStock) — preço do schema = preço visível na página.
3. **FAQPage** espelhando EXATAMENTE as perguntas/respostas visíveis do FAQ.
* AggregateRating/review SÓ com avaliações reais e verificáveis do negócio.
* Validar no Rich Results Test e no Schema Markup Validator antes de publicar.

### 9.4 SEO local (o que mais pesa pra pet shop)

* NAP consistente (Nome, Endereço, Telefone idênticos no site, Google Business,
Instagram e diretórios). WhatsApp = telefone principal em formato internacional.
* Cidade + bairro nas headings naturais: H1/H2 com "\[serviço] em \[Bairro], \[Cidade]"
sem repetir a frase em toda seção.
* Google Business Profile reivindicado e linkado (sameAs + botão "Como chegar"/
avaliações); pedir avaliação real pós-banho (fora do site, processo do dono).
* Mapa incorporado lazy ou link direto; endereço em texto + `<address>`.
* Página única forte primeiro; páginas por serviço/bairro só depois, com conteúdo
próprio (nunca duplicar a one-page trocando o bairro).

### 9.5 AEO — Answer Engine Optimization (resposta direta)

* FAQ com perguntas reais de busca como heading: "Quanto custa banho e tosa em
\[Cidade]?", "Precisa agendar?", "Quais vacinas a creche exige?", "Aceita cachorro grande?"
* Cada resposta começa com a resposta direta em 1 frase (≤40 palavras), depois detalha.
É esse primeiro trecho que vira featured snippet/resposta de voz.
* Bloco-resumo citável no topo das seções: serviço + preço a partir de + duração +
cidade numa frase só. Listas numeradas nos passos do day care; tabela de preços
por porte em texto.
* Linguagem de pergunta e resposta natural em pt-BR, sem juridiquês nem marketing vazio.

### 9.6 GEO — Generative Engine Optimization (ser citado por IA)

* Fatos claros e verificáveis em texto: serviços, preços por porte, horários,
endereço, vacinas exigidas, diferenciais concretos. IA cita quem é fácil de extrair.
* `public/llms.txt` na raiz do domínio: markdown curto descrevendo negócio, serviços,
preços, área atendida e contato (modelo pronto neste pacote; atualizar a cada
mudança de preço/horário).
* `robots.txt` liberando crawlers de busca E de IA nominalmente (GPTBot, OAI-SearchBot,
ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended,
Applebot-Extended, CCBot) — modelo em `public/robots.txt`. Bloquear IA = sumir das respostas.
* Autoridade/entidade: nome consistente em todo lugar, sameAs pras redes oficiais,
depoimentos reais com nome, fotos reais (não stock genérico).
* Conteúdo atualizado: data/preço/horário errados derrubam citação e confiança.

### 9.7 Sitemap e indexação

* `public/sitemap.xml` na raiz com a URL canônica (e futuras páginas), lastmod real.
* Enviar sitemap no Google Search Console e Bing Webmaster; conferir cobertura.
* robots.txt apontando `Sitemap: https://\[DOMINIO]/sitemap.xml`.

### 9.8 Performance / Core Web Vitals (ranking + conversão)

* Metas: LCP ≤2,5s, INP ≤200ms, CLS ≤0,1 no mobile 4G.
* Hero otimizado (WebP/AVIF, srcset, fetchpriority=high, dimensões fixas);
lazy-load no resto; fontes com display=swap e preload da principal.
* JS mínimo; mapa/iframe só sob demanda; sem vídeo pesado no hero; CSS crítico inline
se o construtor permitir. Testar no PageSpeed Insights antes de entregar.

## 10\. Acessibilidade

* Contraste AA conforme `design.md`; foco visível; `alt` descritivo; acordeão e chips
operáveis por teclado; preço atualizado com `aria-live="polite"`; `prefers-reduced-motion` respeitado.

## 11\. Critérios de aceite / checklist de teste mobile

* \[ ] Abre em 360px sem rolagem horizontal e sem texto cortado
* \[ ] Hero comunica serviço + cidade + CTA sem precisar rolar
* \[ ] Preço visível em todos os cards, sempre "a partir de"
* \[ ] Seletor P/M/G atualiza preço, duração e mensagem do WhatsApp daquele card
* \[ ] Todo botão de agendar abre o WhatsApp certo com a mensagem certa do serviço
* \[ ] Botão flutuante visível o tempo todo e não cobre conteúdo importante
* \[ ] FAQ abre/fecha, um por vez, toque confortável
* \[ ] Fotos reais/adequadas, nenhuma de cachorro triste ou em gaiola
* \[ ] Nome, cores, Instagram, endereço e horários do cliente aplicados
* \[ ] Carrega rápido no 4G (sem vídeo pesado, imagens otimizadas)
* \[ ] Título/meta/OG corretos ao compartilhar o link
* \[ ] Link público do preview abre sem login, em aba anônima
* \[ ] Teste real: tocar em "Agendar este" num celular de verdade e cair na conversa certa

