import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

// Render the actual component without running browser-only effects.
globalThis.matchMedia = () => ({ matches: false })
globalThis.location = new URL('http://localhost/#jerseys')
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })

try {
  const { default: Design } = await server.ssrLoadModule('/src/Design.jsx')
  const { designs, houses, logos, portraits } = await server.ssrLoadModule('/src/data.js')
  const render = (route) => renderToStaticMarkup(createElement(Design, { route }))
  const tiles = (html) => [...html.matchAll(/<button class="kit" data-piece="([^"]+)"/g)].map((m) => m[1])
  const apparel = [...designs.slice(0, 4), ...houses, ...designs.slice(4)]

  for (const [section, pieces] of Object.entries({ apparel, logos, artworks: portraits })) {
    const html = render({ section })
    assert.deepEqual(tiles(html), pieces.map((piece) => piece.id), section)
    assert.ok(html.includes(`href="#${section}" aria-current="true"`), 'Active collection')
    for (const piece of pieces) {
      const viewer = render({ section, viewer: piece.id })
      assert.ok(viewer.includes('<dialog'), `Viewer for ${piece.id}`)
      assert.ok(viewer.includes(`src="${piece.src}"`), `Original for ${piece.id}`)
    }
  }

  for (const category of new Set(apparel.map((piece) => piece.category))) {
    const filter = category.toLowerCase().replaceAll(' ', '-')
    const html = render({ section: 'apparel', filter })
    assert.deepEqual(tiles(html), apparel.filter((piece) => piece.category === category).map((piece) => piece.id))
    assert.ok(html.includes(`aria-pressed="true">${category}</button>`), 'Active apparel filter')
  }

  const featured = render({ section: 'jerseys' })
  assert.equal(tiles(featured).length, 6)
  assert.equal(tiles(featured)[0], designs[0].id, 'Lead artwork stays first')
  assert.deepEqual(tiles(render({ section: 'unknown' })), tiles(featured), 'Unknown section fallback')
  const coral = render({ section: 'jerseys', viewer: logos[1].id })
  assert.ok(tiles(coral).includes(logos[1].id), 'Featured colorway follows direct link')
  assert.ok(!tiles(coral).includes(logos[0].id), 'Colorways use a single featured tile')
  assert.ok(coral.includes('data-color="arts-merch-coral" aria-label="Coral on navy" title="Coral on navy" aria-pressed="true"'))
  console.log('Design checks passed: collections, 28 viewer links, apparel filters, featured colorway.')
} finally {
  await server.close()
}
