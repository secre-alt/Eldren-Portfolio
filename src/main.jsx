import { useState, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { github, instagram, linkedin, image, resume } from './data'
import { Icon, Brand, External } from './UI'
import { Player, Terminal } from './Tools'
import { Work } from './Work'
import Design from './Design'
import Contact from './Contact'
import { usePage } from './navigation'
import Landscape from './Landscape'
import { useMotion, useEntrance } from './motion'
import { roleText, nextTypingFrame } from './typing'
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
    // Read layout at most once per frame instead of on every scroll event.
    let frame = 0
    const update = () => {
      frame = 0
      const last = window.scrollY + window.innerHeight >= document.body.offsetHeight - 10
      setSection(
        last
          ? 'contact'
          : Object.keys(links)
              .filter(
                (id) =>
                  document.getElementById(id)?.getBoundingClientRect().top <
                  window.innerHeight * 0.34,
              )
              .pop(),
      )
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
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
  const [typedLength, setTypedLength] = useState(motion ? 0 : roleText.length)
  useEffect(() => {
    if (!motion) {
      setTypedLength(roleText.length)
      return
    }
    let frame = { length: 0, deleting: false }
    let timer
    setTypedLength(0)
    const type = () => {
      frame = nextTypingFrame(frame, roleText.length)
      setTypedLength(frame.length)
      timer = setTimeout(type, frame.delay)
    }
    timer = setTimeout(type, 400)
    return () => clearTimeout(timer)
  }, [motion])
  const typed = roleText.slice(0, typedLength)
  const amp = roleText.indexOf('&')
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
            <span className="role-accessible">Web developer and digital artist</span>
            <span className="role-measure" aria-hidden="true">{roleText}</span>
            <span className="role-typed" aria-hidden="true">
              {typed.slice(0, amp)}{typed.length > amp && <span className="role-amp">&amp;</span>}{typed.slice(amp + 1)}<span className="role-cursor">|</span>
            </span>
          </p>
          <p className="summary">
            I led development of <strong>DTC EMS</strong>, the enrollment and student services app
            our team built for Danao Technological College. I also design team jerseys, logos and
            digital portraits in Bohol.
          </p>
          <div className="actions">
            <a href="#dtc-ems" className="btn primary">
              Explore DTC EMS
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
              <External className="icon" aria-label="LinkedIn" href={linkedin}>
                <Icon name="linkedin" />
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
            I'm studying Information Systems at Danao Technological College.
          </p>
          <p>
            For DTC EMS, I went from observing enrollment at the Registrar’s office to designing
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
      <Contact route={route} />
    </>
  )
}
createRoot(document.getElementById('root')).render(<App />)
