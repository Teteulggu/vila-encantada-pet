/* Verifica header/logo/mapa no site ao vivo (ou local): node tools/verify-live.mjs [url] */
import { chromium } from '@playwright/test'

const url = process.argv[2] || 'http://localhost:4173/'
const browser = await chromium.launch()

for (const vp of [{ width: 360, height: 800 }, { width: 1280, height: 900 }]) {
  const page = await browser.newPage({ viewport: vp })
  await page.goto(url, { waitUntil: 'load', timeout: 60000 })
  await page.waitForTimeout(1500)
  const r = await page.evaluate(() => {
    const q = (s) => document.querySelector(s)
    const rect = (s) => { const e = q(s); if (!e) return null; const b = e.getBoundingClientRect(); return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) } }
    const logo = q('.logo')
    const img = q('.logo img')
    const ir = img?.getBoundingClientRect()
    const lr = logo?.getBoundingClientRect()
    return {
      overflowX: document.documentElement.scrollWidth - window.innerWidth,
      eyebrow: document.querySelectorAll('.eyebrow').length,
      logoImg: ir && { x: Math.round(ir.x), y: Math.round(ir.y), w: Math.round(ir.width), h: Math.round(ir.height) },
      logoBox: lr && { x: Math.round(lr.x), y: Math.round(lr.y), w: Math.round(lr.width), h: Math.round(lr.height) },
      logoImgNaMesmaLinha: !!(ir && lr && ir.top >= lr.top - 2 && ir.bottom <= lr.bottom + 2 && ir.left < lr.right),
      mapa: rect('.mapa'),
      mapaSrc: q('.mapa')?.src.slice(0, 60),
      navVisivel: getComputedStyle(q('.nav')).display !== 'none',
      h1: document.querySelector('h1')?.textContent.slice(0, 30),
    }
  })
  console.log(vp.width + 'px →', JSON.stringify(r))
  await page.close()
}
await browser.close()
