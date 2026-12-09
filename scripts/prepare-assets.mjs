import sharp from 'sharp'
import { readFile, readdir, writeFile, stat } from 'node:fs/promises'

const assetFolders = ['comic', 'big-screen', 'isthmus', 'racing']
let before = 0
let after = 0
for (const folder of assetFolders) {
  for (const name of await readdir(`public/${folder}`)) {
    if (!name.endsWith('.png')) continue
    const source = `public/${folder}/${name}`
    const output = source.replace(/\.png$/, '.webp')
    await sharp(source).resize({ width: 2400, withoutEnlargement: true }).webp({ quality: 86, effort: 6 }).toFile(output)
    before += (await stat(source)).size
    after += (await stat(output)).size
  }
}

const favicon = await readFile('public/favicon.svg')
for (const size of [48, 96, 192, 512]) await sharp(favicon).resize(size, size).png().toFile(`public/favicon-${size}.png`)
await sharp(favicon).resize(180, 180).png().toFile('public/apple-touch-icon.png')

const card = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#19161f"/><rect x="32" y="32" width="1136" height="566" fill="#fff3ce" stroke="#ef4055" stroke-width="10"/><path d="M865 38h297v554H865z" fill="#ef4055"/><text x="78" y="115" font-family="Arial,sans-serif" font-size="21" letter-spacing="4" fill="#19161f">SOFTWARE ENGINEER / UW–MADISON</text><path d="M78 145h715" stroke="#19161f" stroke-width="4"/><text x="78" y="280" font-family="Arial,sans-serif" font-weight="900" font-size="100" fill="#19161f">Aryan</text><text x="78" y="395" font-family="Arial,sans-serif" font-weight="900" font-size="95" fill="#19161f">Maheshwari.</text><text x="80" y="505" font-family="Arial,sans-serif" font-size="25" fill="#19161f">AI · Full-stack · Data · Embedded systems</text><text x="80" y="553" font-family="Arial,sans-serif" font-size="20" fill="#66535a">arymaheshwari.com</text><g transform="translate(896 220) scale(3.7)">${favicon.toString().replace(/<svg[^>]*>|<\/svg>/g, '')}</g></svg>`
await sharp(Buffer.from(card)).png().toFile('public/social-card.png')
await writeFile('public/site.webmanifest', JSON.stringify({ name: 'Aryan Maheshwari', short_name: 'Aryan', start_url: '/portfolio/', display: 'browser', background_color: '#19161f', theme_color: '#19161f', icons: [192, 512].map(size => ({ src: `/favicon-${size}.png`, sizes: `${size}x${size}`, type: 'image/png' })) }, null, 2))
console.log(`Web images: ${(before / 1048576).toFixed(1)} MiB → ${(after / 1048576).toFixed(1)} MiB. Icons and social preview generated.`)
