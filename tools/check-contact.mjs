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
  const { designs, houses, logos, portraits, email, messenger, instagram, linkedin } = await server.ssrLoadModule('/src/data.js')
  assert.equal(messenger, 'https://m.me/rencruxx')
  const html = renderToStaticMarkup(createElement(Contact))
  const launcher = html.match(/<button[^>]*class="message-launcher"[^>]*>/)?.[0]
  assert.ok(launcher, 'Floating launcher is a button')
  assert.ok(launcher.includes('aria-haspopup="dialog"'))
  assert.ok(launcher.includes('aria-expanded="false"'))
  assert.ok(!html.includes(`href="${messenger}"`), 'Messenger is only offered after opening the chooser')
  assert.ok(html.includes(`href="mailto:${email}"`), 'Email remains available in the footer')
  assert.ok(html.includes(`href="${linkedin}"`), 'LinkedIn profile remains available in the footer')
  assert.ok(html.includes('class="footer-social"') && html.includes('aria-label="LinkedIn"'), 'Footer social links are icon-only')
  const options = renderToStaticMarkup(createElement(Contact, { route: { section: 'contact', filter: 'options' } }))
  assert.ok(options.includes('class="dialog contact-options"'))
  assert.ok(options.includes(`href="${messenger}"`))
  assert.ok(options.includes(`href="mailto:${email}"`))
  assert.ok(options.includes(`href="${instagram}"`), 'Instagram is offered in the contact chooser')
  assert.ok(options.includes(`href="${linkedin}"`), 'LinkedIn is offered in the contact chooser')
  assert.ok(options.includes('target="_blank"') && options.includes('noopener'))
  assert.ok(!options.includes('<form'), 'No form required to choose a channel')
  for (const [section, pieces] of [
    ['apparel', [...designs, ...houses]],
    ['logos', logos],
    ['artworks', portraits],
  ]) {
    for (const piece of pieces) {
      const viewer = renderToStaticMarkup(createElement(Design, { route: { section, viewer: piece.id } }))
      assert.ok(viewer.includes(`href="#contact/${piece.id}"`), `Contact chooser for ${piece.id}`)
      assert.ok(!viewer.includes(`href="${messenger}"`), 'Artwork does not open Messenger directly')
    }
  }
  console.log('Contact checks passed: contact chooser, both channels, and all artwork contact links. No messages sent.')
} finally {
  await server.close()
}
