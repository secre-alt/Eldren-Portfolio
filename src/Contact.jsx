import { useEffect, useRef, useState } from 'react'
import { email, github, instagram, messenger } from './data'
import { Icon, External } from './UI'

export default function Contact() {
  const [message, setMessage] = useState('')
  const link = useRef(null)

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
            <p className="contact-lead">Need a website, team jersey, logo, or digital portrait? Message me on Messenger to get started.</p>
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
    <External href={messenger} className="message-launcher" aria-label="Message me on Messenger (opens in a new tab)" title="Message me on Messenger">
      <Icon name="message" size={28} />
    </External>
    </>
  )
}
