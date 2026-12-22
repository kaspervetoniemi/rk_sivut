import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { companyContact, emailHref, phoneHref } from '../data/contact'
import { services } from '../data/services'
import { navigation } from '../data/site'
import { button, Icon, LogoImage, textLink } from './ui'

function Brand({ visible, onLight }: { visible: boolean; onLight: boolean }) {
  return <Link to="/#etusivu" aria-label="Rakennus Vetoniemi Oy – Etusivu" aria-hidden={!visible} tabIndex={visible ? undefined : -1}
    className={`inline-flex size-11 items-center justify-center font-display text-lg leading-none tracking-[-.07em] transition-[opacity,translate,color] duration-300 ${onLight ? 'text-work-ink focus-visible:outline-work-ink' : 'text-heading'} ${visible ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-1 opacity-0'}`}>
    <LogoImage src="icon-on-light_3.svg" alt="" fallback="RV" className={`size-8 ${onLight ? '' : 'grayscale invert'}`} />
  </Link>
}

export default function Header() {
  const { pathname } = useLocation()
  const header = useRef<HTMLElement>(null)
  const menu = useRef<HTMLDialogElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const [pastHero, setPastHero] = useState(false)
  const [onLight, setOnLight] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // Sivut merkitsevät osionsa: data-hero = logo piiloon, data-light = vaalea tausta.
  useEffect(() => {
    function updateHeader() {
      const heroBounds = document.querySelector('[data-hero]')?.getBoundingClientRect()
      const headerCenter = (header.current?.offsetHeight ?? 80) / 2
      setPastHero(!heroBounds || heroBounds.bottom <= 0)
      setOnLight(Array.from(document.querySelectorAll('[data-light]')).some(element => {
        const bounds = element.getBoundingClientRect()
        return bounds.top <= headerCenter && bounds.bottom > headerCenter
      }))
    }
    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    window.addEventListener('resize', updateHeader)
    return () => {
      window.removeEventListener('scroll', updateHeader)
      window.removeEventListener('resize', updateHeader)
    }
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [menuOpen])

  const closeMenu = () => menu.current?.close()

  return <>
    <header ref={header} className="@container pointer-events-none fixed inset-x-0 top-0 z-30 flex h-(--nav-height) items-center justify-between gap-3 px-(--gutter) max-[769px]:h-auto max-[769px]:pt-[calc(env(safe-area-inset-top)_+_20px)] max-[769px]:pr-[max(16px,env(safe-area-inset-right))] max-[769px]:pb-3 max-[769px]:pl-[max(16px,env(safe-area-inset-left))]">
      <Brand visible={pastHero} onLight={onLight} />
      <div className="pointer-events-auto flex items-center gap-2">
        <a href={phoneHref} aria-label={`Soita numeroon ${companyContact.phone}`}
          className={`grid size-11 shrink-0 place-items-center rounded-full border bg-white text-base transition-colors hover:bg-button-hover max-[769px]:border-white/25 max-[769px]:bg-base/85 max-[769px]:text-heading max-[769px]:backdrop-blur-md max-[769px]:hover:bg-panel @max-[250px]:hidden ${onLight ? 'border-work-line focus-visible:outline-work-ink' : 'border-transparent'}`}>
          <Icon name="phone" />
        </a>
        <button ref={menuButton} type="button" aria-label="Avaa valikko" aria-haspopup="dialog" aria-controls="sivuvalikko" aria-expanded={menuOpen} onClick={() => { menu.current?.showModal(); setMenuOpen(true) }}
          className={`${button} shrink-0 border-white/25 bg-base/85 text-heading backdrop-blur-md hover:bg-panel max-[769px]:size-11 max-[769px]:p-0 ${onLight ? 'focus-visible:outline-work-ink' : ''}`}>
          <span className="max-[769px]:hidden">Valikko</span>
          <svg aria-hidden="true" width="17" height="15" viewBox="0 0 17 15" fill="none" className="max-[769px]:size-5"><path d="M1 5h15M5 10h11" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" /></svg>
        </button>
      </div>
    </header>

    <dialog id="sivuvalikko" ref={menu} aria-labelledby="menu-heading" onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }} onCancel={event => { event.preventDefault(); event.currentTarget.close() }} onClose={() => { setMenuOpen(false); menuButton.current?.focus() }} className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(100%,440px)] max-w-none border-l border-edge bg-panel p-6 text-heading sm:p-9 max-[769px]:pt-[max(24px,calc(env(safe-area-inset-top)_+_12px))] max-[769px]:pr-[max(24px,env(safe-area-inset-right))] max-[769px]:pl-[max(24px,env(safe-area-inset-left))]">
      <div className="flex items-center justify-between border-b border-edge pb-4">
        <LogoImage src="icon-on-light_3.svg" alt="" fallback="RV" className="size-7 grayscale invert" />
        <h2 id="menu-heading" className="sr-only">Valikko</h2>
        <button type="button" autoFocus aria-label="Sulje valikko" onClick={closeMenu} className="grid size-11 place-items-center hover:bg-white/12"><Icon name="close" /></button>
      </div>
      <nav aria-label="Päävalikko" className="mt-5">
                {navigation.map(({ name, href }) => href === '/#palvelut' ?
          <details key={href} className="group border-b border-edge">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-2 text-lg hover:bg-base [&::-webkit-details-marker]:hidden">
              {name}<Icon name="down" className="size-5 text-icon group-open:rotate-180" />
            </summary>
            <ul className="border-t border-edge pb-2 pl-3">
              {services.map(({ slug, title }) => <li key={slug}>
                <Link to={`/palvelut/${slug}`} onClick={closeMenu} className="flex min-h-11 w-full items-center px-2 text-sm text-heading hover:bg-base">{title}</Link>
              </li>)}
            </ul>
          </details> :
                <Link key={href} to={href} onClick={closeMenu} className="flex min-h-14 items-center justify-between gap-3 border-b border-edge px-2 text-lg hover:bg-base">{name}<Icon name="arrow" className="size-5 text-icon" /></Link>)}
      </nav>
      <address className="mt-4 flex flex-col text-sm not-italic">
        <a href={phoneHref} className={`inline-flex min-h-11 w-fit items-center gap-3 px-2 ${textLink}`}><Icon name="phone" className="size-4" />{companyContact.phone}</a>
        <a href={emailHref} className={`inline-flex min-h-11 w-fit items-center gap-3 px-2 ${textLink}`}><Icon name="mail" className="size-4" />{companyContact.email}</a>
      </address>
    </dialog>
  </>
}