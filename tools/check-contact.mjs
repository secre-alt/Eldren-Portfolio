import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

globalThis.matchMedia = () => ({ matches: false })
globalThis.location = new URL('http://localhost:5173/#contact')
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
const originalFetch = globalThis.fetch

try {
  const { default: Contact } = await server.ssrLoadModule('/src/Contact.jsx')
  const { default: Design } = await server.ssrLoadModule('/src/Design.jsx')
  const { submitInquiry } = await server.ssrLoadModule('/src/inquiry.js')
  const { designs, houses, logos, portraits, email } = await server.ssrLoadModule('/src/data.js')
  const render = (route) => renderToStaticMarkup(createElement(Contact, { route }))
  const field = (markup, name) => markup.match(new RegExp(`<(?:input|select|textarea)[^>]*name="${name}"[^>]*>`))?.[0] || ''
  const html = render({ section: 'contact' })
  assert.ok(html.includes('class="message-launcher" aria-label="Start a project inquiry" aria-haspopup="dialog" aria-controls="inquiry-dialog" aria-expanded="false"'))
  assert.ok(html.includes('<dialog id="inquiry-dialog" class="dialog inquiry-dialog" aria-labelledby="inquiry-title"'))
  assert.ok(!html.includes('contact-start'), 'Footer uses the floating inquiry launcher')
  assert.ok(html.indexOf('<form') > html.indexOf('</footer>'), 'Form stays inside the dialog')
  assert.ok(html.includes(`action="https://formsubmit.co/${email}" method="POST"`))
  assert.ok(field(html, 'email').includes('type="email"'))
  assert.ok(field(html, '_honey').includes('tabindex="-1"'))
  assert.match(field(html, '_honey'), /autocomplete="off"/i)
  assert.ok(html.includes('role="status" aria-live="polite"'))
  for (const name of ['name', 'email', 'service', 'message']) {
    assert.ok(field(html, name).includes('required=""'), `Required ${name}`)
  }
  for (const name of ['budget', 'deadline']) {
    assert.ok(field(html, name) && !field(html, name).includes('required'), `Optional ${name}`)
  }

  for (const [section, pieces, service] of [
    ['apparel', [...designs, ...houses], 'Team apparel'],
    ['logos', logos, 'Logo design'],
    ['artworks', portraits, 'Digital portrait'],
  ]) {
    for (const piece of pieces) {
      const inquiry = render({ section: 'contact', filter: piece.id })
      assert.ok(inquiry.includes('aria-label="Close project inquiry" aria-haspopup="dialog" aria-controls="inquiry-dialog" aria-expanded="true"'))
      assert.ok(field(inquiry, 'reference_url').includes(`value="http://localhost:5173/#piece/${piece.id}/${section}"`))
      assert.ok(inquiry.includes(`<option selected="">${service}</option>`), 'Prefilled service')
      const viewer = renderToStaticMarkup(createElement(Design, { route: { section, viewer: piece.id } }))
      assert.ok(viewer.includes(`href="#contact/${piece.id}"`), 'Viewer links to inquiry')
    }
  }
  assert.ok(!render({ section: 'contact', filter: 'unknown' }).includes('name="reference"'))
  assert.ok(!render({ section: 'logos', filter: logos[0].id }).includes('name="reference"'))
  globalThis.location = new URL('http://localhost:5173/portfolio/?preview=private#contact/half-mask')
  assert.ok(field(render({ section: 'contact', filter: 'half-mask' }), 'reference_url').includes('http://localhost:5173/portfolio/#piece/half-mask/artworks'))
  assert.ok(!render({ section: 'contact', filter: 'half-mask' }).includes('preview=private'), 'Reference does not share preview query parameters')

  const data = new FormData()
  data.set('name', 'Test client')
  data.set('email', 'client@example.com')
  data.set('service', 'Team apparel')
  data.set('message', 'A team jersey with lime accents.')
  data.set('_honey', '')
  let request
  globalThis.fetch = async (url, options) => {
    request = { url, ...options }
    return new Response(JSON.stringify({ success: 'true' }))
  }
  await submitInquiry(data)
  assert.equal(request.url, 'https://formsubmit.co/ajax/' + email)
  assert.equal(request.method, 'POST')
  assert.deepEqual(JSON.parse(request.body), Object.fromEntries(data))
  assert.ok(request.signal instanceof AbortSignal, 'Delivery request has a timeout')
  globalThis.fetch = async () => new Response(JSON.stringify({ success: true }))
  await submitInquiry(data)
  for (const [status, body] of [
    [200, { success: 'false', message: 'This form needs activation.' }],
    [200, { success: false }],
    [200, {}],
    [429, { success: true }],
    [500, { success: 'true' }],
  ]) {
    globalThis.fetch = async () => new Response(JSON.stringify(body), { status })
    await assert.rejects(() => submitInquiry(data))
  }
  globalThis.fetch = async () => new Response('<html>Service unavailable</html>')
  await assert.rejects(() => submitInquiry(data))
  globalThis.fetch = async () => { throw new TypeError('Network unavailable') }
  await assert.rejects(() => submitInquiry(data))
  console.log('Contact checks passed: fields, 28 artwork prefills, viewer links, accepted/rejected responses, and network errors. No emails sent.')
} finally {
  globalThis.fetch = originalFetch
  await server.close()
}
