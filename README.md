# Pacote — Preview de site para pet shop (banho e tosa / day care)

Kit completo pra gerar o preview de site one-page de um pet shop local, pronto pra
abordar o dono pelo Instagram com a página já no nome dele. Primeiro alvo:
Vila Encantada Pet, Santa Cruz do Sul/RS.

## Conteúdo do pacote

| Arquivo/pasta | O que é |
|---|---|
| `README.md` | Este guia |
| `prompt.md` | Prompt final, pronto pra colar no construtor/IA de código |
| `design.md` | Design system: referências, paleta, tipografia, componentes, do/don't |
| `spec.md` | Especificação de desenvolvimento + SEO/AEO/GEO completos |
| `ref/` | 8 imagens de referência (moodboard) + `referencias.md` com aplicar/evitar |
| `public/robots.txt` | Modelo liberando buscadores e crawlers de IA |
| `public/llms.txt` | Modelo pra IA entender negócio, serviços, preços e contato |
| `public/sitemap.xml` | Modelo de sitemap |
| `skills.md` | Skills/capacidades recomendadas pro desenvolvimento |
| `inf/` | Pesquisa da empresa-alvo: `empresa.md`, `cases.md`, `textos.md`, `pets/` (imagens + fontes) |

## Como usar (ordem de leitura pra IA)

1. Leia `design.md` inteiro — é a lei visual (paleta, componentes, o que evitar).
2. Leia `spec.md` inteiro — estrutura, funcionalidades e SEO/AEO/GEO obrigatórios.
3. Olhe as imagens em `ref/` e o `ref/referencias.md` — padrões a aplicar, sem copiar layout.
3b. Leia `inf/` inteiro — é a fonte de conteúdo do cliente (empresa, cases, textos, fotos de pets). O que estiver marcado "não encontrado" não deve ser inventado.
4. Preencha os dados variáveis do cliente (bloco no `spec.md` §8 e no `prompt.md`).
5. Gere a página seguindo `prompt.md`; copie `public/` pra raiz do site publicado,
   trocando os placeholders `[DOMINIO]`, `[NOME]`, preços e contato.
6. Rode o checklist de aceite do `spec.md` §11 num celular de verdade antes de enviar.

## Regras que não mudam por cliente

- Preço sempre visível, sempre "a partir de", em texto no HTML (nunca só em imagem).
- Todo botão de agendar abre WhatsApp com mensagem do serviço + porte.
- Foto real de cachorro feliz; nunca triste, sujo ou em gaiola.
- Depoimento e nota só reais; nunca inventar avaliação.
- Mobile-first, rápido no 4G, título/meta/schema/robots/llms/sitemap desde o preview.
