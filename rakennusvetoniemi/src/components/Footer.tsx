import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { contactInfo } from '../data/contact'
import { services } from '../data/services'
import { cookies, navigation, privacy } from '../data/site'
import { container, Icon, LogoImage, textLink } from './ui'

export default function Footer() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [open])

  return <>
    <footer className="border-t border-line bg-footer">
      <div className={`${container} pt-12 sm:pt-16`}>
        <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          <Link to="/#etusivu" className="-order-1 inline-flex min-h-11 items-start justify-self-start self-start text-heading lg:order-0 lg:col-start-2 lg:row-start-1">
            <LogoImage src="logo-stacked-on-light_2.svg" alt="Rakennus Vetoniemi Oy" fallback="Rakennus Vetoniemi Oy" className="h-auto w-27 grayscale invert sm:w-30" />
          </Link>
          <div className="lg:col-start-1 lg:row-start-1">
            <h2 className="mb-2">Yhteystiedot</h2>
            <address className="grid text-sm not-italic">
              {contactInfo.map(({ label, value, href }) => href ? <a key={label} className={`inline-flex min-h-11 w-fit items-center ${textLink}`} href={href}>{value}</a> : <span key={label} className="py-1">{label === 'Y-tunnus' ? `${label}: ` : ''}{value}</span>)}
            </address>
          </div>
          <nav aria-label="Sivusto" className="lg:col-start-3 lg:row-start-1"><h2 className="mb-1">Sivusto</h2>
            <ul>{navigation.map(({ name, href }) => <li key={href}><Link to={href} className={`inline-flex min-h-11 items-center text-sm ${textLink}`}>{name}</Link></li>)}</ul>          </nav>
          <nav aria-label="Palvelut" className="lg:col-start-4 lg:row-start-1"><h2 className="mb-1">Palvelut</h2>
            <ul>{services.map(({ slug, title }) => <li key={slug}><Link to={`/palvelut/${slug}`} className={`inline-flex min-h-11 items-center text-sm ${textLink}`}>{title}</Link></li>)}</ul>
          </nav>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 border-t border-line py-3 text-sm">
          <p>© {new Date().getFullYear()} Rakennus Vetoniemi Oy</p>
          <div className="flex flex-wrap gap-x-5">
            <Link to="/tietosuoja" className={`inline-flex min-h-11 items-center text-xs font-medium tracking-[.08em] uppercase ${textLink}`}>{privacy.title}</Link>
            <button type="button" onClick={() => { dialog.current?.showModal(); setOpen(true) }} className={`min-h-11 ${textLink}`}>{cookies.title}</button>
          </div>
        </div>
      </div>
    </footer>

    <dialog ref={dialog} aria-labelledby="cookies-heading" onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }} onClose={() => setOpen(false)} className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-[4px] border border-field-edge bg-panel p-0 text-copy">
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-2">
          <h2 id="cookies-heading" className="pt-2 text-2xl leading-tight">{cookies.title}</h2>
          <button type="button" autoFocus aria-label="Sulje" onClick={() => dialog.current?.close()} className="grid size-11 shrink-0 place-items-center text-heading hover:bg-white/12"><Icon name="close" /></button>
        </div>
        <p className="mt-3">{cookies.text}</p>
      </div>
    </dialog>
  </>
}