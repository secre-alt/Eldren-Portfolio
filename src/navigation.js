import { useLayoutEffect, useState } from 'react'

// Only a viewer opened in this page can go back to a known scroll position.
// A shared link or a freshly loaded tab has no such history entry.
const page = crypto.randomUUID?.() || String(Date.now())
const aliases = {
  'dtc-nexus': 'dtc-ems',
  work: 'projects',
  skills: 'about',
  experience: 'about',
  design: 'jerseys',
  portraits: 'artworks',
  featured: 'jerseys',
}

function route() {
  const raw = location.hash.slice(1)
  const hash = Object.hasOwn(aliases, raw) ? aliases[raw] : raw
  const origin = history.state?.page === page ? history.state : null
  const [, piece, collection, filter] = hash.split('/')
  const viewer = hash.startsWith('piece/') && piece
  return {
    hash,
    origin,
    viewer,
    section: viewer ? collection : hash.split('/')[0],
    filter: viewer ? filter : piece,
    study: hash === 'case-study' || (viewer && origin?.from === 'case-study'),
  }
}

function change(method, hash, state) {
  history[method](state, '', '#' + hash)
  window.dispatchEvent(new Event('portfolio-route'))
}

export function openPiece(hash) {
  change('pushState', hash, { page, y: window.scrollY, from: location.hash.slice(1) })
}
export function replacePiece(hash) {
  change('replaceState', hash, history.state)
}
export function leavePiece(section, back = true) {
  if (back && history.state?.page === page) history.back()
  else change('replaceState', section, null)
}

export function usePage() {
  const [current, setCurrent] = useState(route)
  useLayoutEffect(() => {
    const restoration = history.scrollRestoration
    history.scrollRestoration = 'manual'
    const listen = () =>
      setCurrent((prev) => {
        const next = route()
        if (prev.viewer && prev.origin && prev.origin.from === location.hash.slice(1)) {
          next.restore = prev.origin.y
        } else if (prev.viewer && !prev.origin && prev.section === next.section) {
          next.focusPiece = prev.viewer
        } else if (prev.hash === 'case-study' && !next.hash) {
          next.returnToStudy = true
        } else if (!prev.viewer && !next.viewer) {
          // A plain in-page jump (nav link, terminal command): glide there.
          next.smooth = true
        }
        return next
      })
    window.addEventListener('hashchange', listen)
    window.addEventListener('portfolio-route', listen)
    return () => {
      history.scrollRestoration = restoration
      window.removeEventListener('hashchange', listen)
      window.removeEventListener('portfolio-route', listen)
    }
  }, [])
  useLayoutEffect(() => {
    if (current.viewer) return
    const scroll = () => {
      if (current.restore != null) {
        window.scrollTo({ top: current.restore, behavior: 'instant' })
        return
      }
      if (current.focusPiece) {
        const tile = document.querySelector(
          '.kit[data-piece="' + CSS.escape(current.focusPiece) + '"]',
        )
        if (tile) {
          tile.focus({ preventScroll: true })
          tile.scrollIntoView({ block: 'center', behavior: 'instant' })
          return
        }
      }
      const section = current.returnToStudy ? 'dtc-ems' : current.section
      const target = ['apparel', 'logos', 'artworks'].includes(section) ? 'jerseys' : section
      const element =
        current.filter === 'house-jerseys' && window.matchMedia('(max-width: 700px)').matches
          ? document.querySelector('#apparel .gallery-heading')
          : document.getElementById(target || 'home')
      const glide = current.smooth && document.documentElement.dataset.motion === 'on'
      element?.scrollIntoView({ behavior: glide ? 'smooth' : 'instant' })
      if (target === 'case-study') element?.focus({ preventScroll: true })
      if (current.returnToStudy)
        document.querySelector('[aria-controls="case-study"]')?.focus({ preventScroll: true })
    }
    scroll()
    if (!current.smooth && document.fonts.status !== 'loaded') {
      let stale = false
      document.fonts.ready.then(() => {
        if (!stale) scroll()
      })
      return () => {
        stale = true
      }
    }
  }, [current])
  return current
}
