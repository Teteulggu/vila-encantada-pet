import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { SERVICOS, FAQ, CLIENTE, WA_GENERICO, brl, fmtDur } from '../src/dados.js'

const waBase = `https://wa.me/${CLIENTE.whatsapp}?text=`
const norm = (t) => (t || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim()
const decodifica = (href) => decodeURIComponent(String(href).split('?text=')[1] ?? '')

test.describe('Checklist §11 — mobile 360px', () => {
  test('abre em 360px sem rolagem horizontal', async ({ page }) => {
    await page.goto('/')
    const w = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(w).toBeLessThanOrEqual(360)
  })

  test('textos visíveis sem travessão, sem bastidor de preview e preço do card alinhado ao "a partir de"', async ({ page }) => {
    await page.goto('/')
    const txt = await page.locator('body').innerText()
    expect(txt).not.toMatch(/—/) // regra do dono: travessão não aparece em texto visível
    expect(txt).not.toMatch(/preview|fechamento|liberar as|referência do|validação do/i)
    expect(txt).not.toMatch(/\bV8\b|\bV10\b|tosse dos canis|climatiz|pernoite monitorado|todo dia/i)
    // card padrão é o porte P: banho R$ 70, igual ao "a partir de R$ 70" do hero e do FAQ
    expect(norm(await page.locator('[data-servico="banho"] .valor').innerText())).toBe(norm(brl(SERVICOS[0].preco.P)))
    expect(norm(await page.locator('.hero .sub').innerText())).toContain('Santa Cruz do Sul')
  })

  test('hero comunica serviço + cidade + CTA sem precisar rolar', async ({ page }) => {
    await page.goto('/')
    const h1 = page.locator('h1')
    await expect(h1).toBeVisible()
    const box = await h1.boundingBox()
    expect(box.y + box.height).toBeLessThan(800)

    const cta = page.getByRole('link', { name: 'Agendar banho', exact: true })
    await expect(cta).toBeVisible()
    const cb = await cta.boundingBox()
    expect(cb.y + cb.height).toBeLessThan(800)

    await expect(page.locator('.hero .sub')).toContainText('Santa Cruz do Sul')
  })

  test('preço visível em todos os cards, sempre "a partir de"', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('.card')).toHaveCount(SERVICOS.length)
    for (const s of Object.values(SERVICOS)) {
      const card = page.locator(`[data-servico="${s.id}"]`)
      await expect(card.locator('.a-partir')).toHaveText('a partir de')
      expect(norm(await card.locator('.valor').textContent())).toMatch(/^R\$ \d+$/)
    }
    // nunca "consultar"
    expect(norm(await page.locator('#servicos').innerText())).not.toMatch(/consultar/i)
  })

  test('seletor P/M/G atualiza preço, duração e mensagem do WhatsApp', async ({ page }) => {
    await page.goto('/')
    for (const s of Object.values(SERVICOS)) {
      const card = page.locator(`[data-servico="${s.id}"]`)
      for (const p of ['P', 'M', 'G']) {
        await card.locator(`.chip[data-porte="${p}"]`).click()
        await expect(card.locator(`.chip[data-porte="${p}"]`)).toHaveAttribute('aria-pressed', 'true')
        expect(norm(await card.locator('.valor').textContent())).toBe(norm(brl(s.preco[p])))
        const dur = s.dur[p]
        expect(norm(await card.locator('.duracao').textContent())).toBe(
          dur ? `· cerca de ${fmtDur(dur)}` : '· por diária',
        )
        const href = await card.locator('a.js-wa').getAttribute('href')
        expect(href.startsWith(waBase)).toBe(true)
        expect(decodifica(href)).toBe(s.msg.replace('{X}', p))
      }
    }
  })

  test('todo botão de agendar abre o WhatsApp certo com a mensagem certa', async ({ page }) => {
    await page.goto('/')
    const hrefs = await page.locator('a[href*="wa.me"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')))
    expect(hrefs.length).toBeGreaterThanOrEqual(9) // header, hero, 5 cards, local, cta, flutuante
    for (const h of hrefs) {
      expect(h.startsWith(waBase)).toBe(true)
      expect(decodifica(h).length).toBeGreaterThan(15)
    }
    // flutuante, header, local e CTA final = mensagem genérica
    expect(decodifica(await page.locator('.wa-float').getAttribute('href'))).toBe(WA_GENERICO)
    expect(decodifica(await page.locator('.header .btn').getAttribute('href'))).toBe(WA_GENERICO)
    // hero = banho no porte P (mesmo padrão "a partir de" dos cards)
    expect(decodifica(await page.locator('.hero .btn-primario').getAttribute('href'))).toBe(
      SERVICOS[0].msg.replace('{X}', 'P'),
    )
  })

  test('botão flutuante visível o tempo todo e sem cobrir o fim da página', async ({ page }) => {
    await page.goto('/')
    const flut = page.locator('.wa-float')
    await expect(flut).toBeVisible()
    const fb = await flut.boundingBox()
    expect(fb.y + fb.height).toBeLessThanOrEqual(800)
    expect(fb.x + fb.width).toBeLessThanOrEqual(360)

    const pb = await page.evaluate(() => parseFloat(getComputedStyle(document.body).paddingBottom))
    expect(pb).toBeGreaterThanOrEqual(80) // folga pro flutuante no mobile

    await page.locator('.rodape').scrollIntoViewIfNeeded()
    await expect(flut).toHaveClass(/is-hidden/) // some no rodapé
  })

  test('FAQ abre/fecha, um por vez, toque confortável', async ({ page }) => {
    await page.goto('/')
    const faq = page.locator('.faq details')
    await expect(faq).toHaveCount(FAQ.length)

    const sums = page.locator('.faq summary')
    for (let i = 0; i < FAQ.length; i++) {
      const b = await sums.nth(i).boundingBox()
      expect(b.height).toBeGreaterThanOrEqual(48)
    }
    await sums.nth(0).click()
    await expect(faq.nth(0)).toHaveAttribute('open', '')
    await expect(faq.nth(0).locator('.resposta')).toBeVisible()

    await sums.nth(1).click()
    await expect(faq.nth(1)).toHaveAttribute('open', '')
    await expect(faq.nth(0)).not.toHaveAttribute('open', '') // um por vez
  })

  test('fotos adequadas: alt descritivo, sem cachorro triste/gaiola', async ({ page }) => {
    await page.goto('/')
    const imgs = await page.$$eval('img', (els) =>
      els.map((i) => ({
        alt: i.getAttribute('alt') || '',
        loading: i.getAttribute('loading'),
        fetch: i.getAttribute('fetchpriority'),
        srcset: i.getAttribute('srcset'),
        w: i.getAttribute('width'),
        h: i.getAttribute('height'),
      })),
    )
    expect(imgs.length).toBeGreaterThan(10)
    for (const i of imgs) {
      expect(i.alt.trim().length).toBeGreaterThan(10)
      expect(i.alt).not.toMatch(/triste|sujo|gaiola/i)
      expect(i.srcset).toBeTruthy()
      expect(i.w).toBeTruthy()
      expect(i.h).toBeTruthy()
    }
    // só o mosaico do hero é eager (3 fotos); o resto é lazy
    const eager = imgs.filter((i) => i.loading !== 'lazy')
    expect(eager.length).toBe(3)
    expect(eager[0].fetch).toBe('high')
  })

  test('nome, cores, Instagram, endereço e horários do cliente aplicados', async ({ page }) => {
    await page.goto('/')
    const html = await page.content()
    expect(html).toContain(CLIENTE.nome)
    expect(html).toContain('@vilaencantada.pet')
    expect(html).toContain('Rua Ernesto Alves, 1244')
    expect(html).toContain('96810-346')
    expect(html).toContain('8h30')
    expect(html).toContain('13h30')
    expect(await page.locator('meta[name="theme-color"]').getAttribute('content')).toBe('#C2255C')
    expect(await page.locator('link[rel="canonical"]').getAttribute('href')).toBe(CLIENTE.site)
  })

  test('carrega rápido: sem vídeo, imagens leves, LCP no alvo', async ({ page }) => {
    await page.goto('/')
    expect(await page.locator('video').count()).toBe(0)
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    await page.waitForTimeout(1500)

    const bytes = await page.evaluate(() =>
      performance.getEntriesByType('resource')
        .filter((r) => r.name.includes('/img/'))
        .reduce((s, r) => s + (r.transferSize || 0), 0),
    )
    expect(bytes).toBeLessThan(700 * 1024)

    const lcp = await page.evaluate(() => new Promise((res) => {
      const po = new PerformanceObserver((l) => {
        const es = l.getEntries()
        if (es.length) res(Math.round(es[es.length - 1].startTime))
      })
      po.observe({ type: 'largest-contentful-paint', buffered: true })
      setTimeout(() => res(null), 3000)
    }))
    expect(lcp).not.toBeNull()
    expect(lcp).toBeLessThan(2500)
  })
})

