import { useEffect, useRef, useState } from 'react'
import { email, github, instagram, linkedin, messenger } from './data'
import { Dialog, Icon, External } from './UI'

export default function Contact({ route = {} }) {
  const [open, setOpen] = useState(route.section === 'contact' && Boolean(route.filter))
  const [message, setMessage] = useState('')
  const link = useRef(null)
  const launcher = useRef(null)

  useEffect(() => {
    if (route.section === 'contact' && route.filter) setOpen(true)
  }, [route.hash])

  function close() {
    setOpen(false)
    launcher.current?.focus({ preventScroll: true })
  }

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

  return (
    <>
    <footer id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="contact-intro">
          <div>
            <p className="design-eyebrow">Have something in mind?</p>
            <h2 id="contact-title">Let’s create something<span>.</span></h2>
            <p className="contact-lead">Need a website, team jersey, logo, or digital portrait? Reach out by email or Messenger to get started.</p>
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
          <External className="footer-social" href={github} aria-label="GitHub" title="GitHub">
            <Icon name="github" size={18} />
          </External>
          <External className="footer-social" href={instagram} aria-label="Instagram" title="Instagram">
            <Icon name="insta" size={18} />
          </External>
          <External className="footer-social" href={linkedin} aria-label="LinkedIn" title="LinkedIn">
            <Icon name="linkedin" size={18} />
          </External>
          <a href="#home">Back to top</a>
        </div>
      </div>
    </footer>
    <button ref={launcher} type="button" className="message-launcher" aria-label="Choose how to contact me" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>
      <Icon name="message" size={28} />
    </button>
    {open && (
      <Dialog title="Let’s talk" kind="contact-options" close={close}>
        <h3>Let’s talk<span>.</span></h3>
        <p>Choose how you’d like to get in touch.</p>
        <div className="contact-channels">
          <External href={messenger} className="btn primary" data-focus onClick={close}>
            <Icon name="message" size={20} /> Messenger
          </External>
          <a href={'mailto:' + email} className="btn" onClick={close}>
            <Icon name="mail" size={20} /> Email
          </a>
          <External href={instagram} className="btn" onClick={close}>
            <Icon name="insta" size={20} /> Instagram
          </External>
          <External href={linkedin} className="btn" onClick={close}>
            <Icon name="linkedin" size={20} /> LinkedIn
          </External>
        </div>
      </Dialog>
    )}
    </>
  )
}
