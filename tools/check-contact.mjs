import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

globalThis.matchMedia = () => ({ matches: false })
globalThis.location = new URL('http://localhost:5173/#contact')
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })

try {
  const { default: Contact } = await server.ssrLoadModule('/src/Contact.jsx')
  const { default: Design } = await server.ssrLoadModule('/src/Design.jsx')
  const { designs, houses, logos, portraits, email, messenger } = await server.ssrLoadModule('/src/data.js')
  assert.equal(messenger, 'https://m.me/rencruxx')
  const html = renderToStaticMarkup(createElement(Contact))
  const launcher = html.match(/<a[^>]*class="message-launcher"[^>]*>/)?.[0]
  assert.ok(launcher, 'Floating launcher is a link')
  assert.ok(launcher.includes(`href="${messenger}"`))
  assert.ok(launcher.includes('target="_blank"'))
  assert.ok(launcher.includes('noopener'))
  assert.ok(launcher.includes('aria-label="Message me on Messenger'))
  assert.ok(html.includes(`href="mailto:${email}"`), 'Email remains available')
  assert.ok(!html.includes('<form') && !html.includes('<dialog'), 'No email inquiry form remains')
  for (const [section, pieces] of [
    ['apparel', [...designs, ...houses]],
    ['logos', logos],
    ['artworks', portraits],
  ]) {
    for (const piece of pieces) {
      const viewer = renderToStaticMarkup(createElement(Design, { route: { section, viewer: piece.id } }))
      assert.ok(viewer.includes(`href="${messenger}"`), `Messenger contact for ${piece.id}`)
      assert.ok(!viewer.includes('href="#contact/'), 'No old form links remain')
    }
  }
  console.log('Contact checks passed: Messenger launcher, email fallback, and all artwork contact links. No messages sent.')
} finally {
  await server.close()
}
