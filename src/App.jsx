import { useEffect, useState } from 'react'
import {
  CLIENTE, WA_GENERICO, SERVICOS, FAQ, PASSOS_DAYCARE, FAIXA_DIA,
  DIFERENCIAIS, GALERIA, PROVA, HORARIOS, brl, fmtDur,
} from './dados.js'

/* ---------- helpers ---------- */
const wa = (msg) => `https://wa.me/${CLIENTE.whatsapp}?text=${encodeURIComponent(msg)}`
const PORTES = ['P', 'M', 'G']
const NOME_PORTE = { P: 'pequeno', M: 'médio', G: 'grande' }

const ICONE_ZAP = 'M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.14-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.22 3.07c.15.2 2.1 3.2 5.07 4.49.71.3 1.27.49 1.7.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.42-.08-.12-.28-.2-.57-.35M12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.89-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.89-9.88 9.89m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45h.005c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.48-8.42'

const ICONES = {
  escudo: <><path d="M16 4 5 8v8c0 6.6 4.7 11.4 11 12 6.3-.6 11-5.4 11-12V8L16 4Z" /><path d="m11 16 3.5 3.5L21 13" /></>,
  camera: <><rect x="3" y="8" width="26" height="18" rx="4" /><circle cx="16" cy="17" r="5" /><path d="M11 8l2-3h6l2 3" /></>,
  coracao: <path d="M16 27s-9-5.6-9-12.6A5.4 5.4 0 0 1 16 10a5.4 5.4 0 0 1 9 4.4C25 21.4 16 27 16 27Z" />,
  gota: <><path d="M16 4c4 5 7 8.6 7 13a7 7 0 0 1-14 0c0-4.4 3-8 7-13Z" /><path d="M16 26v2" /></>,
}

/* ---------- efeitos ---------- */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const semMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (semMotion || !('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver((ents) => {
      ents.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in')
          io.unobserve(e.target)
        }
      })
    }, { rootMargin: '0px 0px -8% 0px' })
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [])
}

function useFloat() {
  useEffect(() => {
    const float = document.querySelector('.wa-float')
    const rodape = document.querySelector('.rodape')
    if (!float || !rodape || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => {
      float.classList.toggle('is-hidden', e.isIntersecting)
    }, { threshold: 0.1 })
    io.observe(rodape)
    return () => io.disconnect()
  }, [])
}

// FAQ: um item aberto por vez (sem estado — o <details> nativo faz o trabalho)
function fechaOutros(e) {
  const d = e.currentTarget
  if (!d.open) return
  d.parentElement.querySelectorAll('details[open]').forEach((o) => {
    if (o !== d) o.open = false
  })
}

