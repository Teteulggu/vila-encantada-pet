// Fonte única de dados do site (spec §8) — alimenta cards, mensagens de
// WhatsApp, prerender e testes. Preços "a partir de" estimados pro preview:
// confirmar com o dono antes de publicar de verdade.

export const CLIENTE = {
  nome: 'Vila Encantada Pet Shop e Day Care',
  nomeCurto: 'Vila Encantada Pet',
  bairro: 'Centro',
  cidade: 'Santa Cruz do Sul',
  uf: 'RS',
  cep: '96810-346',
  rua: 'Rua Ernesto Alves, 1244',
  whatsapp: '5551991438709', // só dígitos, 55 + DDD + número
  telefoneFmt: '(51) 99143-8709',
  instagram: 'https://www.instagram.com/vilaencantada.pet/',
  instagramHandle: '@vilaencantada.pet',
  site: 'https://teteulggu.github.io/vila-encantada-pet/',
  geo: { lat: -29.7225, lng: -52.4323 },
}

// Mensagem do botão flutuante / header / CTA final
export const WA_GENERICO = 'Oi! Vim pelo site e quero agendar um horário pro meu pet.'

// Helpers compartilhados entre a página e os testes (fonte única)
export const brl = (n) => `R$\u00a0${n}`
export const fmtDur = (min) => {
  const h = Math.floor(min / 60)
  const m = min % 60
  return h ? `${h}h${m ? String(m).padStart(2, '0') : ''}` : `${m}min`
}

export const SERVICOS = [
  {
    id: 'banho',
    nome: 'Banho',
    rotulo: 'banho',
    destaque: true,
    desc: 'Banho relaxante, com cromoterapia se quiser, secagem, escovação e foto do seu cheirosinho no final.',
    inclui: ['Banho com shampoo neutro', 'Secagem e escovação', 'Foto pro tutor'],
    preco: { P: 70, M: 90, G: 120 },
    dur: { P: 60, M: 90, G: 120 }, // minutos; null = por diária
    msg: 'Oi! Quero agendar um banho pro meu cachorro (porte {X}). Quais horários vocês têm?',
    foto: {
      src: 'img/01-banho-640.webp',
      srcSet: 'img/01-banho-640.webp 640w, img/01-banho-1200.webp 1200w',
      sizes: '(max-width: 640px) 92vw, 33vw',
      w: 640, h: 427,
      alt: 'Golden retriever coberto de espuma durante o banho na Vila Encantada Pet',
    },
  },
  {
    id: 'banho-tosa',
    nome: 'Banho + Tosa',
    rotulo: 'banho com tosa',
    desc: 'Tudo do banho mais tosa na máquina ou tesoura e corte de unhas, do jeito que você pedir.',
    inclui: ['Tudo do banho', 'Tosa na máquina ou tesoura', 'Corte de unhas'],
    preco: { P: 100, M: 130, G: 160 },
    dur: { P: 90, M: 120, G: 150 },
    msg: 'Oi! Quero agendar banho com tosa pro meu cachorro (porte {X}). Quais horários vocês têm?',
    foto: {
      src: 'img/03-banho-640.webp',
      srcSet: 'img/03-banho-640.webp 640w, img/03-banho-1200.webp 1200w',
      sizes: '(max-width: 640px) 92vw, 33vw',
      w: 640, h: 349,
      alt: 'Cachorro sendo tosado na tesoura após o banho na Vila Encantada Pet',
    },
  },
  {
    id: 'tosa-higienica',
    nome: 'Tosa higiênica',
    rotulo: 'tosa higiênica',
    desc: 'Acabamento rápido nas patinhas, barriga e região íntima — e limpeza de ouvidos no mesmo horário.',
    inclui: ['Patinhas e barriga', 'Região íntima', 'Limpeza de ouvidos'],
    preco: { P: 45, M: 55, G: 65 },
    dur: { P: 30, M: 40, G: 50 },
    msg: 'Oi! Quero agendar uma tosa higiênica pro meu cachorro (porte {X}). Quais horários vocês têm?',
    foto: null, // card sem foto: ícone de tesoura (design.md permite)
  },
  {
    id: 'daycare',
    nome: 'Day Care (creche)',
    rotulo: 'day care',
    desc: 'Um dia inteiro de brincadeira supervisionada, descanso e relatório com fotos. Seu pet volta pra casa feliz e cansado do jeito bom.',
    inclui: ['Brincadeiras supervisionadas', 'Descanso em ambiente climatizado', 'Relatório com fotos'],
    preco: { P: 55, M: 65, G: 75 },
    dur: { P: null, M: null, G: null },
    msg: 'Oi! Quero saber sobre a creche (day care) pro meu cachorro (porte {X}). Como funciona a avaliação?',
    foto: {
      src: 'img/04-daycare-640.webp',
      srcSet: 'img/04-daycare-640.webp 640w, img/04-daycare-1160.webp 1160w',
      sizes: '(max-width: 640px) 92vw, 33vw',
      w: 640, h: 367,
      alt: 'Cães de vários portes brincando juntos na creche da Vila Encantada Pet',
    },
  },
  {
    id: 'hospedagem',
    nome: 'Hospedagem',
    rotulo: 'hospedagem',
    desc: 'Vai viajar? Seu pet fica na Vila com rotina de creche, pernoite monitorado e foto e vídeo todo dia pra você matar a saudade.',
    inclui: ['Pernoite monitorado', 'Rotina de creche inclusa', 'Foto e vídeo todo dia'],
    preco: { P: 80, M: 95, G: 115 },
    dur: { P: null, M: null, G: null },
    msg: 'Oi! Quero hospedagem pro meu cachorro (porte {X}). Como funciona e tem vaga?',
    foto: {
      src: 'img/05-daycare-640.webp',
      srcSet: 'img/05-daycare-640.webp 640w, img/05-daycare-1024.webp 1024w',
      sizes: '(max-width: 640px) 92vw, 33vw',
      w: 640, h: 640,
      alt: 'Três cães correndo em direção à câmera no espaço de hospedagem da Vila Encantada Pet',
    },
  },
]

