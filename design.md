# Design System — Preview de site para pet shop (banho e tosa / day care / hospedagem)

> One-page mobile-first. Objetivo visual: em 3 segundos o tutor entende "aqui cuidam bem do meu cachorro, o preço tá claro e agendar é um toque".
> Consistente com `prompt-preview-site-petshop.md`. Padrões extraídos de referências reais (abaixo), sem copiar layout/arte de nenhum site.

## Referências pesquisadas (Pinterest/web/Dribbble/Behance)

| # | Referência | O que tem de bom | Aplicar | Evitar |
|---|---|---|---|---|
| 1 | Dribbble — Pet Grooming Website Design https://dribbble.com/shots/16401982-Pet-Grooming-Website-Design | Serviços nomeados de forma simples (escovação, tosa, unhas), ilustração amigável, muito respiro | Cards de serviço com nome curto + ícone; respiro generoso | Ilustração no lugar de foto real em tudo (tutor confia em foto) |
| 2 | Behance — landing pet care pastel (alyuiux) https://www.behance.net/alyuiux?after=MTI= | Hero com headline grande, botão "Book Now" em destaque, grade de fotos em blocos coloridos, cantos bem arredondados, patinhas decorativas | Headline grande no hero, blocos de foto com fundo colorido suave, raios grandes | Pastel demais a ponto de parecer infantil; excesso de cor competindo com o CTA |
| 3 | Wag template (grooming+daycare+boarding) https://freeframe.dev/blog/designing-wag-a-dog-grooming-template | Paleta quente nomeada por função, tipografia arredondada, botões "gordinhos" em pílula, preço em etiqueta de coleira, estimador de preço por porte/pelagem | Botão pílula com sombra dura, preço como etiqueta, seletor de porte visível | Depender só de ilustração desenhada por código (lindo, mas tutor quer ver cachorro de verdade) |
| 4 | Colorlib — 31 exemplos reais https://colorlib.com/wp/pet-grooming-website-examples/ | Scenthound: preço/assinatura na frente, tipografia forte. Groomies: spa premium, foto elegante, CTA de agendar sempre visível. Floof: one-page simples serviços/preço/local/agendar. Aqua Dog: cada serviço com seção própria | Preço na frente sem vergonha; CTA repetido; one-page sem navegação confusa | Franquia genérica sem rosto local; menu com 8 itens |
| 5 | Zarla — pet sitting/daycare https://www.zarla.com/inspiration/pet-care | Confiança rápida: localização como argumento, preço por tipo de pet, anos de experiência em número grande, segurança explicada | Números grandes de prova (+X pets, nota Google), preço por porte explícito | Texto longo institucional antes do preço |
| 6 | Template grooming+boarding https://vibefather.ai/templates/pet-grooming-and-boarding-website | Seletor de preço (tipo/porte/pelagem → preço e duração), rotina do dia em faixa visual, vacinas como checklist | Seletor de porte atualizando preço+duração; faixa "um dia na creche"; checklist de vacinas | Calculadora complexa demais pro preview (hospedagem pode ser card simples) |
| 7 | Shepherd (Rocket) https://www.rocket.new/templates/shepherd-trusted-grooming-landing-page-template | Mosaico de fotos reais no hero, CTA flutuante, depoimentos em faixa, contagem de pets atendidos | Mosaico/grade de fotos reais, CTA flutuante, prova social em faixa curta | Hero só foto sem headline/preço; vídeo pesado |
| 8 | Bloomingpaws (Rocket) https://www.rocket.new/templates/bloomingpaws-charming-doggrooming-landing-page-template | Zigzag foto+depoimento, grade de retratos pós-banho, botão de agendar repetido, paleta natural | Antes/depois ou retrato pós-banho com nome do pet; botão repetido por seção | Animação de header demorada; fonte manuscrita em texto importante |
| 9 | Muffin Group — conversão em grooming https://muffingroup.com/blog/dog-grooming-websites/ | Confiança+clareza+velocidade pra agendar; preço por porte na página; foto real > stock; CTA no header, hero e após cada serviço | Essa é a regra-mestra do layout inteiro | Esconder preço, formulário longo, stock genérico |