/* ---------- componentes ---------- */
function Cabecalho() {
  return (
    <header className="header">
      <div className="wrap cabecalho-in">
        <a className="logo" href="#inicio">
          <img src="img/logo-256.webp"
            srcSet="img/logo-128.webp 128w, img/logo-256.webp 256w"
            sizes="30px" width="256" height="256" loading="lazy" decoding="async"
            alt="Logo da Vila Encantada Pet Shop e Day Care" />
          Vila Encantada <span>Pet</span>
        </a>
        <nav className="nav" aria-label="Navegação principal">
          <a href="#servicos">Serviços</a>
          <a href="#daycare">Day Care</a>
          <a href="#galeria">Galeria</a>
          <a href="#local">Local</a>
        </nav>
        <a className="btn btn-primario btn-sm" href={wa(WA_GENERICO)}>Agendar</a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="titulo-principal">
      <div className="wrap hero-in">
        <div className="hero-texto reveal">
          <h1 id="titulo-principal">Seu pet merece a <span className="sublinhado">magia</span> do nosso cuidado</h1>
          <p className="sub">Banho, tosa, creche e hospedagem no Centro de Santa Cruz do Sul — livre de baias e gaiolas, com foto do seu pet pra você acompanhar.</p>
          <div className="botoes">
            <a className="btn btn-primario" href={wa(SERVICOS[0].msg.replace('{X}', 'M'))}>Agendar banho</a>
            <a className="btn btn-secundario" href="#servicos">Ver serviços e preços</a>
          </div>
          <p className="prova-linha">+5 mil seguidores no Instagram · Livre de baias e gaiolas · Centro, Santa Cruz do Sul</p>
        </div>

        <div className="mosaico reveal">
          <figure className="foto foto-principal">
            <img src="img/02-banho-1100.webp"
              srcSet="img/02-banho-640.webp 640w, img/02-banho-1100.webp 1100w"
              sizes="(max-width: 900px) 100vw, 55vw"
              width="1100" height="829" fetchPriority="high" decoding="async"
              alt="Golden retriever de banho na Vila Encantada Pet, em Santa Cruz do Sul, com uma cuidadora sorrindo ao lado" />
          </figure>
          <figure className="foto foto-a">
            <img src="img/04-daycare-640.webp"
              srcSet="img/04-daycare-640.webp 640w, img/04-daycare-1160.webp 1160w"
              sizes="(max-width: 900px) 50vw, 27vw"
              width="640" height="367" decoding="async"
              alt="Cães brincando juntos no piso da creche da Vila Encantada" />
          </figure>
          <figure className="foto foto-b">
            <img src="img/06-daycare-640.webp"
              srcSet="img/06-daycare-640.webp 640w, img/06-daycare-1200.webp 1200w"
              sizes="(max-width: 900px) 50vw, 27vw"
              width="640" height="427" decoding="async"
              alt="Cães correndo na área externa de brincadeira do day care da Vila Encantada" />
          </figure>
        </div>
      </div>
    </section>
  )
}

function CardServico({ s }) {
  const [porte, setPorte] = useState('M')
  const dur = s.dur[porte]
  return (
    <article className={`card reveal${s.destaque ? ' card-destaque' : ''}`} data-servico={s.id}>
      <div className={s.foto ? 'card-topo' : 'card-topo card-icone'}>
        {s.destaque && <span className="selo">Mais pedido</span>}
        {s.foto ? (
          <img src={s.foto.src} srcSet={s.foto.srcSet} sizes={s.foto.sizes}
            width={s.foto.w} height={s.foto.h} loading="lazy" decoding="async" alt={s.foto.alt} />
        ) : (
          <svg viewBox="0 0 48 48" width="72" height="72" aria-hidden="true" fill="none"
            stroke="#2A1838" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="36" r="6" /><circle cx="36" cy="36" r="6" />
            <path d="M16.5 31.5 38 8M31.5 31.5 10 8" />
          </svg>
        )}
      </div>
      <h3>{s.nome}</h3>
      <p className="card-desc">{s.desc}</p>
      <ul className="inclui">
        {s.inclui.map((i) => <li key={i}>{i}</li>)}
      </ul>
      <div className="portes" role="group" aria-label={`Escolha o porte para ${s.rotulo}`}>
        {PORTES.map((p) => (
          <button key={p} type="button" className="chip" data-porte={p}
            aria-pressed={p === porte} aria-label={`Porte ${NOME_PORTE[p]}`}
            onClick={() => setPorte(p)}>{p}</button>
        ))}
      </div>
      <p className="preco">
        <span className="a-partir">a partir de</span>{' '}
        <strong className="valor" aria-live="polite">{brl(s.preco[porte])}</strong>{' '}
        <span className="duracao">· {dur ? `cerca de ${fmtDur(dur)}` : 'por diária'}</span>
      </p>
      <a className="btn btn-primario js-wa" href={wa(s.msg.replace('{X}', porte))}>
        Agendar este<span className="sr-only"> {s.rotulo} pelo WhatsApp</span>
      </a>
    </article>
  )
}

function Servicos() {
  return (
    <section className="secao" id="servicos" aria-labelledby="t-servicos">
      <div className="wrap">
        <p className="resumo-citavel reveal">Banho a partir de R$ 70, banho com tosa a partir de R$ 100, creche e hospedagem por diária — tudo no Centro de Santa Cruz do Sul.</p>
        <h2 id="t-servicos" className="reveal">Serviços e preços</h2>
        <p className="intro reveal">Escolha o porte do seu cachorro e veja o preço e o tempo de cada serviço. Todo valor é “a partir de”, e o fechado a gente combina no WhatsApp.</p>
        <div className="grade-cards">
          {SERVICOS.map((s) => <CardServico key={s.id} s={s} />)}
        </div>
        <p className="nota-preco reveal">Preços “a partir de” por porte, do P ao G. O valor final do seu pet é confirmado no WhatsApp antes do agendamento.</p>
      </div>
    </section>
  )
}

