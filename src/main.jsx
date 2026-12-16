import { useState, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { github, email, instagram, image, resume } from './data'
import { Icon, Brand, External } from './UI'
import { Player, Terminal } from './Tools'
import { Work } from './Work'
import Design from './Design'
import { usePage } from './navigation'
import Landscape from './Landscape'
import { useMotion, useEntrance } from './motion'
import './fonts.css'
import './styles.css'
import './motion.css'

const links = { projects: 'Work', jerseys: 'Design', about: 'About', contact: 'Contact' }
function Header({ light, toggle }) {
  const [menu, setMenu] = useState(false)
  const [tool, setTool] = useState(null)
  const [section, setSection] = useState('')
  const header = useRef(null),
    trigger = useRef(null)
  useEffect(() => {
    const update = () => {
      const last = window.scrollY + window.innerHeight >= document.body.offsetHeight - 10
      setSection(
        last
          ? 'contact'
          : Object.keys(links)
              .filter(
                (id) =>
                  document.getElementById(id).getBoundingClientRect().top <
                  window.innerHeight * 0.34,
              )
              .pop(),
      )
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  useEffect(() => {
    if (!menu) return
    const escape = (e) => {
      if (e.key === 'Escape') {
        setMenu(false)
        trigger.current.focus()
      }
    }
    const outside = (e) => {
      if (!header.current.contains(e.target)) setMenu(false)
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [menu])
  const mode = 'Switch to ' + (light ? 'dark' : 'light') + ' theme'
  return (
    <header ref={header}>
      <div
        className="wrap bar"
        onClick={(e) => {
          if (e.target.closest('a,button:not(.menu)')) setMenu(false)
        }}
      >
        <Brand />
        <button
          ref={trigger}
          onClick={() => setMenu(!menu)}
          className="icon menu"
          aria-expanded={menu}
          aria-controls="nav"
          aria-label={menu ? 'Close menu' : 'Open menu'}
        >
          <Icon name={menu ? 'close' : 'menu'} />
        </button>
        <nav aria-label="Primary" id="nav" className={menu ? 'show' : ''}>
          {Object.entries(links).map(([id, label]) => (
            <a key={id} href={'#' + id} aria-current={section === id ? 'location' : undefined}>
              {label}
            </a>
          ))}
          <External className="mobile-resume" href={resume}>
            Résumé (PDF)
          </External>
        </nav>
        <div className="tools">
          <button
            className="icon"
            aria-label="Explore in terminal"
            title="Explore in terminal"
            aria-haspopup="dialog"
            onClick={() => setTool('terminal')}
          >
            <Icon name="terminal" size={19} />
          </button>
          <Player open={tool === 'music'} setTool={setTool} />
          <button className="icon" onClick={toggle} aria-label={mode} title={mode}>
            <Icon name={light ? 'moon' : 'sun'} size={19} />
          </button>
          <External className="btn secondary resume" href={resume}>
            <Icon name="doc" size={16} />
            Résumé
          </External>
        </div>
      </div>
      {tool === 'terminal' && <Terminal close={() => setTool(null)} toggle={toggle} />}
    </header>
  )
}

function Clock({ motion, toggleMotion }) {
  const label = motion ? 'Turn off animations' : 'Turn on animations'
  const [time, setTime] = useState(new Date())
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 15000)
    return () => clearInterval(timer)
  }, [])
  return (
    <div className="location">
      <Icon name="pin" size={15} /> Bohol, PH <span>/</span>{' '}
      <time>
        {time.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Manila',
          hour: 'numeric',
          minute: '2-digit',
        })}
      </time>
      <button
        type="button"
        className="motion-switch"
        onClick={toggleMotion}
        title={label}
        aria-label={label}
      >
        <Icon name={motion ? 'pause' : 'play'} size={13} />
      </button>
    </div>
  )
}
function Hero({ light }) {
  const { motion, toggleMotion } = useMotion()
  return (
    <section className="hero" id="home" aria-labelledby="name">
      <div className="wrap hero-in">
        <div className="art">
          <Landscape light={light} motion={motion} />
          <Clock motion={motion} toggleMotion={toggleMotion} />
        </div>
        <div className="intro">
          <div className="available">
            <i />
            Open to internships
          </div>
          <h1 id="name">
            Eldren
            <br />
            Dela Cruz<span>.</span>
          </h1>
          <p className="role">
            Web developer <span>&amp;</span> digital artist
          </p>
          <p className="summary">
            I led development of <strong>DTC Nexus</strong>, the enrollment and student services app
            our team built for Danao Technological College. I also design team jerseys, logos and
            digital portraits in Bohol.
          </p>
          <div className="actions">
            <a href="#dtc-nexus" className="btn primary">
              Explore DTC Nexus
            </a>
            <a href="#jerseys" className="btn secondary">
              View designs
            </a>
            <External className="link hero-resume" href={resume}>
              <Icon name="doc" size={16} /> Résumé (PDF)
            </External>
            <div className="socials">
              <External className="icon" aria-label="GitHub" href={github}>
                <Icon name="github" />
              </External>
              <External className="icon" aria-label="Instagram" href={instagram}>
                <Icon name="insta" />
              </External>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
function About() {
  return (
    <section className="about wrap" id="about">
      <div className="bio">
        <img
          src={image('avatar.webp')}
          width="640"
          height="640"
          alt="Eldren Dela Cruz"
          loading="lazy"
        />
        <div>
          <h2>
            About me<span>.</span>
          </h2>
          <p>
            I'm studying Information Systems at Danao Technological College. I also serve as
            president of The Vector, our student organization.
          </p>
          <p>
            For DTC Nexus, I went from observing enrollment at the Registrar’s office to designing
            the screens and database behind it. Away from the keyboard, I like working out how a
            name or race number will read across the back of a jersey.
          </p>
          <External className="link" href={resume}>
            <Icon name="doc" size={17} />
            View résumé (PDF)
          </External>
        </div>
      </div>
      <dl>
        <dt>Development</dt>
        <dd>PHP, Laravel, JavaScript, React, Vue, MariaDB</dd>
        <dt>Testing</dt>
        <dd>PHPUnit, Playwright</dd>
        <dt>Design</dt>
        <dd>UI design, lettering, digital illustration, team apparel</dd>
      </dl>
    </section>
  )
}
function Contact() {
  const [message, setMessage] = useState('Copy email')
  const link = useRef(null)
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setMessage('Copied!')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(link.current)
      const sel = window.getSelection()
      sel.removeAllRanges()
      sel.addRange(range)
      setMessage('Email selected. Copy it manually.')
    }
  }
  useEffect(() => {
    const timer = setTimeout(() => setMessage('Copy email'), 4000)
    return () => clearTimeout(timer)
  }, [message])
  return (
    <footer id="contact">
      <div className="wrap">
        <h2>
          Get in touch<span>.</span>
        </h2>
        <p>Have an internship, web project or design in mind?</p>
        <div className="mail">
          <a ref={link} href={'mailto:' + email}>
            {email}
          </a>
          <button className="link" onClick={copy} aria-live="polite">
            <Icon name="copy" size={17} />
            {message}
          </button>
        </div>
        <div className="bottom">
          <span>© {new Date().getFullYear()} Eldren Dela Cruz</span>
          <External href={github}>GitHub</External>
          <External href={instagram}>Instagram</External>
          <a href="#home">Back to top</a>
        </div>
      </div>
    </footer>
  )
}
function App() {
  const [light, setLight] = useState(document.documentElement.dataset.theme === 'light')
  useEffect(() => {
    const theme = light ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]').content = light ? '#f3f5ef' : '#0a0b0c'
    try {
      localStorage.setItem('eldren-theme', theme)
    } catch {}
  }, [light])
  const route = usePage()
  useEntrance(
    '.work > h2, .feature-copy, .stage, .steps figure, .project > :first-child, .type > div, .sectionline, .bio, .about dl, footer h2, .mail',
  )
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header light={light} toggle={() => setLight((v) => !v)} />
      <main id="main">
        <Hero light={light} />
        <Work study={route.study} />
        <Design route={route} />
        <About />
      </main>
      <Contact />
    </>
  )
}
createRoot(document.getElementById('root')).render(<App />)
