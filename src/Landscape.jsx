import { useEffect, useLayoutEffect, useRef } from 'react'
import { draw } from './hills'

const stars = [
  [285, 254, 6],
  [830, 112, 7],
  [382, 103, 3.5],
  [772, 222, 3],
  [146, 329, 3.5],
]

export default function Landscape({ light, motion }) {
  const scene = useRef(null)
  const sky = useRef(null)
  const sun = useRef(null)
  const hills = useRef(null)

  useLayoutEffect(() => {
    draw(sky.current, sun.current, hills.current, light)
  }, [light])

  useEffect(() => {
    if (!motion) return
    const art = scene.current
    const hero = art.closest('.hero')
    const pointer = matchMedia('(hover: hover) and (pointer: fine)')
    let frame
    function move(event) {
      if (!pointer.matches || event.pointerType === 'touch') return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width - 0.5
        const y = (event.clientY - rect.top) / rect.height - 0.5
        art.style.setProperty('--pan-x', 18 * x + 'px')
        art.style.setProperty('--pan-y', 12 * y + 'px')
      })
    }
    function reset() {
      cancelAnimationFrame(frame)
      art.style.removeProperty('--pan-x')
      art.style.removeProperty('--pan-y')
    }
    const visibility =
      'IntersectionObserver' in window
        ? new IntersectionObserver(([entry]) =>
            art.toggleAttribute('data-idle', !entry.isIntersecting),
          )
        : null
    visibility?.observe(art)
    hero.addEventListener('pointermove', move)
    hero.addEventListener('pointerleave', reset)
    pointer.addEventListener('change', reset)
    return () => {
      visibility?.disconnect()
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', reset)
      pointer.removeEventListener('change', reset)
      reset()
    }
  }, [motion])

  return (
    <div ref={scene} className="hills" aria-hidden="true">
      <div className="sky">
        <canvas ref={sky} width="1000" height="720" />
        {stars.map(([x, y, size], index) => (
          <i
            key={x}
            className="glint"
            style={{
              left: x / 10 + '%',
              top: y / 7.2 + '%',
              width: size / 5 + '%',
              animationDelay: -index * 1.7 + 's',
            }}
          />
        ))}
        <i className="meteor" />
        <i className="meteor distant" />
      </div>
      <canvas ref={sun} className="sun-disc" width="384" height="384" />
      <canvas ref={hills} className="terrain" width="1500" height="1080" />
    </div>
  )
}