function DayCare() {
  return (
    <section className="secao secao-aqua" id="daycare" aria-labelledby="t-daycare">
      <div className="wrap">
        <h2 id="t-daycare" className="reveal">Como funciona o day care no Centro de Santa Cruz do Sul</h2>
        <p className="intro reveal">A creche da Vila é pra cachorro que precisa de companhia e espaço pra brincar o dia inteiro — sem baia, sem gaiola.</p>
        <ol className="passos reveal">
          {PASSOS_DAYCARE.map((p, i) => (
            <li key={p.t}>
              <span className="num" aria-hidden="true">{i + 1}</span>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </li>
          ))}
        </ol>
        <h3 className="titulo-faixa reveal">Um dia na creche <span>(exemplo de rotina)</span></h3>
        <ul className="faixa-dia reveal">
          {FAIXA_DIA.map((f) => (
            <li key={f.h}><span className="h">{f.h}</span> {f.t}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Porque() {
  return (
    <section className="secao" id="porque" aria-labelledby="t-porque">
      <div className="wrap">
        <h2 id="t-porque" className="reveal">Por que os tutores escolhem a Vila</h2>
        <div className="grade-dif reveal">
          {DIFERENCIAIS.map((d) => (
            <div className="dif" key={d.t}>
              <span className="dif-ico" aria-hidden="true">
                <svg viewBox="0 0 32 32" width="28" height="28" fill="none" stroke="#2A1838"
                  strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">{ICONES[d.ico]}</svg>
              </span>
              <h3>{d.t}</h3>
              <p>{d.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Galeria() {
  return (
    <section className="secao" id="galeria" aria-labelledby="t-galeria">
      <div className="wrap">
        <h2 id="t-galeria" className="reveal">Pets cuidados na Vila</h2>
        <p className="intro reveal">Fotos de referência do preview — no fechamento, entram as fotos reais dos alunos da Vila.</p>
        <div className="galeria reveal">
          {GALERIA.map((f) => (
            <figure key={f.src}>
              <img src={f.src} srcSet={f.srcSet} sizes="(max-width: 640px) 46vw, 33vw"
                width={f.w} height={f.h} loading="lazy" decoding="async" alt={f.alt} />
              <figcaption>{f.cap}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Prova() {
  return (
    <section className="secao secao-prova" id="prova" aria-labelledby="t-prova">
      <div className="wrap">
        <h2 id="t-prova" className="reveal">Quem já está na Vila</h2>
        <div className="prova-grade reveal">
          {PROVA.map((p) => (
            <div className="prova-item" key={p.num}>
              <p className="prova-num">{p.num}</p>
              <p className="prova-txt">{p.txt}</p>
              <p className="prova-fonte">{p.fonte}</p>
            </div>
          ))}
        </div>
        <p className="nota-preco reveal">Depoimentos e nota do Google entram aqui assim que o cliente liberar as avaliações reais — a gente não inventa nota.</p>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section className="secao" id="faq" aria-labelledby="t-faq">
      <div className="wrap wrap-estreito">
        <h2 id="t-faq" className="reveal">Perguntas frequentes</h2>
        <div className="faq reveal">
          {FAQ.map((q) => (
            <details key={q.p} onToggle={fechaOutros}>
              <summary>{q.p}</summary>
              <p className="resposta">{q.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Local() {
  return (
    <section className="secao secao-aqua" id="local" aria-labelledby="t-local">
      <div className="wrap">
        <h2 id="t-local" className="reveal">Onde fica a Vila Encantada</h2>
        <div className="local reveal">
          <div className="local-info">
            <iframe
              className="mapa"
              title="Mapa da Vila Encantada Pet — Rua Ernesto Alves, 1244, Centro, Santa Cruz do Sul"
              src={`https://maps.google.com/maps?q=${CLIENTE.geo.lat},${CLIENTE.geo.lng}&z=17&output=embed`}
              width="640" height="260" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <address>
              {CLIENTE.rua} — {CLIENTE.bairro}<br />
              {CLIENTE.cidade}/{CLIENTE.uf} · CEP {CLIENTE.cep}
            </address>
            <table className="horarios">
              <caption>Horários de funcionamento</caption>
              <tbody>
                {HORARIOS.map((h) => (
                  <tr key={h.dia}><th scope="row">{h.dia}</th><td>{h.hora}</td></tr>
                ))}
              </tbody>
            </table>
            <p className="nota-preco">Horários conforme a ficha do Google (dez/2026) — vale confirmar com a equipe no WhatsApp.</p>
            <div className="botoes">
              <a className="btn btn-secundario"
                href={`https://www.google.com/maps/search/?api=1&query=${CLIENTE.geo.lat},${CLIENTE.geo.lng}`}
                target="_blank" rel="noopener">
                Como chegar<span className="sr-only"> no Google Maps (abre em nova aba)</span>
              </a>
              <a className="btn btn-primario" href={wa(WA_GENERICO)}>Falar no WhatsApp</a>
            </div>
          </div>
          <figure className="local-foto">
            <img src="img/06-daycare-640.webp"
              srcSet="img/06-daycare-640.webp 640w, img/06-daycare-1200.webp 1200w"
              sizes="(max-width: 900px) 100vw, 50vw"
              width="640" height="427" loading="lazy" decoding="async"
              alt="Área de brincadeira com grama sintética na Vila Encantada Pet" />
            <figcaption>Foto de referência do ambiente — a fachada real entra no fechamento.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

function CtaFinal() {
  return (
    <section className="cta-final" aria-labelledby="t-cta">
      <div className="wrap reveal">
        <h2 id="t-cta">Pronto pra ver seu pet encantado?</h2>
        <p>Chama a Vila no WhatsApp e agende o primeiro banho.</p>
        <a className="btn btn-zap" href={wa(WA_GENERICO)}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">
            <path d={ICONE_ZAP} />
          </svg>
          Agendar no WhatsApp
        </a>
      </div>
    </section>
  )
}

function Rodape() {
  return (
    <footer className="rodape">
      <div className="wrap rodape-in">
        <div>
          <p className="rodape-nome">{CLIENTE.nome}</p>
          <address>
            {CLIENTE.rua} — {CLIENTE.bairro}, {CLIENTE.cidade}/{CLIENTE.uf}, CEP {CLIENTE.cep}<br />
            <a href={`tel:+${CLIENTE.whatsapp}`}>{CLIENTE.telefoneFmt}</a> ·{' '}
            <a href={CLIENTE.instagram} target="_blank" rel="noopener">
              {CLIENTE.instagramHandle}<span className="sr-only"> (abre em nova aba)</span>
            </a>
          </address>
        </div>
        <div>
          <p className="rodape-tit">Horários</p>
          <p>Seg a sex 8h30–12h e 13h30–18h<br />Sáb 8h–12h · Dom fechado</p>
        </div>
        <div>
          <p className="rodape-tit">Serviços</p>
          <p>Banho · Banho + Tosa · Tosa higiênica<br />Day care (creche) · Hospedagem</p>
        </div>
      </div>
      <div className="wrap rodape-fim">
        <small>© 2026 {CLIENTE.nome} · Site em preview, aguardando validação do cliente.</small>
      </div>
    </footer>
  )
}

function WaFloat() {
  return (
    <a className="wa-float" href={wa(WA_GENERICO)} aria-label="Agendar no WhatsApp (abre o WhatsApp)">
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="currentColor">
        <path d={ICONE_ZAP} />
      </svg>
      <span>Agendar no WhatsApp</span>
    </a>
  )
}

export default function App() {
  useReveal()
  useFloat()
  return (
    <>
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>
      <Cabecalho />
      <main id="conteudo">
        <Hero />
        <Servicos />
        <DayCare />
        <Porque />
        <Galeria />
        <Prova />
        <Faq />
        <Local />
        <CtaFinal />
      </main>
      <Rodape />
      <WaFloat />
    </>
  )
}
