/* Screenshots de verificação do preview: mobile 360px e desktop.
   Uso: iniciar `npm run preview -- --port 4173` e depois `node tools/shots.mjs` */
import { chromium } from '@playwright/test'

const url = process.argv[2] || 'http://localhost:4173/'
const browser = await chromium.launch()

const mobile = await browser.newPage({ viewport: { width: 360, height: 800 }, deviceScaleFactor: 2 })
await mobile.goto(url, { waitUntil: 'networkidle' })
await mobile.waitForTimeout(800)
await mobile.screenshot({ path: 'test-results/shot-mobile-topo.png' })
await mobile.locator('#servicos').scrollIntoViewIfNeeded()
await mobile.waitForTimeout(600)
await mobile.screenshot({ path: 'test-results/shot-mobile-servicos.png' })
await mobile.locator('#daycare').scrollIntoViewIfNeeded()
await mobile.waitForTimeout(600)
await mobile.screenshot({ path: 'test-results/shot-mobile-daycare.png' })
await mobile.locator('#faq').scrollIntoViewIfNeeded()
await mobile.waitForTimeout(600)
await mobile.screenshot({ path: 'test-results/shot-mobile-faq.png' })
await mobile.locator('#local').scrollIntoViewIfNeeded()
await mobile.waitForTimeout(2500)
await mobile.screenshot({ path: 'test-results/shot-mobile-local.png' })
await mobile.screenshot({ path: 'test-results/shot-mobile-inteiro.png', fullPage: true })

const desktop = await browser.newPage({ viewport: { width: 1280, height: 900 } })
await desktop.goto(url, { waitUntil: 'networkidle' })
await desktop.waitForTimeout(800)
await desktop.screenshot({ path: 'test-results/shot-desktop-topo.png' })
await desktop.locator('#servicos').scrollIntoViewIfNeeded()
await desktop.waitForTimeout(600)
await desktop.screenshot({ path: 'test-results/shot-desktop-servicos.png' })

await browser.close()
console.log('screenshots em test-results/')
