import { useState, useEffect, useRef } from 'react'
import { Dialog, Icon, External } from './UI'
import { base, tracks, email, github, instagram, resume, projects } from './data'

const format = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0')
export function Player({ open, setTool }) {
  const audio = useRef()
  const [idx, setIdx] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [shuffle, setShuffle] = useState(false)
  const [loop, setLoop] = useState(false)
  const [volume, setVolume] = useState(0.55)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [error, setError] = useState(false)
  const [muted, setMuted] = useState(false)
  const current = tracks[idx]
  function play(index) {
    const a = audio.current
    setError(false)
    if (a.getAttribute('src') !== tracks[index].src) {
      a.src = tracks[index].src
      setTime(0)
    }
    a.volume = volume
    a.play().catch((e) => {
      if (e.name !== 'AbortError') setError(true)
    })
  }
  function change(dir, auto = false) {
    const offset = shuffle && dir > 0 ? 1 + Math.floor(Math.random() * (tracks.length - 1)) : dir
    const next = (idx + offset + tracks.length) % tracks.length
    setIdx(next)
    setTime(0)
    setDuration(0)
    setError(false)
    if (playing || auto) play(next)
    else {
      audio.current.removeAttribute('src')
      audio.current.load()
    }
  }
  return (
    <>
      <audio
        ref={audio}
        preload="none"
        muted={muted}
        loop={loop}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onLoadedMetadata={(e) => setDuration(e.target.duration || 0)}
        onEnded={() => change(1, true)}
        onTimeUpdate={(e) => setTime(e.target.currentTime || 0)}
      />
      <button
        className={'icon music-btn' + (playing ? ' on' : '')}
        aria-label="Music player"
        aria-haspopup="dialog"
        aria-expanded={open}
        title="Music player"
        onClick={() => setTool(open ? null : 'music')}
      >
        <Icon name="sound" size={18} />
      </button>
      {open && (
        <Dialog title="Music player" close={() => setTool(null)} kind="player">
          <div className="label">Portfolio soundtrack</div>
          <h3>{current.name}</h3>
          <input
            type="range"
            aria-label="Track position"
            min="0"
            max={duration || 1}
            step=".1"
            disabled={!duration}
            value={time}
            onChange={(e) => {
              audio.current.currentTime = +e.target.value
              setTime(+e.target.value)
            }}
          />
          <div className="times">
            <span>{format(time)}</span>
            <span>{duration ? format(duration) : '–:––'}</span>
          </div>
          <div className="transport">
            <button
              className="icon"
              aria-label="Shuffle"
              aria-pressed={shuffle}
              onClick={() => setShuffle(!shuffle)}
            >
              <Icon name="shuffle" />
            </button>
            <button className="icon" aria-label="Previous track" onClick={() => change(-1)}>
              <Icon name="prev" />
            </button>
            <button
              className="icon play"
              data-focus
              aria-label={playing ? 'Pause music' : 'Play music'}
              onClick={() => (playing ? audio.current.pause() : play(idx))}
            >
              <Icon name={playing ? 'pause' : 'play'} />
            </button>
            <button className="icon" aria-label="Next track" onClick={() => change(1)}>
              <Icon name="next" />
            </button>
            <button
              className="icon"
              aria-label="Repeat"
              aria-pressed={loop}
              onClick={() => setLoop(!loop)}
            >
              <Icon name="repeat" />
            </button>
          </div>
          <label>
            Volume
            <input
              type="range"
              min="0"
              max="1"
              step=".01"
              value={volume}
              onChange={(e) => {
                setMuted(false)
                audio.current.volume = +e.target.value
                setVolume(+e.target.value)
              }}
            />
          </label>
          <button className="link" aria-pressed={muted} onClick={() => setMuted(!muted)}>
            {muted ? 'Unmute' : 'Mute'}
          </button>
          {error && <p role="alert">This track could not play. Try a different track.</p>}
        </Dialog>
      )}
    </>
  )
}

