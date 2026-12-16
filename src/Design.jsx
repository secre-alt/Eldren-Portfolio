import { useState, useRef, useEffect, useLayoutEffect } from 'react'
import { designs, houses, logos, portraits, email, instagram } from './data'
import { openPiece, replacePiece, leavePiece } from './navigation'
import { Dialog, Icon, External } from './UI'
import { useEntrance } from './motion'

const apparel = [...designs.slice(0, 4), ...houses, ...designs.slice(4)]
const categories = ['All', ...new Set(apparel.map((item) => item.category))]
const collections = {
  jerseys: ['Featured', [designs[0], logos[0], logos[3], houses[2], portraits[0], portraits[1]]],
  apparel: ['Apparel', apparel],
  logos: ['Logos', logos],
  artworks: ['Portraits', portraits],
}
const variants = logos.slice(0, 2)
const slug = (category) => category.toLowerCase().replaceAll(' ', '-')
const apparelRoute = (category) => (category === 'All' ? 'apparel' : 'apparel/' + slug(category))
const itemRoute = (item, collection) => 'piece/' + item.id + '/' + collection
const label = (item) => [item.name, item.label].filter(Boolean).join(' · ')
const compare = 'apparel/house-jerseys'

function Swatches({ selected, choose }) {
  return (
    <div className="swatches" role="group" aria-label="Art’s & Merch colors">
      {variants.map((v) => (
        <button
          key={v.id}
          data-color={v.id}
          onClick={() => choose(v)}
          aria-label={v.label}
          title={v.label}
          aria-pressed={selected === v}
        >
          <span />
        </button>
      ))}
    </div>
  )
}

function CopyLink() {
  const [state, setState] = useState('')
  const field = useRef(null)
  const url = new URL(location.pathname + location.hash, location.origin).href
  useEffect(() => {
    if (state === 'manual') field.current?.select()
    if (state !== 'copied') return
    const timer = setTimeout(() => setState(''), 3000)
    return () => clearTimeout(timer)
  }, [state])
  async function copy() {
    try {
      await navigator.clipboard.writeText(url)
      setState('copied')
    } catch {
      setState('manual')
      field.current?.select()
    }
  }
  return (
    <>
      <button className="link" onClick={copy} aria-live="polite">
        <Icon name="copy" size={16} />
        {state === 'copied' ? 'Link copied' : 'Copy link'}
      </button>
      {state === 'manual' && (
        <label className="manual">
          Copy this link
          <input ref={field} readOnly value={url} onFocus={(e) => e.target.select()} />
        </label>
      )}
    </>
  )
}

function DesignViewer({ item, pieces, title, collection, choose, close }) {
  const index = pieces.indexOf(item)
  const move = (delta) => choose(pieces[(index + delta + pieces.length) % pieces.length])
  const ask =
    'mailto:' + email + '?subject=' + encodeURIComponent('Design inquiry — ' + label(item))
  return (
    <Dialog
      title={title + ' design viewer'}
      kind="viewer art-viewer"
      close={close}
      onKeyDown={(e) => {
        if (e.target.tagName === 'INPUT') return
        if (e.key === 'ArrowRight') move(1)
        if (e.key === 'ArrowLeft') move(-1)
      }}
    >
      <div className="view-image" data-piece={item.id}>
        <External href={item.src} aria-label={'Open ' + label(item) + ' at full size'}>
          <img key={item.src} src={item.src} alt={item.alt || item.name + ' apparel mockup'} />
        </External>
      </div>
      <div className="view-info">
        <div aria-live="polite">
          <h3>{item.name}</h3>
          <p>{item.caption}</p>
        </div>
        {pieces.length > 1 && (
          <div className="pager">
            <button className="icon" aria-label="Previous image" onClick={() => move(-1)}>
              <Icon name="left" />
            </button>
            <span>
              {index + 1} / {pieces.length}
            </span>
            <button className="icon" aria-label="Next image" onClick={() => move(1)}>
              <Icon name="right" />
            </button>
          </div>
        )}
      </div>
      <div className="viewer-actions actions">
        {variants.includes(item) && <Swatches selected={item} choose={choose} />}
        {houses.includes(item) && collection !== compare && (
          <button className="link" onClick={() => leavePiece(compare, false)}>
            Compare all 4 jerseys
          </button>
        )}
        <a className="link" href={ask}>
          <Icon name="mail" size={16} /> Discuss a design
        </a>
        <CopyLink key={item.id} />
      </div>
    </Dialog>
  )
}

