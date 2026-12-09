import assert from 'node:assert/strict'
import { readFile, readdir, stat, access } from 'node:fs/promises'
import path from 'node:path'
import { origin } from './site-config.mjs'

const root = await readFile('dist/index.html', 'utf8')
const portfolio = await readFile('dist/portfolio/index.html', 'utf8')
for (const [route, html] of [['/', root], ['/portfolio/', portfolio]]) {
  assert(html.includes('<title>Aryan Maheshwari</title>'))
  assert(html.includes(`rel="canonical" href="${origin}${route}"`))
  assert(html.includes('application/ld+json'))
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])
  assert.equal(schema['@graph'][0].name, 'Aryan Maheshwari')
  assert(html.includes('og:image'))
}
assert(portfolio.includes('data-prerendered="true"'))
for (const content of ['Aryan Maheshwari', 'Isthmus', 'The Big Screen', 'Wisconsin Racing', 'HG Insights', 'SPANLAB', 'Aeries Technology', 'Software Engineering Intern']) assert(portfolio.includes(content), `Missing static content: ${content}`)
assert.equal((portfolio.match(/class="company-card /g) || []).length, 3)
assert((await readFile('dist/robots.txt', 'utf8')).includes(`${origin}/sitemap.xml`))
assert((await readFile('dist/sitemap.xml', 'utf8')).includes(`${origin}/portfolio/`))
for (const match of (root + portfolio).matchAll(/(?:src|href)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
  const url = match[1]
  if (url === '/' || url === '/portfolio/') continue
  await access(path.join('dist', url))
}
async function checkSize(folder) {
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    const file = path.join(folder, entry.name)
    if (entry.isDirectory()) await checkSize(file)
    else assert((await stat(file)).size <= 25 * 1024 * 1024, `Exceeds Cloudflare asset limit: ${file}`)
  }
}
await checkSize('dist')
await access('dist/favicon-96.png')
await access('dist/social-card.png')
console.log('Site checks passed: static content, metadata, links, schema, sitemap, icons, and asset sizes.')
