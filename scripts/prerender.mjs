import { createServer } from 'vite'
import { readFile, writeFile, mkdir, readdir, unlink } from 'node:fs/promises'
import path from 'node:path'
import { metadata, origin } from './site-config.mjs'

const dist = path.resolve('dist')
const template = await readFile(path.join(dist, 'index.html'), 'utf8')
const head = route => template.replace(/<!-- seo:start -->[\s\S]*?<!-- seo:end -->/, `<!-- seo:start -->\n    ${metadata(route)}\n    <!-- seo:end -->`)
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
try {
  const { renderPortfolio } = await server.ssrLoadModule('/src/entry-portfolio.tsx')
  const html = head('/portfolio/').replace('<div id="root"></div>', `<div id="root" data-prerendered="true">${renderPortfolio()}</div>`)
  await mkdir(path.join(dist, 'portfolio'), { recursive: true })
  await writeFile(path.join(dist, 'portfolio/index.html'), html)
} finally {
  await server.close()
}

const landing = `<div class="room-loading"><article><h1>Aryan Maheshwari</h1><p>Software engineer studying Computer Science &amp; Data Science at UW–Madison.</p><p>AI, full-stack applications, data pipelines, and embedded systems.</p><p><a href="/portfolio/">Read my portfolio, experience, and projects</a> · <a href="/resume.pdf">Download résumé</a></p><p>The interactive room loads with JavaScript. The portfolio also works without it.</p></article></div>`
await writeFile(path.join(dist, 'index.html'), head('/').replace('<div id="root"></div>', `<div id="root">${landing}</div>`))
await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`)
await writeFile(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${origin}/</loc></url><url><loc>${origin}/portfolio/</loc></url></urlset>\n`)
await writeFile(path.join(dist, '404.html'), '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found | Aryan Maheshwari</title></head><body><h1>Page not found.</h1><p><a href="/portfolio/">View Aryan Maheshwari’s portfolio</a> or <a href="/">visit the room</a>.</p></body></html>')

// Historical local assets are not part of the current site. Keep the originals
// in the workspace, but don't deploy unused models or uncompressed duplicates.
async function prune(folder = dist) {
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    const filename = path.join(folder, entry.name)
    if (!filename.startsWith(`${dist}${path.sep}`)) throw new Error('Invalid build output path')
    if (entry.isDirectory()) { await prune(filename); continue }
    const relative = path.relative(dist, filename).replaceAll(path.sep, '/')
    const unusedModel = relative.startsWith('models/') && relative !== 'models/studio-desk-album.glb'
    const legacyArt = relative.startsWith('art/') || relative === 'cozy-desk.png'
    const originalImage = /^(comic|big-screen|isthmus|racing)\/.+\.png$/.test(relative)
    if (unusedModel || legacyArt || originalImage) await unlink(filename)
  }
}
await prune()
console.log('Generated static /portfolio/, metadata, sitemap, robots.txt, and 404 page.')
