import { useLayoutEffect, useRef } from 'react'
import { github } from './data'

const drawings = {
  close: <path d="m6 6 12 12M6 18 18 6" />,
  menu: <path d="M3 7h18M3 17h18" />,
  play: <path d="M6 3v18l14-9z" fill="currentColor" stroke="none" />,
  pause: <path d="M8 5v14m8-14v14" strokeWidth="4" />,
  prev: <path d="M5 5v14M19 5 8 12l11 7Z" />,
  next: <path d="M19 5v14M5 5l11 7-11 7Z" />,
  repeat: <path d="m17 2 4 4-4 4m4-4H7a4 4 0 0 0-4 4m4 12-4-4 4-4m-4 4h14a4 4 0 0 0 4-4" />,
  shuffle: (
    <path d="M3 6h2c7 0 6 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 3-1 4-3m6-6c1-2 2-3 4-3h2m-3-3 3 3-3 3" />
  ),
  terminal: <path d="m4 5 7 7-7 7m9-1h7" />,
  sound: <path d="M2 10v4m5-9v14m5-17v20m5-15v10m5-8v6" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" />
    </>
  ),
  moon: <path d="M21 14a9 9 0 0 1-11-11A9.2 9.2 0 1 0 21 14Z" />,
  doc: (
    <>
      <path d="M6 2h8l5 5v15H5V2Zm8 0v6h5M9 12h6m-6 5h4" />
    </>
  ),
  expand: <path d="M9 4H4v5m11-5h5v5m0 6v5h-5M4 15v5h5" />,
  plus: <path d="M12 4v16M4 12h16" />,
  left: <path d="m15 5-7 7 7 7" />,
  right: <path d="m9 5 7 7-7 7" />,
  mail: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="m3 6 9 7 9-7" />
    </>
  ),
  message: <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5 8 8 0 0 1-3-.6L4 20l1.6-5.5a8 8 0 0 1-.6-3A7.5 7.5 0 0 1 12.5 4 7.5 7.5 0 0 1 20 11.5Z" fill="currentColor" stroke="none" />,
  copy: (
    <>
      <rect x="8" y="8" width="13" height="13" rx="2" />
      <path d="M4 16H3V3h13v1" />
    </>
  ),
  github: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12 .75a11.5 11.5 0 0 0-3.64 22.41c.57.1.79-.25.79-.55v-2.17c-3.21.7-3.89-1.36-3.89-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.35.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.18a11.1 11.1 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06a4.45 4.45 0 0 1 1.19 3.1c0 4.42-2.7 5.4-5.26 5.69.42.36.78 1.05.78 2.13v3.16c0 .3.21.66.8.55A11.5 11.5 0 0 0 12 .75Z"
    />
  ),
  insta: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.3" />
      <circle cx="17.6" cy="6.5" r=".8" fill="currentColor" />
    </>
  ),
  linkedin: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="3" />
      <path d="M6.5 9v9M6.5 5.8v.01" strokeWidth="2.4" />
      <path d="M10.5 18v-9m0 4.1c0-3.1 7-3.1 7 0V18" strokeWidth="2.4" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
}
export function Icon({ name, size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {drawings[name]}
    </svg>
  )
}
export function Brand() {
  return (
    <a href="#home" className="brand" aria-label="secre.alt — Eldren Dela Cruz home">
      <span>
        secre<span>.alt</span>
      </span>
    </a>
  )
}
export function External({ children, href, ...props }) {
  return (
    <a {...props} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}
export function Links({ project: p }) {
  return (
    <div className="actions">
      {p.demo && (
        <External className="link" href={p.demo}>
          Live demo
        </External>
      )}
      {p.repo && (
        <External className="link" href={github + '/' + p.repo}>
          <Icon name="github" size={17} />
          View source
        </External>
      )}
    </div>
  )
}
export function Dialog({ children, close, title, kind = '', onKeyDown }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const dialog = ref.current
    const trigger = document.activeElement
    dialog.showModal()
    const first = dialog.querySelector('[data-focus]')
    first?.focus()
    return () => {
      dialog.close()
      if (trigger?.isConnected) trigger.focus({ preventScroll: true })
    }
  }, [])
  return (
    <dialog
      ref={ref}
      className={'dialog ' + kind}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
      onKeyDown={onKeyDown}
    >
      <div className="inside">
        <button className="icon close" aria-label="Close" onClick={close}>
          <Icon name="close" />
        </button>
        {children}
      </div>
    </dialog>
  )
}
