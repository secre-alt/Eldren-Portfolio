import { useEffect, useRef, useState } from 'react'
import { designs, houses, logos, portraits, email, github, instagram } from './data'
import { Icon, External } from './UI'
import { submitInquiry } from './inquiry'

const services = ['Web development', 'Team apparel', 'Logo design', 'Digital portrait', 'Internship / collaboration', 'Something else']
const pieces = [...designs, ...houses, ...logos, ...portraits]
const pieceLabel = (piece) => [piece.name, piece.label].filter(Boolean).join(' · ')
const serviceFor = (piece) => !piece ? '' : logos.includes(piece) ? 'Logo design' : portraits.includes(piece) ? 'Digital portrait' : 'Team apparel'
const statusMessages = {
  sending: 'Submitting your inquiry…',
  success: 'Thanks for reaching out. Your inquiry was submitted; I’ll reply by email with the next steps.',
  error: 'I couldn’t confirm your inquiry was sent. Your details are still here. Try again, or use the email link to reach me directly.',
}

export default function Contact({ route }) {
  const selected = route.section === 'contact' && pieces.find((piece) => piece.id === route.filter)
  const [open, setOpen] = useState(Boolean(selected))
  const [reference, setReference] = useState(selected || null)
  const [service, setService] = useState(serviceFor(selected))
  const [status, setStatus] = useState('')
  const [message, setMessage] = useState('')
  const link = useRef(null)
  const name = useRef(null)
  const dialog = useRef(null)
  const launcher = useRef(null)
  const formRef = useRef(null)
  const returnFocus = useRef(null)
  const restoreFocus = useRef(true)
  const sending = useRef(false)
  sending.current = status === 'sending'

  useEffect(() => {
    if (!selected) return
    setReference(selected)
    setService(serviceFor(selected))
    setStatus('')
    returnFocus.current = launcher.current
    restoreFocus.current = true
    setOpen(true)
    if (dialog.current?.open) name.current?.focus({ preventScroll: true })
  }, [route.hash])
  useEffect(() => {
    if (!open) return
    const panel = dialog.current
    panel.show()
    name.current?.focus({ preventScroll: true })
    const outside = (event) => {
      if (panel.contains(event.target) || launcher.current?.contains(event.target)) return
      if (!sending.current) {
        restoreFocus.current = false
        setOpen(false)
      }
    }
    const escape = (event) => {
      if (event.key === 'Escape' && !sending.current) {
        event.preventDefault()
        setOpen(false)
      }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
      panel.close()
      if (restoreFocus.current) returnFocus.current?.focus({ preventScroll: true })
    }
  }, [open])
  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(''), 4000)
    return () => clearTimeout(timer)
  }, [message])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setMessage('Copied!')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(link.current)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      setMessage('Email selected. Copy it manually.')
    }
  }

  async function send(event) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    for (const field of ['name', 'message']) {
      const input = form.elements.namedItem(field)
      input.setCustomValidity(input.value.trim() ? '' : 'Please fill in this field.')
    }
    if (!form.reportValidity()) return
    const data = new FormData(form)
    for (const field of ['name', 'email', 'message', 'budget']) {
      data.set(field, data.get(field).trim())
    }
    data.set('_subject', 'Portfolio inquiry · ' + service)
    setStatus('sending')
    try {
      await submitInquiry(data)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  function openForm() {
    if (status === 'success') {
      formRef.current?.reset()
      setService(serviceFor(reference))
      setStatus('')
    }
    returnFocus.current = document.activeElement
    restoreFocus.current = true
    setOpen(true)
  }

  const referenceUrl = reference && new URL(
    location.pathname + '#piece/' + reference.id + '/' + (logos.includes(reference) ? 'logos' : portraits.includes(reference) ? 'artworks' : 'apparel'),
    location.origin,
  ).href

  return (
    <>
    <footer id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="contact-intro">
          <div>
            <p className="design-eyebrow">Have something in mind?</p>
            <h2 id="contact-title">Let’s create something<span>.</span></h2>
            <p className="contact-lead">Need a website, team jersey, logo, or digital portrait? Send me a message to get started.</p>
          </div>
          <div className="contact-direct">
            <div className="mail">
              <a ref={link} href={'mailto:' + email}>{email}</a>
              <button type="button" className="icon" onClick={copy} aria-label="Copy email address" title="Copy email">
                <Icon name="copy" size={18} />
              </button>
            </div>
            <p className="copy-status" role="status">{message}</p>
          </div>
        </div>
        <div className="bottom">
          <span>© {new Date().getFullYear()} Eldren Dela Cruz</span>
          <External href={github}>GitHub</External>
          <External href={instagram}>Instagram</External>
          <a href="#home">Back to top</a>
        </div>
      </div>
    </footer>
    <button ref={launcher} type="button" className="message-launcher" aria-label={open ? 'Close project inquiry' : 'Start a project inquiry'} aria-haspopup="dialog" aria-controls="inquiry-dialog" aria-expanded={open} onClick={() => open ? setOpen(false) : openForm()}>
      <Icon name={open ? 'close' : 'message'} size={open ? 22 : 28} />
    </button>
    <dialog ref={dialog} id="inquiry-dialog" className="dialog inquiry-dialog" aria-labelledby="inquiry-title" onCancel={(event) => { event.preventDefault(); if (status !== 'sending') setOpen(false) }}>
      <div className="inquiry-panel">
        <button type="button" className="icon close" aria-label="Close inquiry form" onClick={() => setOpen(false)} disabled={status === 'sending'}><Icon name="close" /></button>
          <form ref={formRef} className="inquiry-form" aria-labelledby="inquiry-title" aria-describedby="inquiry-note" action={'https://formsubmit.co/' + email} method="POST" onSubmit={send} onInput={(event) => {
            event.target.setCustomValidity?.('')
            if (status !== 'sending') setStatus('')
          }}>
            <div className="inquiry-heading">
              <h3 id="inquiry-title">Tell me about your project</h3>
              <p>A few details are enough to get started. I’ll reply with questions, availability, and a quote.</p>
            </div>
            <fieldset disabled={status === 'sending'}>
              <input type="hidden" name="_template" value="table" />
              <div className="inquiry-trap" aria-hidden="true">
                <label>Leave this field empty<input name="_honey" tabIndex={-1} autoComplete="off" /></label>
              </div>
              <div className="inquiry-row">
                <label htmlFor="inquiry-name">Your name
                  <input ref={name} id="inquiry-name" name="name" autoComplete="name" placeholder="Your name" required maxLength={100} />
                </label>
                <label htmlFor="inquiry-email">Email address
                  <input id="inquiry-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} />
                </label>
              </div>
              <label htmlFor="inquiry-service">What can I help with?
                <select id="inquiry-service" name="service" value={service} required onChange={(event) => setService(event.target.value)}>
                  <option value="" disabled>Select a service</option>
                  {services.map((option) => <option key={option}>{option}</option>)}
                </select>
              </label>
              {reference && (
                <div className="inquiry-reference">
                  <img src={reference.thumb || reference.src} alt="" width="48" height="48" />
                  <div><span>Reference artwork</span><a href={referenceUrl} onClick={() => setOpen(false)}>{pieceLabel(reference)}</a></div>
                  <button type="button" className="icon" aria-label="Remove reference artwork" onClick={() => { setReference(null); setStatus('') }}><Icon name="close" size={17} /></button>
                  <input type="hidden" name="reference" value={pieceLabel(reference)} />
                  <input type="hidden" name="reference_url" value={referenceUrl} />
                </div>
              )}
              <label htmlFor="inquiry-message">Project description
                <textarea id="inquiry-message" name="message" rows={5} placeholder="What would you like to create? Share your goals, ideas, or a link to a reference." required maxLength={5000} />
              </label>
              <div className="inquiry-row">
                <label htmlFor="inquiry-budget">Budget <span>(optional)</span>
                  <input id="inquiry-budget" name="budget" placeholder="Amount and currency, or unsure" maxLength={100} />
                </label>
                <label htmlFor="inquiry-deadline">Preferred deadline <span>(optional)</span>
                  <input id="inquiry-deadline" name="deadline" type="date" />
                </label>
              </div>
              <button className="btn primary inquiry-send" type="submit" disabled={status === 'success'}>
                {status === 'sending' ? 'Sending…' : status === 'success' ? 'Inquiry submitted' : 'Send inquiry'}
                <Icon name="right" size={17} />
              </button>
            </fieldset>
            <p className={'inquiry-status ' + status} role="status" aria-live="polite" aria-atomic="true">
              {statusMessages[status] || ''}
            </p>
            <p id="inquiry-note" className="inquiry-note">Delivered via <External href="https://formsubmit.co/privacy.pdf">FormSubmit</External>. I’ll use your details to respond to your inquiry.</p>
          </form>
      </div>
    </dialog>
    </>
  )
}