const commands = [
  'about',
  'skills',
  'projects',
  'contact',
  'resume',
  'theme',
  'github',
  'help',
  'clear',
  'whoami',
  'ls',
  'intro',
  ...projects.map((p) => 'open ' + p.id),
]
export function Terminal({ close, toggle }) {
  const [intro, setIntro] = useState(false)
  const [current, setCurrent] = useState('')
  const [history, setHistory] = useState([])
  const [position, setPosition] = useState(0)
  const input = useRef(null),
    log = useRef(null)
  useEffect(() => {
    log.current.scrollTop = log.current.scrollHeight
  }, [history])
  function run(value) {
    const key = value.trim().toLowerCase()
    if (!key) return
    let reply = 'Unknown command. Type help to see the list.'
    const item = projects.find(
      (p) => key === 'open ' + p.id || key === 'open ' + p.name.toLowerCase(),
    )
    if (item) {
      close()
      requestAnimationFrame(() => {
        location.hash = item.id
        document.getElementById(item.id)?.scrollIntoView()
      })
      return
    }
    switch (key) {
      case 'intro':
        setIntro(true)
        setCurrent('')
        return
      case 'clear':
        setHistory([])
        setPosition(0)
        setCurrent('')
        input.current.focus()
        return
      case 'projects':
      case 'ls':
      case 'cat projects.md':
        reply = projects.map((p) => (
          <button key={p.id} onClick={() => run('open ' + p.id)}>
            open {p.id}
          </button>
        ))
        break
      case 'about':
      case 'whoami':
      case 'cat profile.js':
        reply =
          'Eldren Dela Cruz · BS Information Systems student, web developer and digital artist from Bohol, Philippines.'
        break
      case 'skills':
      case 'cat skills.json':
        reply = projects.map((p) => (
          <div key={p.id}>
            {p.name} — {p.tech}
          </div>
        ))
        break
      case 'contact':
      case 'cat contact.md':
        reply = (
          <>
            <a href={'mailto:' + email}>{email}</a>{' '}
            <External href={instagram}>@secre_official</External>
          </>
        )
        break
      case 'github':
        reply = <External href={github}>github.com/secre-alt</External>
        break
      case 'resume':
        reply = <External href={resume}>Open résumé (PDF)</External>
        window.open(resume, '_blank', 'noopener')
        break
      case 'theme':
        toggle()
        reply = 'Switched theme.'
        break
      case 'help':
        reply =
          'about · skills · projects · open <project> · contact · resume · github · theme · intro · clear'
        break
    }
    setHistory([...history, { key, reply }])
    setPosition(history.length + 1)
    setCurrent('')
    input.current.focus()
  }
  if (intro)
    return (
      <Dialog title="Portfolio intro" close={close} kind="splash" key="splash">
        <div className="orbit" style={{ backgroundImage: 'url("' + base + 'outer-space.png")' }}>
          <span>Earth · Bohol, PH</span>
          <h3>Eldren Dela Cruz</h3>
          <p>Web developer and digital artist</p>
          <a className="btn primary" href="#home" onClick={close}>
            Enter portfolio
          </a>
        </div>
      </Dialog>
    )
  return (
    <Dialog title="Interactive terminal" close={close} kind="terminal">
      <h3>
        <Icon name="terminal" />
        secre.alt
      </h3>
      <div ref={log} className="log" role="log" tabIndex="0">
        <p>Type help or choose a command below.</p>
        {history.map(({ key, reply }, n) => (
          <div key={n}>
            <b>$ {key}</b>
            <div>{reply}</div>
          </div>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          run(current)
        }}
      >
        <label htmlFor="cmd">$</label>
        <input
          id="cmd"
          data-focus
          ref={input}
          value={current}
          aria-label="Terminal command"
          autoComplete="off"
          spellCheck="false"
          onChange={(e) => setCurrent(e.target.value)}
          onKeyDown={(e) => {
            if (['ArrowUp', 'ArrowDown'].includes(e.key)) {
              e.preventDefault()
              const n = Math.min(
                history.length,
                Math.max(0, position + (e.key === 'ArrowUp' ? -1 : 1)),
              )
              setPosition(n)
              setCurrent(history[n]?.key || '')
            } else if (e.key === 'Tab' && !e.shiftKey && current) {
              const matches = commands.filter((c) => c.startsWith(current) && c !== current)
              if (matches.length === 1) {
                e.preventDefault()
                setCurrent(matches[0])
              }
            }
          }}
        />
        <button>Run</button>
      </form>
      <div className="cmds">
        {[...commands.slice(0, 7), 'intro'].map((c) => (
          <button key={c} onClick={() => run(c)}>
            {c}
          </button>
        ))}
      </div>
    </Dialog>
  )
}
