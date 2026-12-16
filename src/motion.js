import { useEffect, useLayoutEffect, useState } from 'react'

const reduced = matchMedia('(prefers-reduced-motion: reduce)')

export function useMotion() {
  const [reduce, setReduce] = useState(reduced.matches)
  const [enabled, setEnabled] = useState(() => {
    try {
      return localStorage.getItem('eldren-motion') !== 'off'
    } catch {
      return true
    }
  })
  useEffect(() => {
    const update = () => setReduce(reduced.matches)
    reduced.addEventListener('change', update)
    update()
    return () => reduced.removeEventListener('change', update)
  }, [])
  const motion = enabled && !reduce
  useLayoutEffect(() => {
    document.documentElement.dataset.motion = motion ? 'on' : 'off'
  }, [motion])
  function toggleMotion() {
    setEnabled(!enabled)
    try {
      localStorage.setItem('eldren-motion', enabled ? 'off' : 'on')
    } catch {}
  }
  return { motion, toggleMotion }
}

// Start the entrance only on first intersection. Unobserved content stays readable
// and anchors stay in their final layout positions, including on direct links.
export function useEntrance(selector, group = '') {
  useLayoutEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue
          observer.unobserve(target)
          if (
            document.documentElement.dataset.motion === 'on' &&
            !target.matches(':focus-within')
          ) {
            target.dataset.enter = ''
            function done(event) {
              if (event.target !== target) return
              delete target.dataset.enter
              target.removeEventListener('animationend', done)
              target.removeEventListener('animationcancel', done)
            }
            target.addEventListener('animationend', done)
            target.addEventListener('animationcancel', done)
          }
        }
      },
      { rootMargin: '0px 0px -24px' },
    )
    document.querySelectorAll(selector).forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [selector, group])
}
