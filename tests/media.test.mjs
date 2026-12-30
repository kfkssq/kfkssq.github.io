import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { chromium } from 'playwright-core'
import { preview } from '../tools/preview.mjs'
const json = (name) =>
  JSON.parse(readFileSync('src/data/tmode/' + name + '.json', 'utf8'))
test('all responsive sources are present', () => {
  const dims = json('sizes')
  for (const { id, file } of json('media')) {
    const check = (path) =>
      assert.ok(existsSync('dist/optimized/' + path), path)
    check('thumb/' + id + '.webp')
    if (dims[id]?.[2]) check('shot/' + id + '.webp')
    if (file.startsWith('combat245/')) {
      check(file.slice(10))
      check('posters/' + file.slice(10).replace('.mp4', '.webp'))
    }
  }
})
test('homepage, thumbnails, originals and combat videos', async (t) => {
  const server = await preview({
    server: { host: '127.0.0.1', port: 4384 },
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
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  })
  page.setDefaultTimeout(7000)
  const errors = [],
    urls = []
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url())
    urls.push(r.url())
  })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(base + '/')
  assert.match(
    await page.locator('#frame').evaluate((el) => el.currentSrc),
    /hero-2560.webp/,
  )
  assert.equal(await page.locator('video').count(), 0)
  await page.goto(base + '/works/tmode/combat/')
  await page.waitForTimeout(350)
  assert.equal(
    urls.some((u) => u.endsWith('.mp4')),
    false,
  )
  assert.equal(await page.locator('video[poster]').count(), 1)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.reload()
  await page.waitForFunction(
    () => document.querySelector('video')?.currentTime > 0,
  )
  await page.locator('#tabs245-0 button').nth(1).click()
  await page.waitForFunction(
    () =>
      document.querySelector('video')?.currentSrc.endsWith('melee.mp4') &&
      document.querySelector('video').currentTime > 0,
  )
  await page.goto(base + '/works/tmode/')
  assert.match(
    await page.locator('#selected img').evaluate((el) => el.currentSrc),
    /web249\/G001.webp/,
  )
  await page.locator('#selected button').click()
  assert.match(
    await page.locator('#original248').getAttribute('href'),
    /media\/G001.png/,
  )
  await page.goto(base + '/')
  await page.waitForFunction(
    () => document.querySelector('video')?.currentTime > 0,
  )
  assert.ok(!urls.some((u) => u.endsWith('D2.png')))
  assert.deepEqual(errors, [])
})
