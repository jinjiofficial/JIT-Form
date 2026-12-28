import { chromium, firefox, webkit } from 'playwright'
import { serve } from '../scripts/server.mjs'
import { names } from '../packages/ui/index.js'
import { pages } from '../apps/docs/pages.js'
import { mkdirSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const server = serve(4188),
  url = 'http://127.0.0.1:4188/JIT-Form/'
const errors = []
mkdirSync('reports', { recursive: true })
async function run(engine) {
  const browser = await engine.launch()
  try {
    const page = await browser.newPage({ viewport: { width: 1366, height: 920 } })
    page.setDefaultTimeout(4500)
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.request().resourceType() + ':' + r.url())
    })
    const q = (s) => page.locator(s)
    const go = async (id) => {
      await page.goto(url + '#' + id)
      await q('.page.' + id).waitFor()
      await page.evaluate(() => document.fonts.ready)
    }
    const axe = async (name, scope = 'body') => {
      const issues = await page.evaluate(
        async (scope) =>
          (
            await window.axe.run(document.querySelector(scope), {
              runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
            })
          ).violations.map((v) => [v.id, v.nodes.map((n) => [n.target, n.failureSummary])]),
        scope,
      )
      if (issues.length) errors.push([name, issues])
    }
    await go('overview')
    await page.waitForTimeout(420)
    assert(
      await page.evaluate(
        () =>
          document.fonts.check('700 60px "JIT Sans"') &&
          [...document.fonts].some((f) => f.family.includes('JIT Sans') && f.status === 'loaded'),
      ),
    )
    if (engine === chromium) {
      console.log(
        'local navigation + resource timing',
        await page.evaluate(() => ({
          loadMs: performance.getEntriesByType('navigation')[0].loadEventEnd,
          bytes: performance.getEntriesByType('resource').reduce((n, r) => n + r.encodedBodySize, 0),
          paint: performance.getEntriesByName('first-contentful-paint')[0]?.startTime,
        })),
      )
      await page.screenshot({ path: 'reports/overview.png' })
      await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' })
      for (const theme of ['light', 'dark']) {
        if (theme === 'dark') await q('#theme').click()
        for (const [id] of pages) {
          await go(id)
          await page.waitForTimeout(395)
          await axe(theme + '/' + id)
          const targets = await page
            .locator('a[href^="#"]')
            .evaluateAll((els) => els.map((a) => a.hash.slice(1).split('/')[0]))
          for (const k of targets) assert(k === 'main' || pages.some((p) => p[0] === k), k)
        }
      }
      await q('#theme').click()
      for (const w of [320, 390, 768, 1024]) {
        await page.setViewportSize({ width: w, height: 840 })
        for (const [id] of pages) {
          await go(id)
          if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth))
            errors.push('overflow ' + w + ' ' + id)
          if (id === 'overview' && w === 390) {
            await page.waitForTimeout(425)
            await page.screenshot({ path: 'reports/mobile.png' })
          }
        }
      }
      await page.setViewportSize({ width: 1366, height: 920 })
      await go('downloads')
      for (const a of await q('a[download]').all()) {
        const [d] = await Promise.all([page.waitForEvent('download'), a.click()])
        assert.equal(await d.failure(), null)
      }
    }
    await q('#language').click()
    assert.equal(await q('html').getAttribute('lang'), 'en')
    await page.keyboard.press('Control+k')
    await q('#search input').fill('motion')
    await page.keyboard.press('Enter')
    await q('#effect').waitFor()
    for (const n of ['fade', 'slide', 'scale', 'press', 'expand', 'selection']) {
      await q('#effect').selectOption(n)
      await q('#play').click()
      assert((await q('#motionCode').innerText()).includes('jf-' + n))
    }
    await q('#reduce').check()
    assert.equal(await q('#sample').evaluate((el) => getComputedStyle(el).animationName), 'none')
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await q('#reduce').uncheck()
    assert.equal(await q('#sample').evaluate((el) => getComputedStyle(el).animationName), 'none')
    await go('playground')
    console.log('language', await q('html').getAttribute('lang'))
    const pick = (n) => q('#kind').selectOption({ label: n })
    for (const n of names) {
      await pick(n)
      assert((await q('#preview .jf').count()) === 1)
      assert((await q('#source').textContent()).length > 100)
      if (engine === chromium) await axe(n, '#preview')
    }
    await pick('Tabs')
    await q('[role=tab]').first().focus()
    await page.keyboard.press('ArrowRight')
    assert.equal(await q('[role=tabpanel]').textContent(), 'Files')
    await pick('Modal')
    await q('#preview button').first().click()
    assert(await q('dialog[open]').count())
    await page.keyboard.press('Escape')
    await q('dialog[open]').waitFor({ state: 'hidden' })
    assert(await q('[data-action=modal]').evaluate((el) => document.activeElement === el))
    await pick('Toggle Switch')
    await q('[role=switch]').focus()
    await page.keyboard.press('Space')
    assert(!(await q('[role=switch]').isChecked()))
    await pick('Password Input')
    await q('[data-action=eye]').click()
    assert.equal(await q('#preview input').getAttribute('type'), 'text')
    await pick('Accordion')
    await q('[data-action=expand]').click()
    assert(!(await q('.fold').evaluate((el) => el.inert)))
    await pick('Split Button')
    await q('[data-action=menu]').click()
    await q('.floating').waitFor()
    await page.keyboard.press('Escape')
    assert(await q('.floating').isHidden())
    await q('#mode').selectOption('dark')
    await q('#state').selectOption('Disabled')
    assert(await q('.jf').evaluate((el) => el.inert))
    await go('showcase')
    await q('#filter').fill('studio')
    assert.equal(await q('.entry:visible').count(), 1)
    await q('[data-demo]').nth(1).click()
    await q('#product').fill('Sample')
    assert.equal(await q('#filename').textContent(), 'Sample-x64.exe')
    await q('[data-demo]').last().click()
    await q('#quiet').check()
    assert(await q('#volume').isDisabled())
    console.log(engine.name(), 'completed')
  } finally {
    await browser.close()
  }
}
try {
  for (const engine of [chromium, firefox, webkit])
    try {
      await run(engine)
    } catch (e) {
      errors.push([engine.name(), String(e), e.stack])
      console.error(e)
    }
  writeFileSync('reports/results.json', JSON.stringify(errors, null, 2))
  console.log(errors.length, 'failures')
  if (errors.length) process.exitCode = 1
} finally {
  server.close()
}
