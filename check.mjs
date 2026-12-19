import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
const {url, locales} = JSON.parse(await readFile(new URL('release.json', import.meta.url)))
for (const path of [...locales.map(lang => lang+'/'), 'robots.txt', 'sitemap.xml']) {
  const page = new URL(path, url)
  const res = await fetch(page, {redirect:'error', signal:AbortSignal.timeout(20000)})
  assert.equal(res.status, 200, page.href)
  const body = await res.text()
  if (path.endsWith('/')) assert.match(body, /<html\b/i)
  if (path === 'sitemap.xml') assert.match(body, /<urlset\b/)
  if (path === 'robots.txt') assert.ok(body.includes(url+'sitemap.xml'))
  console.log(res.status, page.href)
}
