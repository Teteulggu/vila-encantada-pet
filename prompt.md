# Prompt final — gerar o preview do site pet shop

Cole no construtor/IA de código (Lovable, v0, Bolt, Claude Code etc.) com este
pacote aberto/anexado. Troque os campos entre [ ] pelos dados do cliente.

---

Antes de gerar qualquer código, leia nesta ordem: `design.md` (lei visual),
`spec.md` (estrutura, funcionalidades e SEO/AEO/GEO obrigatórios), `inf/empresa.md`,
`inf/textos.md` e `inf/cases.md` (conteúdo real do cliente — fonte da verdade;
o que estiver marcado "não encontrado" não deve ser inventado), e olhe as imagens
de `ref/` (padrões visuais a aplicar, sem copiar layout) e `inf/pets/` (fotos de
pets disponíveis pro preview).

Crie um site one-page, mobile-first, para [NOME DO PET SHOP], pet shop de banho,
tosa, day care (creche) e hospedagem em [BAIRRO], [CIDADE/UF].

Objetivo: o tutor vê serviços e preços em segundos e agenda pelo WhatsApp sem
perguntar nada no Instagram. O dono precisa se reconhecer na página em 10 segundos.

Dados do cliente:
- Nome: [ ] · Instagram: [ ] · WhatsApp: [55+DDD+número, só dígitos]
- Endereço: [ ] · Horários: [ ] · Domínio: [DOMINIO]
- Cores da marca: [ ] (se não houver, use a paleta do design.md)
- Preços "a partir de" por porte P/M/G: banho [ ], banho+tosa [ ], tosa higiênica [ ],
  day care/diária [ ], hospedagem/diária [ ]

Requisitos inegociáveis (detalhe no spec.md):
1. Seções na ordem do spec §3, visual e componentes do design.md.
2. Preço visível em texto no HTML, sempre "a partir de"; seletor de porte P/M/G
   atualiza preço, duração e mensagem do WhatsApp daquele card.
3. Todo botão de agendar abre wa.me com mensagem pré-preenchida do serviço+porte;
   botão flutuante de WhatsApp visível o tempo todo no mobile.
4. SEO/AEO/GEO completos do spec §9: title/meta/canonical/OG, HTML5 semântico,
   JSON-LD LocalBusiness/PetCare + Service com preço + FAQPage espelhando o FAQ
   visível, FAQ com resposta direta na primeira frase, NAP consistente,
   e copiar `public/robots.txt`, `public/llms.txt` e `public/sitemap.xml` pra raiz
   trocando os placeholders.
5. Performance: LCP ≤2,5s no mobile, imagens WebP responsivas, lazy-load fora do
   hero, JS mínimo, conteúdo principal no HTML (sem depender de renderização JS).
6. Acessibilidade AA, foco visível, alt descritivo, prefers-reduced-motion.
7. Textos em pt-BR calorosos e concretos (use inf/textos.md); depoimento/nota só
   reais de inf/cases.md — se não houver, omita a nota, nunca invente.

Não faça: login, e-commerce, blog, calendário de agendamento, pagamento no site,
preço escondido atrás de "consultar", foto de cachorro triste/sujo/em gaiola,
texto genérico de "qualidade e excelência".

Entregue: link público do preview abrindo sem login + confirmação do checklist
de aceite do spec §11 testado em largura mobile (360px).