// FAQ — espelhado 1:1 no JSON-LD FAQPage do index.html (o teste garante isso)
export const FAQ = [
  { p: 'Precisa agendar?', r: 'Sim — pelo WhatsApp, assim seu pet tem horário reservado e não espera em fila.' },
  {
    p: 'Quanto custa banho e tosa em Santa Cruz do Sul?',
    r: 'Na Vila Encantada o banho começa a partir de R$ 70 e o banho com tosa a partir de R$ 100, conforme o porte do seu cachorro. Toque em Agendar e o valor é confirmado no WhatsApp antes de marcar.',
  },
  {
    p: 'Aceita cachorro grande?',
    r: 'Aceita — todos os portes são bem-vindos, sempre após uma avaliação de adaptação pra garantir que ele se dê bem com a turminha.',
  },
  {
    p: 'Quais vacinas a creche exige?',
    r: 'Pedimos as vacinas em dia: V8 ou V10, antirrábica e tosse dos canis. Confirme a lista no WhatsApp antes da primeira visita.',
  },
  {
    p: 'Quanto tempo demora o banho?',
    r: 'De 1 a 2 horas conforme o porte: 1 hora no porte P, 1h30 no M e 2h no G, já com secagem e escovação.',
  },
  {
    p: 'Vocês levam e trazem o pet?',
    r: 'A retirada e a entrega são combinadas no WhatsApp — chama a Vila pra confirmar como fica na sua rotina.',
  },
  {
    p: 'Quais formas de pagamento vocês aceitam?',
    r: 'As formas de pagamento são combinadas no WhatsApp no agendamento — chama a Vila pra confirmar antes da primeira visita.',
  },
]

export const PASSOS_DAYCARE = [
  { t: 'Avaliação de adaptação', d: 'A gente apresenta seu pet à turma e acompanha os primeiros momentos com calma.' },
  { t: 'Rotina de brincadeiras', d: 'O dia inteiro de brincadeira supervisionada, com a turma dividida por porte.' },
  { t: 'Descanso climatizado', d: 'Pausa pra dormir em ambiente climatizado no horário calmo do meio-dia.' },
  { t: 'Relatório com fotos', d: 'Você recebe as fotos do dia e sabe exatamente como foi a tarde dele.' },
]

