# Skills e capacidades recomendadas — desenvolvimento do preview

Recomendação por função (vale pra qualquer IA/ferramenta; nomes do Muse só onde
a skill existe de verdade em /opt/muse/skills).

| Função | O que usar | Pra quê neste projeto |
|---|---|---|
| Design system / UI | Capacidade de design de interface + `design.md` deste pacote | Aplicar paleta, tipografia e componentes sem inventar visual novo |
| Referência visual | Skill `image-search` (Muse) | Buscar moodboard/fotos de pet; fontes registradas em `ref/` e `inf/pets/fontes.md` |
| Foto de produto/negócio | Skill `smb-product-shots` (Muse) | Melhorar foto real do pet shop pra hero/galeria quando o cliente enviar |
| SEO técnico + schema | Capacidade de SEO técnico (JSON-LD, meta, sitemap, robots) | Implementar o spec §9 e validar no Rich Results Test |
| AEO/GEO | Capacidade de conteúdo estruturado + `public/llms.txt` | FAQ com resposta direta, fatos citáveis, crawlers de IA liberados |
| Acessibilidade | Capacidade de a11y (WCAG AA) | Contraste, foco, teclado no FAQ/chips, alt text |
| Performance | Capacidade de otimização web (Core Web Vitals) | LCP/INP/CLS, imagens WebP/srcset, JS mínimo |
| Copy pt-BR | Capacidade de copywriting local | Textos calorosos e concretos a partir de `inf/textos.md` |
| Pesquisa local | Skill `place-discovery` (Muse) | Conferir endereço/horário/avaliações do negócio e concorrentes |
| Publicação/compartilhamento | Skill `file-hosting` (Muse) | Link público do preview e do PDF/material quando precisar |
| Social/prova | Skill `social-publishing` (Muse) | Reaproveitar posts/depoimentos públicos com fonte |

Ordem prática: design system → estrutura semântica → conteúdo de `inf/` →
funcionalidades (porte/WhatsApp) → SEO/AEO/GEO → performance/a11y → checklist mobile.
