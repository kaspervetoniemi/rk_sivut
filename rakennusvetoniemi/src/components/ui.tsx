import { useState } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { references } from '../data/references'
import type { IconName } from '../data/site'

export const container = 'mx-auto w-[calc(100%-2*var(--gutter))] max-w-(--content-width)'
export const section = 'py-(--section-space)'
export const pageTop = 'pt-[calc(var(--nav-height)_+_env(safe-area-inset-top))]'
export const button = 'inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full border px-5 py-2.5 font-display text-sm font-normal tracking-[.08em] uppercase transition-colors'
export const textLink = 'transition-colors hover:text-white hover:underline underline-offset-4'
export const imageUrl = (file: string) => `${import.meta.env.BASE_URL}images/${file}`

const paths: Record<IconName, string> = {
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  down: 'M12 4v15m-5-5 5 5 5-5',
  clock: 'M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  home: 'M3 11 12 3l9 8M5 10v10h14V10m-9 10v-6h4v6',
  list: 'M6 3h12v18H6zM9 8h6m-6 4h6m-6 4h4',
  check: 'M12 2.5 20 6v5c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-3.5ZM8.5 12l2.5 2.5 4.5-5',
  phone: 'M8 3H5a2 2 0 0 0-2 2 16 16 0 0 0 16 16 2 2 0 0 0 2-2v-3l-5-2-1.5 2.5a13 13 0 0 1-7-7L10 8 8 3Z',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  pin: 'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  close: 'm5 5 14 14M19 5 5 19',
}

export function Icon({ name, className = 'size-5' }: { name: IconName; className?: string }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

export function LogoImage({ src, alt, className, fallback }: { src: string; alt: string; className: string; fallback: string }) {
  const [failed, setFailed] = useState(false)
  return failed ? <span className="text-sm">{fallback}</span> :
    <img src={imageUrl(src)} alt={alt} className={className} onError={() => setFailed(true)} />
}

export function Action({ children, secondary = false, to, className = '' }: {
  children: ReactNode; secondary?: boolean; to?: string; className?: string
}) {
  const classes = `${button} ${secondary ? 'border-white/45 bg-transparent text-heading hover:bg-white/12' : 'border-transparent bg-white text-base hover:bg-button-hover'} ${className}`
  return to ? <Link to={to} className={classes}>{children}</Link> : <button type="submit" className={classes}>{children}</button>
}

export function SectionTitle({ children, id, description, onLight = false, as: Heading = 'h2' }: {
  children: ReactNode; id: string; description?: string; onLight?: boolean; as?: 'h1' | 'h2'
}) {
  return <div className="max-w-md">
    <Heading id={id} className={`text-[clamp(1.8rem,3.4vw,3rem)] leading-tight font-light tracking-[.045em] uppercase ${onLight ? 'text-work-ink' : ''}`}>{children}</Heading>
    {description && <p className={`mt-4 ${onLight ? 'text-work-copy' : 'max-w-sm'}`}>{description}</p>}
  </div>
}

export function SectionDivider() {
  return <div aria-hidden="true" className={`${container} h-px bg-line`} />
}

export function Photo({ src, alt, hero = false, concealed, className = '', imageClassName = '', eager = false }: {
  src: string; alt: string; hero?: boolean; concealed?: boolean; className?: string; imageClassName?: string; eager?: boolean
}) {
  const [failed, setFailed] = useState(false)
  const position = hero || concealed !== undefined ? 'absolute inset-0' : 'relative'
  return <div aria-hidden={concealed} className={`${position} ${hero ? 'bg-base' : 'overflow-hidden bg-field'} ${className}`}>
    {failed ?
      <div role="img" aria-label={alt} className="absolute inset-0 grid place-content-center justify-items-center gap-2 text-center text-sm text-copy"><Icon name="home" className="size-7" />Kuva ei ole saatavilla</div> :
      <img src={imageUrl(src)} alt={alt} loading={hero || eager ? 'eager' : 'lazy'} fetchPriority={hero ? 'high' : undefined} onError={() => setFailed(true)} className={`absolute inset-0 size-full object-cover object-center ${imageClassName}`} />}
  </div>
}

export function ReferenceCard({ name, text, alt, image, place }: (typeof references)[number]) {
  return <article className="group min-w-0">
    <Photo src={image} alt={alt} className="aspect-[4/3]" imageClassName="motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]" />
    <div className="border-b border-work-line pt-4 pb-5 sm:pt-5">
      <p className="mb-1.5 text-sm tracking-[.08em] text-work-copy uppercase">{place}</p>
      <h3 className="text-[clamp(1.5rem,2.5vw,2.1rem)] leading-tight font-light text-work-ink">{name}</h3>
      <p className="mt-2 text-sm text-work-copy">{text}</p>
    </div>
  </article>
}