// Exemplo de rotina (rótulo na página) — horários compatíveis com o expediente público
export const FAIXA_DIA = [
  { h: '8h30', t: 'Chegada e passeio' },
  { h: '10h', t: 'Brincadeira supervisionada' },
  { h: '12h', t: 'Descanso em ambiente climatizado' },
  { h: '13h30', t: 'A turma de novo junto' },
  { h: '18h', t: 'Você leva pra casa com as fotos do dia' },
]

export const DIFERENCIAIS = [
  { t: 'Livre de baias e gaiolas', d: 'Seu cachorro circula livre pelo espaço, sem baia e sem gaiola — é assim que a Vila se apresenta.', ico: 'escudo' },
  { t: 'Foto e relatório pro tutor', d: 'Você recebe foto do seu pet durante o banho e o relatório do dia na creche.', ico: 'camera' },
  { t: 'Equipe chamada de “dindos”', d: 'A equipe que os clientes chamam de dindos cuida de cada aluno pelo nome e pela história.', ico: 'coracao' },
  { t: 'Banho relaxante com cromoterapia', d: 'Banho relaxante, com cromoterapia se quiser, e hidratação pra pelagem macia.', ico: 'gota' },
]

export const GALERIA = [
  { src: 'img/01-banho-640.webp', srcSet: 'img/01-banho-640.webp 640w, img/01-banho-1200.webp 1200w', w: 640, h: 427, cap: 'Banho com espuma', alt: 'Golden retriever coberto de espuma durante o banho na Vila Encantada Pet' },
  { src: 'img/02-banho-640.webp', srcSet: 'img/02-banho-640.webp 640w, img/02-banho-1100.webp 1100w', w: 640, h: 482, cap: 'Banho relaxante', alt: 'Cuidadora sorrindo enquanto lava um golden retriever na Vila Encantada Pet' },
  { src: 'img/03-banho-640.webp', srcSet: 'img/03-banho-640.webp 640w, img/03-banho-1200.webp 1200w', w: 640, h: 349, cap: 'Tosa na tesoura', alt: 'Cachorro sendo tosado na tesoura em salão de banho e tosa' },
  { src: 'img/04-daycare-640.webp', srcSet: 'img/04-daycare-640.webp 640w, img/04-daycare-1160.webp 1160w', w: 640, h: 367, cap: 'Turma na creche', alt: 'Cães brincando juntos no piso da creche' },
  { src: 'img/05-daycare-640.webp', srcSet: 'img/05-daycare-640.webp 640w, img/05-daycare-1024.webp 1024w', w: 640, h: 640, cap: 'Descanso e brincadeira', alt: 'Três cães correndo em direção à câmera em área coberta de creche' },
  { src: 'img/06-daycare-640.webp', srcSet: 'img/06-daycare-640.webp 640w, img/06-daycare-1200.webp 1200w', w: 640, h: 427, cap: 'Brincadeira ao ar livre', alt: 'Cães correndo na grama sintética da área externa da creche' },
]

// Prova social: só fatos públicos datados (inf/cases.md). Depoimento e nota do
// Google entram quando o cliente liberar — nunca inventar.
export const PROVA = [
  { num: '+5 mil', txt: 'seguidores no Instagram oficial, com a conta postando toda semana', fonte: 'Instagram @vilaencantada.pet · dez/2026' },
  { num: '2 anos', txt: 'de Vila, comemorados em 2026 — negócio ativo desde outubro de 2024', fonte: 'Registro público da empresa' },
  { num: 'Sem gaiola', txt: 'livre de baias e gaiolas, como a própria Vila se apresenta aos tutores', fonte: 'Bio oficial do Instagram' },
]

export const HORARIOS = [
  { dia: 'Segunda a sexta', hora: '8h30–12h e 13h30–18h' },
  { dia: 'Sábado', hora: '8h–12h' },
  { dia: 'Domingo', hora: 'Fechado' },
]
