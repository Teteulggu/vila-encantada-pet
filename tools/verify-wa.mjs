/* Confere 1 a 1 todos os links de WhatsApp do HTML renderizado:
   node tools/verify-wa.mjs [url]  (precisa do preview rodando) */
import { chromium } from '@playwright/test'

const url = process.argv[2] || 'http://localhost:4173/'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 360, height: 800 } })
await page.goto(url, { waitUntil: 'load', timeout: 60000 })

const links = await page.locator('a[href*="wa.me"]').evaluateAll((as) => as.map((a) => {
  const sec = a.closest('[data-servico], section, header, footer')
  const onde = sec?.dataset?.servico || sec?.id || sec?.tagName?.toLowerCase()
  return { onde, txt: (a.textContent || '').replace(/\s+/g, ' ').trim(), href: a.getAttribute('href') }
}))

let bad = 0
for (const [i, { onde, txt, href }] of links.entries()) {
  const u = new URL(href)
  const num = u.pathname.replace(/^\//, '')
  const msg = u.searchParams.get('text') || ''
  const ok = num === '5551991438709' && msg.length > 15
  if (!ok) bad++
  console.log(`${ok ? 'OK ' : 'ERR'} #${i + 1} [${onde}] "${txt}" -> ${num} :: ${msg}`)
}

// rodapé: telefone exibido e link tel:
const tel = await page.locator('.rodape a[href^="tel:"]').evaluateAll((as) => as.map((a) => ({ txt: a.textContent.trim(), href: a.getAttribute('href') })))
for (const t of tel) {
  const ok = t.txt === '(51) 99143-8709' && t.href === 'tel:+5551991438709'
  if (!ok) bad++
  console.log(`${ok ? 'OK ' : 'ERR'} rodapé tel: ${t.txt} -> ${t.href}`)
}

console.log(`\n${links.length} botões WhatsApp, ${bad} problemas`)
await browser.close()
process.exit(bad ? 1 : 0)