test.describe('SEO / AEO / GEO (spec §9)', () => {
  test('title, meta description, OG e canonical', async ({ page }) => {
    await page.goto('/')
    const title = await page.title()
    expect(title.length).toBeLessThanOrEqual(60)
    expect(title).toContain('Vila Encantada')

    const desc = await page.locator('meta[name="description"]').getAttribute('content')
    expect(desc.length).toBeGreaterThanOrEqual(150)
    expect(desc.length).toBeLessThanOrEqual(160)
    expect(desc).toContain('R$ 70')
    expect(desc).toContain('WhatsApp')

    expect(await page.locator('html').getAttribute('lang')).toBe('pt-BR')
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href')
    expect(await page.locator('meta[property="og:url"]').getAttribute('content')).toBe(canonical)
    expect(await page.locator('meta[property="og:image"]').getAttribute('content')).toMatch(/\.jpg$/)
    expect(await page.locator('meta[property="og:locale"]').getAttribute('content')).toBe('pt_BR')
    expect(await page.locator('meta[name="twitter:card"]').getAttribute('content')).toBe('summary_large_image')
  })

  test('estrutura semântica: um H1, seções com heading, sem pular nível', async ({ page }) => {
    await page.goto('/')
    const tags = await page.$$eval('h1,h2,h3', (els) => els.map((e) => e.tagName))
    expect(tags.filter((t) => t === 'H1')).toHaveLength(1)
    let anterior = 0
    for (const t of tags) {
      const nivel = Number(t[1])
      if (anterior) expect(nivel).toBeLessThanOrEqual(anterior + 1)
      anterior = nivel
    }
    for (const secao of ['inicio', 'servicos', 'daycare', 'porque', 'galeria', 'prova', 'faq', 'local']) {
      await expect(page.locator(`#${secao}`)).toHaveCount(1)
    }
    await expect(page.locator('main')).toHaveCount(1)
    await expect(page.locator('footer address')).toBeVisible()
    expect(await page.locator('table.horarios caption').innerText()).toBe('Horários de funcionamento')
  })

  test('JSON-LD: LocalBusiness + Service com preço + FAQPage espelhando o FAQ', async ({ page }) => {
    await page.goto('/')
    const blocos = await page.$$eval('script[type="application/ld+json"]', (els) =>
      els.map((e) => JSON.parse(e.textContent)),
    )

    const local = blocos.find((b) => b['@type'] === 'LocalBusiness')
    expect(local).toBeTruthy()
    expect(local.name).toBe(CLIENTE.nome)
    expect(local.telephone).toBe(`+${CLIENTE.whatsapp}`)
    expect(local.address.streetAddress).toBe('Rua Ernesto Alves, 1244')
    expect(local.address.addressLocality).toBe('Santa Cruz do Sul')
    expect(local.geo.latitude).toBeCloseTo(CLIENTE.geo.lat, 3)
    expect(local.openingHoursSpecification).toHaveLength(3)
    expect(local.priceRange).toMatch(/R\$/)

    const servicos = blocos.filter((b) => b['@type'] === 'Service')
    expect(servicos).toHaveLength(SERVICOS.length)
    SERVICOS.forEach((s, i) => {
      expect(servicos[i].offers.price).toBe(s.preco.P) // preço do schema = menor preço visível
      expect(servicos[i].offers.priceCurrency).toBe('BRL')
      expect(servicos[i].provider['@id']).toBe(local['@id'])
    })

    const faq = blocos.find((b) => b['@type'] === 'FAQPage')
    expect(faq.mainEntity.map((q) => q.name)).toEqual(FAQ.map((q) => q.p))
    expect(faq.mainEntity.map((q) => q.acceptedAnswer.text)).toEqual(FAQ.map((q) => q.r))

    // nunca inventar nota/avaliação
    expect(JSON.stringify(blocos)).not.toMatch(/AggregateRating|aggregateRating/)
  })

  test('FAQ com resposta direta na primeira frase', async ({ page }) => {
    await page.goto('/')
    for (const q of FAQ) {
      const primeira = q.r.split(/[.!?]/)[0].trim()
      expect(primeira.split(' ').length).toBeLessThanOrEqual(40)
      expect(primeira.length).toBeGreaterThan(10)
    }
  })

  test('robots.txt, llms.txt e sitemap.xml na raiz, sem placeholder', async ({ request }) => {
    for (const arquivo of ['robots.txt', 'llms.txt', 'sitemap.xml']) {
      const r = await request.get(`/${arquivo}`)
      expect(r.status(), arquivo).toBe(200)
      const txt = await r.text()
      expect(txt).not.toMatch(/\[DOMINIO\]|\[NOME|\[TELEFONE\]|\[ENDEREÇO|\[BAIRRO\]|\[CIDADE/)
      if (arquivo !== 'sitemap.xml') expect(txt).toContain('Vila Encantada')
    }
    const robots = await (await request.get('/robots.txt')).text()
    for (const bot of ['GPTBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended', 'OAI-SearchBot']) {
      expect(robots).toContain(`User-agent: ${bot}`)
    }
    expect(robots).toContain(`Sitemap: ${CLIENTE.site}sitemap.xml`)
    const sitemap = await (await request.get('/sitemap.xml')).text()
    expect(sitemap).toContain(`<loc>${CLIENTE.site}</loc>`)
    expect(sitemap).toContain('2026-12-18')
  })
})

test.describe('Acessibilidade (spec §10)', () => {
  test('axe: nenhuma violação grave ou crítica (WCAG 2.1 AA)', async ({ page }) => {
    await page.goto('/')
    const r = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()
    const graves = r.violations.filter((v) => ['serious', 'critical'].includes(v.impact))
    expect(graves.map((v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.length} nó(s)`)).toEqual([])
  })

  test('foco visível e alvo de toque mínimo 44px', async ({ page }) => {
    await page.goto('/')
    const chip = page.locator('.chip').first()
    await chip.focus()
    const outline = await chip.evaluate((e) => getComputedStyle(e).outlineStyle)
    expect(outline).not.toBe('none')
    const b = await chip.boundingBox()
    expect(b.height).toBeGreaterThanOrEqual(44)

    await page.locator('.faq summary').first().focus()
    const o2 = await page.locator('.faq summary').first().evaluate((e) => getComputedStyle(e).outlineStyle)
    expect(o2).not.toBe('none')
  })

  test('preço atualizado é anunciado (aria-live)', async ({ page }) => {
    await page.goto('/')
    const vivos = await page.locator('[aria-live="polite"]').count()
    expect(vivos).toBe(SERVICOS.length)
  })
})

test.describe('Movimento reduzido', () => {
  test.use({ reducedMotion: 'reduce' })

  test('conteúdo aparece sem animação', async ({ page }) => {
    await page.goto('/')
    const opacidade = await page.locator('#servicos h2').evaluate((e) => getComputedStyle(e).opacity)
    expect(opacidade).toBe('1')
    const comportamento = await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)
    expect(comportamento).toBe('auto')
  })
})

test.describe('Sem JavaScript (crawler sem renderização)', () => {
  test.use({ javaScriptEnabled: false })

  test('preços, FAQ e links de WhatsApp estão no HTML', async ({ page }) => {
    await page.goto('/')
    // preço de cada card já no HTML (porte P, o do "a partir de")
    for (const s of Object.values(SERVICOS)) {
      const card = page.locator(`[data-servico="${s.id}"]`)
      expect(norm(await card.locator('.valor').textContent())).toBe(norm(brl(s.preco.P)))
      expect(norm(await card.locator('.duracao').textContent())).toBe(
        s.dur.P ? `· cerca de ${fmtDur(s.dur.P)}` : '· por diária',
      )
      const href = await card.locator('a.js-wa').getAttribute('href')
      expect(decodifica(href)).toBe(s.msg.replace('{X}', 'P'))
    }
    // FAQ inteiro como texto
    for (const q of FAQ) {
      await expect(page.locator('.faq summary', { hasText: q.p })).toHaveCount(1)
    }
    // prova social e horários no HTML
    await expect(page.locator('#prova')).toContainText('+5 mil')
    await expect(page.locator('.horarios')).toContainText('8h30–12h e 13h30–18h')
  })
})