**Padrão que se repete em todas as boas:** foto real de cachorro feliz e limpo, headline curta e calorosa, preço visível por porte, CTA de agendar repetido (header + hero + serviços + flutuante), prova social com nome/estrelas, cantos arredondados e cor quente. **O que nenhuma boa faz:** menu enorme, preço escondido, texto institucional longo, foto triste/gaiola, formulário antes do contato.

## Direção visual escolhida

**"Spa alegre e confiável"**: fundo creme quente, roxo-ameixa profundo no texto (não preto puro), rosa-framboesa no CTA principal, amarelo-manteiga nos destaques/etiquetas de preço e verde-água suave nas seções de day care. Tipografia display arredondada e gordinha nos títulos, sans amigável e legível no corpo. Fotos reais grandes com cantos bem arredondados, botões em pílula com sombra dura curta. Sensação: limpo, fofo sem ser infantil, premium sem ser frio.

## Paleta (tokens)

| Token | Hex | Uso |
|---|---|---|
| `--cream` | `#FFF7EC` | fundo da página |
| `--surface` | `#FFFFFF` | cards |
| `--ink` | `#2A1838` | texto principal, títulos (ameixa profundo) |
| `--ink-soft` | `#5C4A6B` | texto secundário |
| `--berry` | `#C2255C` | CTA principal, links, destaques (texto branco em cima) |
| `--berry-dark` | `#9E1B4A` | hover/pressed do CTA |
| `--butter` | `#FFD166` | etiqueta de preço, selos, sublinhado de headline (texto `--ink` em cima) |
| `--aqua` | `#2EC4B6` | seção day care, ícones de diferenciais |
| `--aqua-soft` | `#E0F5F2` | fundo suave de seção alternada |
| `--whatsapp` | `#25D366` | botão WhatsApp (só ele usa esse verde) |
| `--line` | `#F0E2D0` | bordas e divisores |

Contraste: `--ink` sobre `--cream` e branco sobre `--berry` passam AA para texto. `--butter` nunca com texto branco. Verde WhatsApp sempre com ícone + texto escuro ou branco em negrito grande.

> Variável por cliente: `--berry` e `--aqua` podem trocar pelas cores da marca do pet shop; `--cream`, `--ink` e `--butter` ficam (são a assinatura do template).

## Tipografia

- **Display (títulos)**: "Baloo 2" (Google Fonts), peso 600–800, arredondada e amigável. Alternativa: "Sniglet" ou "Fredoka".
- **Corpo**: "Nunito" peso 400/600/700 — legível no celular, combina com a display.
- Escala mobile: H1 34–40px/1.1, H2 26–30px, H3 20px, corpo 16–17px/1.55, pequeno 14px, etiqueta de preço 18–22px bold.
- Headline sempre curta (máx. ~7 palavras por linha no mobile), benefício concreto, sem caixa alta longa.

## Espaçamento e grid

- Base 4px; respiros de seção 56–72px no mobile, 88–112px no desktop.
- Container máx. 1120px, padding lateral 20px mobile / 32px desktop.
- Cards de serviço: 1 coluna mobile, 2 tablet, 3 desktop; gap 16–24px.
- Muito espaço em branco (creme) entre seções — respiro é parte da confiança.

## Raios, sombras, bordas

- Raio: cards 24px, fotos 24px, botões pílula (999px), chips/etiquetas 999px, inputs/FAQ 16px.
- Sombra de card: `0 8px 24px rgba(42,24,56,.08)`. Sombra dura de botão: `0 4px 0 var(--ink)` (efeito "brinquedo", some no pressed com translateY(2px)).
- Borda de card: 1px `--line`. Nada de borda preta grossa em tudo.

## Componentes

### Header fixo
Fundo `--cream` com blur leve ao rolar, logo/nome à esquerda (display font), à direita botão pílula `--berry` "Agendar". Altura 64px mobile. Sem menu hambúrguer com 8 itens: no máximo links âncora Serviços · Day Care · Depoimentos · Local (desktop).

