import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const html = readFileSync(process.argv[2] ?? '.next/server/app/index.html', 'utf8')
const png = readFileSync('public/og-image.png')
const description = 'Education-first AI for students — think, study, and explore.'
const image = 'https://acosta-ai.com/og-image.png'
const expected = {
  'og:type': 'website',
  'og:site_name': 'Acosta AI',
  'og:title': 'Acosta AI',
  'og:description': description,
  'og:url': 'https://acosta-ai.com',
  'og:image': image,
  'og:image:width': '1200',
  'og:image:height': '630',
  'twitter:card': 'summary_large_image',
  'twitter:title': 'Acosta AI',
  'twitter:description': description,
  'twitter:image': image,
}
const tags = new Map(
  [...html.matchAll(/<meta (?:property|name)="((?:og|twitter):[^"]+)" content="([^"]+)"/g)]
    .map(([, name, content]) => [name, content]),
)
for (const [name, value] of Object.entries(expected)) assert.equal(tags.get(name), value, name)
assert.ok(tags.get('og:image:alt')?.trim())
assert.equal(tags.get('twitter:image:alt'), tags.get('og:image:alt'))
assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
assert.equal(png.subarray(12, 16).toString(), 'IHDR')
assert.equal(png.readUInt32BE(16), 1200)
assert.equal(png.readUInt32BE(20), 630)
console.log('Link preview metadata and PNG verified.')
