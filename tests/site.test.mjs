import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, mkdirSync, existsSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright-core'
import { preview } from '../tools/preview.mjs'
const entries = JSON.parse(readFileSync('src/data/tmode/media.json'))
const dirs = ['', 'attributes/', 'skills/', 'combat/', 'project/', 'archive/']
const routes = [
  '/',
  ...dirs.map((d) => '/works/tmode/' + d),
  '/articles/',
  '/articles/my-first-game/',
]
const originals = [
  'Home.html',
  ...['overview', 'build', 'gear', 'dungeon', 'project', 'archive'].map(
    (s) => 'index.html#' + s,
  ),
  'Articles.html',
  'FirstGame.html',
]
const baseline = process.env.BASELINE
test('local asset references', () => {
  assert.equal(new Set(entries.map((e) => e.id)).size, entries.length)
  for (const row of entries)
    for (const file of [row.file, row.thumb, row.preview].filter(Boolean))
      assert.ok(existsSync('dist/' + file), file)
})
test('portfolio', async (t) => {
  const server = await preview({
    server: { host: '127.0.0.1', port: 4379 },
    logLevel: 'silent',
  })
  t.after(() => server.stop())
  const base = 'http://127.0.0.1:' + server.port
  const browser = await chromium.launch(
    process.env.EDGE_PATH
      ? { executablePath: process.env.EDGE_PATH }
      : { channel: 'msedge' },
  )
  t.after(() => browser.close())
  mkdirSync('reports', { recursive: true })
  const errors = new Set()
  for (const w of [1440, 390]) {
    const page = await browser.newPage({
      viewport: { width: w, height: 980 },
      reducedMotion: 'reduce',
    })
    page.setDefaultTimeout(2600)
    page.on('pageerror', (e) => errors.add(e.stack))
    page.on('response', (r) => {
      if (r.status() >= 400) errors.add(r.url())
    })
    for (const [i, path] of routes.entries()) {
      await t.test(w + ' ' + path, async () => {
        const metrics = () =>
          page.evaluate(() =>
            [
              ...document.querySelectorAll(
                'header,main,section:not([hidden]),footer',
              ),
            ].map((e) => [
              e.tagName,
              e.offsetHeight,
              e.offsetWidth,
              e.innerText.replace(/\s/g, '').length,
            ]),
          )
        let old
        if (baseline) {
          const [f, h] = originals[i].split('#')
          await page.goto(
            pathToFileURL(baseline + '/' + f).href + (h ? '#' + h : ''),
          )
          await page.evaluate(() =>
            window.scrollTo({ top: 0, behavior: 'instant' }),
          )
          await page.waitForTimeout(120)
          old = await metrics()
          await page.screenshot({ path: 'reports/old' + w + '-' + i + '.png' })
        }
        await page.goto(base + path)
        await page.waitForTimeout(120)
        const current = await metrics()
        // The approved 12-shot gallery supersedes the old overview dimensions.
        if (old && i !== 1) assert.deepEqual(current, old)
        await page.screenshot({ path: 'reports/page' + w + '-' + i + '.png' })
        assert.equal(
          await page.evaluate(
            () => document.documentElement.scrollWidth - innerWidth,
          ),
          0,
        )
        if (i > 0 && i <= 6) {
          assert.equal(await page.locator('.chap a').count(), 6)
          assert.equal(
            await page.locator('.chap a[aria-current]').getAttribute('href'),
            path,
          )
          assert.equal(
            await page.locator('#forward').getAttribute('href'),
            routes[(i % 6) + 1],
          )
        }
        const click = async (selector) =>
          page.evaluate((s) => document.querySelector(s).click(), selector)
        const clickAll = async (selector) =>
          page.evaluate(
            (s) => document.querySelectorAll(s).forEach((b) => b.click()),
            selector,
          )
        if (i === 1) {
          const ids = 'T01 T04 T12 C001 C014 D007 B009 T08 rest3 D1 T06 T07'.split(' ')
          assert.equal(await page.locator('[data-shot]').count(), ids.length)
          assert.equal(await page.locator('.thumbs').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length), w === 390 ? 4 : 6)
          for (const [i,id] of ids.entries()) {
            await click('[data-shot="'+i+'"]')
            assert.equal(await page.locator('#selected button').getAttribute('data-src'), id)
            await page.locator('#selected img').evaluate(im => im.decode())
            if (i===3 || i===11) {
              await click('.shotnote .film')
              assert.equal(await page.locator('dialog video').count(),1)
              await page.keyboard.press('Escape')
            }
          }
          await click('.shotbar [data-step="1"]')
          assert.equal(await page.locator('#selected button').getAttribute('data-src'), 'T01')
          await click('#selected button')
          await page.keyboard.press('ArrowRight')
          assert.match(await page.locator('#counter248').innerText(), /2 \/ 12/)
          await page.keyboard.press('Escape')
        }
        if (i === 2) {
          await page.goto(base + path + '#sim')
          assert.ok(await page.locator('#calc249').evaluate((d) => d.open))
          const result = () => page.locator('#result strong').innerText()
          const start = await result()
          await click('[name=off]')
          assert.notEqual(await result(), start)
          await clickAll(
            '[data-power],[data-item],[data-photo],[data-set="属性"]',
          )
          await page.fill('[name=firelo]', '0')
          await page.fill('[name=firehi]', '0')
          assert.ok(!(await page.isChecked('[name=ench]')))
          await page.selectOption('#mode249', { index: 1 })
          assert.ok(await page.isEnabled('[name=ench]'))
          await click('[name=ench]')
          assert.ok(await page.isChecked('[name=ench]'))
        }
        if (i === 3) {
          await clickAll(
            '#branchTabs244 button,#steps244 button,#mix244 button,#school244 button',
          )
          assert.match(await page.locator('#meter244').textContent(), /232\.5/)
          for (const role of ['0', '1']) {
            await page.selectOption('#role244', { index: +role })
            for (const v of await page
              .locator('#pickSkill244 option')
              .evaluateAll((els) => els.map((e) => e.value))) {
              await page.selectOption('#pickSkill244', v)
              await clickAll('#chooseSchool244 button,#chooseBranch244 button')
              assert.equal(await page.locator('#stage244 svg').count(), 1)
            }
          }
        }
        if (i === 4) {
          await clickAll('[id^="tabs245-"] button')
          await click('#step245 button')
          assert.ok(await page.locator('dialog').isVisible())
          await page.keyboard.press('Escape')
        }
        if (i === 5) {
          await clickAll('.path247 button')
          assert.match(
            await page.locator('#controls247 small').innerText(),
            /6 \/ 6/,
          )
        }
        if (i === 6) {
          assert.equal(await page.locator('.library button').count(), 20)
          await page.fill('#query248', 'B012')
          assert.equal(await page.locator('.library button').count(), 1)
          await page.fill('#query248', '')
          await click('#group248')
          await page.evaluate(() => {
            const b = document.querySelector('#more')
            for (let i = 0; i < 24 && !b.hidden; i++) b.click()
          })
          assert.equal(
            await page.locator('.library button').count(),
            entries.length,
          )
          await click('[data-src=VSwap]')
          assert.equal(await page.locator('dialog video').count(), 1)
          await page.keyboard.press('Escape')
          await page.waitForSelector('dialog video', { state: 'detached' })
        }
        if (i === 8)
          assert.equal(
            await page.locator('.signature').innerText(),
            '—— kfkssq',
          )
      })
    }
    await page.close()
  }
  const p = await browser.newPage()
  await p.goto(base + '/index.html#notes')
  await p.waitForURL('**/articles/my-first-game/', { timeout: 4000 })
  await p.goto(base + '/')
  assert.equal(await p.locator('.cover video').count(), 1)
  assert.deepEqual([...errors], [])
})