### Hero
Foto real grande (cachorro feliz pós-banho ou brincando na creche) em card arredondado ou mosaico de 3 fotos; headline display com palavra-chave sublinhada em `--butter`; subtítulo 1 frase; dois botões: primário `--berry` "Agendar banho" e secundário outline "Ver serviços e preços". Linha de prova logo abaixo: ★ nota Google · +X pets atendidos · bairro/cidade. Bolhas/patinhas decorativas sutis no fundo, nunca sobre o texto.

### Card de serviço (o componente mais importante)
Foto ou ícone no topo, nome curto, 3 itens do que inclui (check pequeno), **seletor de porte P/M/G** em chips, **etiqueta de preço** `--butter` com "a partir de R$ X" (+ duração estimada), botão "Agendar este" `--berry` largura total. Card do serviço mais vendido ganha selo "Mais pedido" e borda `--berry`.
Estados: chip de porte selecionado = fundo `--ink`, texto branco; hover do card = sobe 2px; foco visível com outline `--aqua`.

### Botão WhatsApp flutuante
Pílula fixa canto inferior direito (mobile: largura quase total ou pílula com ícone+texto "Agendar no WhatsApp"), fundo `--whatsapp`, sombra suave, sempre visível, respeitando safe-area. Não cobre preço nem botão do card: some/esmaece quando o rodapé entra na tela (opcional).

### Faixa "um dia na creche"
Linha do tempo horizontal (mobile: vertical) com horários: chegada → brincadeira → descanso → banho → foto pro tutor. Ícone + 3–5 palavras por etapa.

### Diferenciais
Grade 2×2 mobile / 4 colunas desktop: ícone em círculo `--aqua-soft`, título curto, 1 frase concreta ("Você recebe foto durante o banho").

### Galeria
Grade de fotos reais com nome do pet em etiqueta sobre a foto. Antes/depois quando houver. Sem foto de cachorro triste, sujo ou em gaiola.

### Depoimento
Card branco, 5 estrelas `--butter` (com contorno), texto curto (máx. 3 linhas), "Nome do tutor + nome do pet". 3 depoimentos; faixa rolável no mobile é aceitável.

### FAQ acordeão
Pergunta em negrito, chevron que gira, resposta curta e direta. Um item aberto por vez. Área de toque mínima 48px.

### Localização
Card com endereço, horários em tabela simples, botão outline "Como chegar" (Google Maps) e foto da fachada/ambiente.

### Rodapé
Fundo `--ink`, texto creme, nome, endereço, telefone, Instagram, horários resumidos, crédito discreto da agência.

## Estados e interação

- Hover: botão escurece (`--berry-dark`), card sobe 2px. Pressed: botão desce (sombra dura some). Foco: outline 3px `--aqua` offset 2px, nunca remover.
- Animação: entrada suave das seções (fade+translateY 12px, 400ms), respeitar `prefers-reduced-motion`. Nada de animação que atrase o CTA.
- Rolagem suave nas âncoras, com `scroll-margin-top` pro header fixo não cobrir o título.

## Acessibilidade

- Contraste AA (ver paleta), texto mínimo 14px, alvo de toque ≥ 44px.
- `alt` descritivo nas fotos ("Golden retriever sorrindo após o banho"), decorativas com `alt=""`.
- Seletor de porte e FAQ operáveis por teclado, `aria-expanded` no acordeão, preço atualizado anunciado (`aria-live="polite"`).
- Não depender só de cor pra indicar seleção (chip selecionado também fica em negrito).

## Foto e ilustração

- Foto real do negócio > banco de imagem > ilustração. Cachorro limpo, feliz, luz natural, tutor/equipe interagindo quando possível.
- Ilustração só como apoio: patinhas, bolhas de banho, ícones de linha arredondada na cor `--ink`/`--aqua`.
- Proibido: cachorro triste/sujo/em gaiola, stock genérico com marca d'água, foto escura ou tremida.

## Do / Don't

**Do:** preço visível por porte · CTA repetido · foto real · headline curta com benefício · prova social com nome · botão WhatsApp sempre à mão.
**Don't:** esconder preço ("consultar") · menu enorme · formulário antes do WhatsApp · pastel infantil demais · vídeo pesado no hero · texto genérico ("qualidade e excelência") · copiar layout/arte de referência.