function Tile({ item, collection, featured, chooseVariant }) {
  const house = houses.includes(item)
  const portrait = portraits.includes(item)
  const variant = featured && variants.includes(item)
  const type = house ? 'house' : portrait ? 'portrait' : logos.includes(item) ? 'logo' : 'team'
  const discipline = portrait ? 'Digital portrait' : type === 'logo' ? 'Logo design' : item.category
  const desc = featured ? (variant ? item.label : item.caption) : item.label
  return (
    <article className={type} style={portrait ? { flexGrow: item.width / item.height } : undefined}>
      <button
        className="kit"
        data-piece={item.id}
        aria-haspopup="dialog"
        aria-label={'View ' + label(item)}
        onClick={() => openPiece(itemRoute(item, collection))}
      >
        <img
          key={item.id}
          loading="lazy"
          decoding="async"
          src={item.thumb || item.src}
          alt={item.alt || item.name + ' apparel mockup'}
          width={item.width}
          height={item.height}
        />
        <span className="zoom" aria-hidden="true">
          <Icon name="expand" size={17} />
        </span>
        <span className="kit-prompt" aria-hidden="true">
          Explore design <Icon name="right" size={15} />
        </span>
      </button>
      <div className="tile-meta">{discipline}</div>
      <div className="tile-title">
        <h4>{item.name}</h4>
        {variant && <Swatches selected={item} choose={chooseVariant} />}
      </div>
      {desc && <p>{desc}</p>}
      {featured && house && (
        <a className="link" href={'#' + compare}>
          Compare all 4 jerseys
        </a>
      )}
    </article>
  )
}

export default function Design({ route }) {
  const [variant, setVariant] = useState(variants[0])
  const section = Object.hasOwn(collections, route.section) ? route.section : 'jerseys'
  const featured = section === 'jerseys'
  const [title, group] = collections[section]
  const filter =
    (section === 'apparel' && categories.find((c) => slug(c) === route.filter)) || 'All'
  const collection = section === 'apparel' ? apparelRoute(filter) : section
  useEntrance('.gallery article', collection)
  const color = variants.find((v) => v.id === route.viewer) || variant
  useLayoutEffect(() => {
    if (featured && color !== variant) setVariant(color)
  }, [featured, color, variant])
  const pieces = featured
    ? group.map((item) => (item === variants[0] ? color : item))
    : filter === 'All'
      ? group
      : group.filter((item) => item.category === filter)
  const active = pieces.find((item) => item.id === route.viewer)
  useLayoutEffect(() => {
    if (route.viewer && !active) leavePiece(collection, false)
  }, [route, active, collection])
  function choose(piece) {
    replacePiece(itemRoute(piece, collection))
  }
  function close() {
    leavePiece(collection)
  }
  return (
    <section id="jerseys" className="wrap design" aria-labelledby="design-title">
      <div className="design-intro">
        <div>
          <p className="design-eyebrow">The visual side</p>
          <h2 id="design-title">
            Design<span>.</span>
          </h2>
        </div>
        <p className="design-summary">
          Team colors. Bold identities. Characters with a story.
          A selection of my apparel, logos, and digital portraits.
        </p>
      </div>
      <div className="collection-links" role="group" aria-label="Design collections">
        {Object.entries(collections).map(([id, [name, images]]) => (
          <a key={id} href={'#' + id} aria-current={section === id ? 'true' : undefined}>
            {name}
            <span>{String(images.length).padStart(2, '0')}</span>
          </a>
        ))}
      </div>
      <div
        className={collection === compare ? 'collection comparing' : 'collection'}
        id={featured ? 'featured' : section}
      >
        <div className="gallery-heading">
          <div className="gallery-label" aria-live="polite">
            <h3>
              {featured
                ? 'Featured designs'
                : section === 'logos'
                  ? 'Logo design'
                  : section === 'artworks'
                    ? 'Digital portraits'
                    : filter === 'All'
                      ? 'Team apparel'
                      : filter}
            </h3>
            <span className="gallery-count">
              {pieces.length} {featured ? 'selected pieces' : pieces.length === 1 ? 'design' : 'designs'}
            </span>
          </div>
          <span className="gallery-hint">
            Select a design to explore <Icon name="expand" size={14} />
          </span>
          {collection === compare && (
            <a className="link" href="#apparel">
              All apparel
            </a>
          )}
        </div>
        {section === 'apparel' && (
          <div className="filters" role="group" aria-label="Filter apparel">
            {categories.map((c) => (
              <button
                key={c}
                aria-pressed={filter === c}
                onClick={() => {
                  location.hash = apparelRoute(c)
                }}
              >
                {c}
              </button>
            ))}
          </div>
        )}
        <div
          key={collection}
          className={
            'gallery ' + (featured ? 'featured' : section === 'artworks' ? 'portraits' : section)
          }
        >
          {pieces.map((item) => (
            <Tile
              key={featured && variants.includes(item) ? 'merch' : item.id}
              item={item}
              featured={featured}
              collection={collection}
              chooseVariant={setVariant}
            />
          ))}
        </div>
      </div>
      {section === 'artworks' && (
        <div className="more-art">
          <External className="link" href={instagram}>
            <Icon name="insta" /> More artwork on Instagram
          </External>
        </div>
      )}
      {active && (
        <DesignViewer
          item={active}
          pieces={pieces}
          collection={collection}
          title={title}
          choose={choose}
          close={close}
        />
      )}
    </section>
  )
}
