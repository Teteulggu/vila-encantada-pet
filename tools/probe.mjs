import { chromium } from '@playwright/test'

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 360, height: 800 } })
await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' })
await page.locator('#servicos').scrollIntoViewIfNeeded()
await page.waitForTimeout(500)
const info = await page.evaluate(() => {
  const h = document.querySelector('.header')
  const cs = getComputedStyle(h)
  return {
    bg: cs.backgroundColor,
    z: cs.zIndex,
    backdrop: cs.backdropFilter || cs.webkitBackdropFilter,
    rect: h.getBoundingClientRect().toJSON(),
    floatRect: document.querySelector('.wa-float').getBoundingClientRect().toJSON(),
    floatPad: getComputedStyle(document.querySelector('.wa-float')).padding,
  }
})
console.log(JSON.stringify(info, null, 2))
await page.screenshot({ path: 'test-results/probe-header.png', clip: { x: 0, y: 0, width: 360, height: 140 } })
await browser.close()
