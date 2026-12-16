import { useState } from 'react'
import { image, projects, resume } from './data'
import { openPiece } from './navigation'
import { Icon, External, Links, Dialog } from './UI'

const screens = [
  [
    'status.png',
    'Enrollment status',
    'The progress tracker tells students when payment is due and what happens after verification.',
  ],
  [
    'payment.png',
    'Student payment options',
    'A student can pay at the cashier’s office or make a GCash transfer and submit proof for review.',
  ],
  [
    'cashier.png',
    'Cashier payment queue',
    'The cashier checks the payment against the college’s records. A submission alone leaves the enrollment unpaid.',
  ],
  [
    'approved.png',
    'Enrollment approval',
    'After payment verification and Registrar approval, the student sees the enrollment confirmation.',
  ],
  [
    'request.png',
    'Student document request form',
    'Students can request a record and see the cost per copy before submitting.',
  ],
]
function Screen({ index, open }) {
  const [src, title, note] = screens[index]
  return (
    <figure>
      <button
        className="screen"
        onClick={() => open(index)}
        aria-label={'Enlarge ' + title}
        aria-haspopup="dialog"
      >
        <img
          loading="lazy"
          src={image(src)}
          width={index === 3 ? 390 : 1366}
          height={index === 3 ? 844 : 768}
          alt={title}
        />
        <Icon name="expand" />
      </button>
      <figcaption>
        <b>{title}</b>
        {note}
      </figcaption>
    </figure>
  )
}
const milestones = [
  [
    'Student',
    'Proof uploaded',
    'The cashier still needs to match the transfer to the college’s records.',
  ],
  [
    'Cashier',
    'Payment verified',
    'The payment is confirmed. Enrollment is pending Registrar review.',
  ],
  ['Registrar', 'Enrollment approved', 'The student can now view their enrollment confirmation.'],
]
function PaymentExample() {
  const [step, setStep] = useState(0)
  return (
    <div className="payment-example">
      <div role="group" aria-label="Example enrollment steps">
        {milestones.map(([role, status], i) => (
          <button key={role} aria-pressed={step === i} onClick={() => setStep(i)}>
            <span>
              0{i + 1} · {role}
            </span>
            {status}
          </button>
        ))}
      </div>
      <p aria-live="polite">
        <strong>Student view</strong> <span key={step}>{milestones[step][2]}</span>
      </p>
    </div>
  )
}
function Nexus({ p, details }) {
  const [zoom, setZoom] = useState(null)
  return (
    <article id={p.id} className="nexus">
      <div className="feature">
        <div className="feature-copy">
          <div className="label">Featured capstone</div>
          <h3>{p.name}</h3>
          <p>
            Students at Danao Technological College can follow their enrollment from payment to
            approval. I built a tracker that shows when to pay, when to wait and who acts next.
          </p>
          <p className="tech">{p.tech.replaceAll(', ', ' · ')}</p>
          <div className="actions">
            <button
              className="btn secondary"
              aria-expanded={details}
              aria-controls="case-study"
              onClick={() => {
                location.hash = details ? p.id : 'case-study'
              }}
            >
              <Icon name={details ? 'close' : 'plus'} size={17} />
              {details ? 'Close case study' : 'Read case study'}
            </button>
            <Links project={p} />
          </div>
        </div>
        <button
          className="stage"
          onClick={() => setZoom(0)}
          aria-label="Explore DTC Nexus screens"
          aria-haspopup="dialog"
        >
          <span className="desktop">
            <img
              width="1366"
              height="768"
              src={image('status.png')}
              alt="Enrollment tracker with payment due before Registrar review"
            />
          </span>
          <span className="phone">
            <img
              width="390"
              height="844"
              src={image('phone.png')}
              alt="Mobile enrollment tracker"
            />
          </span>
          <span className="zoom">
            <Icon name="expand" size={18} />
          </span>
        </button>
      </div>
      <div className="study" id="case-study" tabIndex={-1} hidden={!details}>
        <div className="label">DTC Nexus · Enrollment</div>
        <h4>I uploaded my payment proof. Why is my enrollment still pending?</h4>
        <div className="columns">
          <p>
            A student uploads proof of a GCash transfer. The cashier checks it against the college’s
            records. Once the cashier verifies payment, the Registrar can review the enrollment.
          </p>
          <p>
            I managed the project and built the application, from the database to the status
            screens. I added role checks that keep a student’s upload separate from a cashier’s
            decision.
          </p>
        </div>
        {details && <PaymentExample />}
        <div className="steps">
          {[0, 1, 2, 3].map((n) => (
            <Screen index={n} open={setZoom} key={n} />
          ))}
        </div>
        <p className="note">
          These screenshots show separate sample records from our local build. Some still use the
          earlier DTC EMS name.
        </p>
        <div className="columns">
          <div>
            <h5>What I tested locally</h5>
            <p>
              I tested what the system saves when a student uploads proof. The new record has no
              verifier. After verification, it shows which cashier approved the payment and when.
            </p>
          </div>
          <div>
            <h5>What students evaluated</h5>
            <p>
              During classroom visits and sessions in the administration building, 261 students
              tried the deployed version and answered a questionnaire. We tested later changes
              separately.
            </p>
          </div>
        </div>
        <div className="other-service">
          <button
            className="screen"
            onClick={() => setZoom(4)}
            aria-label="Enlarge student document request form"
            aria-haspopup="dialog"
          >
            <img
              loading="lazy"
              src={image('request.png')}
              width="1366"
              height="768"
              alt="Document request and fee summary"
            />
            <Icon name="expand" />
          </button>
          <div>
            <h5>Another service · Document requests</h5>
            <p>
              Students can also request a transcript or certificate. The form shows the fee per copy
              and a running total before they submit.
            </p>
          </div>
        </div>
        <div className="actions">
          <External className="link" href={resume}>
            <Icon name="doc" size={17} /> View résumé (PDF)
          </External>
          <button
            className="link"
            onClick={() => {
              document.querySelector('#dtc-nexus [aria-controls]').focus({ preventScroll: true })
              location.hash = p.id
            }}
          >
            Close case study
          </button>
        </div>
      </div>
      {zoom !== null && (
        <Viewer
          title="DTC Nexus"
          items={screens.map(([src, name, caption]) => ({ src: image(src), name, caption }))}
          initial={zoom}
          close={() => setZoom(null)}
          note="Local build · Sample data · Earlier DTC EMS branding"
        />
      )}
    </article>
  )
}

