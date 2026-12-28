import { chromium } from 'playwright'
import { serve } from '../scripts/server.mjs'
import { names } from '../packages/ui/index.js'
import assert from 'node:assert/strict'
const server = serve(4189)
const b = await chromium.launch()
try {
  const p = await b.newPage({
    viewport: { width: 320, height: 700 },
    hasTouch: true,
  })
  await p.goto('http://127.0.0.1:4189/JIT-Form/')
  await p.click('#language')
  await p.click('#drawer')
  await p.locator('nav a').nth(11).click()
  await p.waitForSelector('#kind')
  for (const n of names) {
    await p.selectOption('#kind', n)
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      n,
    )
  }
  await p.emulateMedia({ forcedColors: 'active' })
  await p.selectOption('#kind', 'Checkbox')
  await p.locator('#preview input').press('Space')
  assert(!(await p.locator('#preview input').isChecked()))
  console.log(
    'Touch drawer, 49 compact English previews and forced-color input passed',
  )
} finally {
  await b.close()
  server.close()
}