function Viewer({ items, initial, close, title, note }) {
  const [index, setIndex] = useState(initial)
  const move = (delta) => setIndex((i) => (i + delta + items.length) % items.length)
  const item = items[index]
  return (
    <Dialog
      title={title}
      kind="viewer"
      close={close}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') move(1)
        if (e.key === 'ArrowLeft') move(-1)
      }}
    >
      <div className="view-image" data-piece={item.id}>
        <External href={item.src} aria-label={'Open ' + item.name + ' at full size'}>
          <img key={item.src} src={item.src} alt={item.alt || item.name} />
        </External>
      </div>
      <div className="view-info">
        <div aria-live="polite">
          <h3>{item.name}</h3>
          <p>{item.caption}</p>
          {note && <small>{note}</small>}
        </div>
        {items.length > 1 && (
          <div className="pager">
            <button className="icon" aria-label="Previous image" onClick={() => move(-1)}>
              <Icon name="left" />
            </button>
            <span>
              {index + 1} / {items.length}
            </span>
            <button className="icon" aria-label="Next image" onClick={() => move(1)}>
              <Icon name="right" />
            </button>
          </div>
        )}
      </div>
    </Dialog>
  )
}
function Hipos({ p }) {
  const [slide, setSlide] = useState(0)
  const views = ['Home', 'Waste guide', 'Prevention', 'Sorting game', 'My buddy']
  return (
    <article id={p.id} className="hipos project">
      <div className="hipos-show">
        <div className="screens" aria-live="polite">
          {views.map((view, i) => {
            const offset = ((i - slide + 7) % 5) - 2
            return (
              <div
                className="mobile-frame"
                key={view}
                data-offset={offset}
                style={{ '--offset': offset }}
              >
                <img
                  alt={offset === 0 ? 'HIPOS ' + view : ''}
                  src={image('hipos.png')}
                  loading="lazy"
                  width="2070"
                  height="846"
                  style={{ left: -i * 107.69 + '%' }}
                />
              </div>
            )
          })}
        </div>
        <div className="pager">
          <button
            className="icon"
            aria-label="Previous HIPOS screen"
            onClick={() => setSlide((slide + 4) % 5)}
          >
            <Icon name="left" />
          </button>
          <span aria-live="polite">{views[slide]}</span>
          <button
            className="icon"
            aria-label="Next HIPOS screen"
            onClick={() => setSlide((slide + 1) % 5)}
          >
            <Icon name="right" />
          </button>
        </div>
      </div>
      <h3>{p.name}</h3>
      <p>
        I built a waste guide and sorting game that students can use offline after the first visit.
        They can look up an item, then practice choosing the right bin.
      </p>
      <Links project={p} />
    </article>
  )
}
function Fund({ p }) {
  const [paid, setPaid] = useState(false)
  return (
    <article id={p.id} className="project fund">
      <div className="fund-show">
        <div className="receipt">
          <div className="receipt-title">
            Class fund <small>Sample record</small>
          </div>
          <div aria-live="polite">
            <div>
              <span>Contribution due</span>
              <b>₱500</b>
            </div>
            <div>
              <span>Paid so far</span>
              <b key={String(paid)}>{paid ? '₱400' : '₱300'}</b>
            </div>
            <div className="total">
              <span>Balance</span>
              <b key={String(paid)}>{paid ? '₱100' : '₱200'}</b>
            </div>
          </div>
          <button onClick={() => setPaid(!paid)}>
            {paid ? 'Reset example' : 'Record ₱100 payment'}
          </button>
        </div>
      </div>
      <h3>{p.name}</h3>
      <p>
        I built a Vue app to track class contributions by category. Try recording ₱100 above to see
        the balance change. In the app, each payment also appears in the student’s printable
        history.
      </p>
      <Links project={p} />
    </article>
  )
}
function TypeStudy({ p }) {
  const [slant, setSlant] = useState(5)
  const [word, setWord] = useState('DANAO')
  const [outline, setOutline] = useState(false)
  return (
    <article id={p.id} className="type">
      <div>
        <div className="label">Type design tool</div>
        <h3>{p.name}</h3>
        <p>
          I built a browser editor for drawing letterforms, adjusting outlines and exporting
          TrueType fonts. Try the slant on this Apex Swipe Racing lettering study, inspired by the
          Danao Trail Riders kit.
        </p>
        <div className="actions">
          <Links project={p} />
          <button
            className="link"
            aria-haspopup="dialog"
            onClick={() => openPiece('piece/danao-trail-riders/apparel')}
          >
            View the jersey <Icon name="expand" size={16} />
          </button>
        </div>
      </div>
      <div className="specimen">
        <div className="display-type" aria-hidden="true">
          <span
            style={{
              transform: 'skewX(' + -slant + 'deg)',
              fontSize: Math.min(22, 103 / (word.length || 5)) + 'cqw',
            }}
            className={outline ? 'outline' : ''}
          >
            {word || 'DANAO'}
          </span>
        </div>
        <div className="type-controls">
          <label>
            Text
            <input
              value={word}
              maxLength={9}
              spellCheck="false"
              onChange={(e) =>
                setWord(
                  e.target.value
                    .toUpperCase()
                    .replace(/[^A-Z0-9 ]/g, '')
                    .slice(0, 9),
                )
              }
            />
          </label>
          <label>
            Slant {slant}°
            <input
              type="range"
              min="-12"
              max="20"
              value={slant}
              onChange={(e) => setSlant(+e.target.value)}
            />
          </label>
          <label className="check">
            <input
              type="checkbox"
              checked={outline}
              onChange={(e) => setOutline(e.target.checked)}
            />
            Outline
          </label>
        </div>
      </div>
    </article>
  )
}
export function Work({ study }) {
  return (
    <section id="projects" className="wrap work" aria-labelledby="work-title">
      <h2 id="work-title">
        Selected work<span>.</span>
      </h2>
      <Nexus p={projects[0]} details={study} />
      <div className="pair">
        <Hipos p={projects[1]} />
        <Fund p={projects[2]} />
      </div>
      <TypeStudy p={projects[3]} />
    </section>
  )
}
