import { useEffect, useRef, useState } from 'react'
import type { FormEvent, MouseEvent, ReactNode } from 'react'
import { companyContact, emailHref, phoneHref } from './data/contact'
import { references as projects } from './data/references'
import { services } from './data/services'

const navigation = [
  ['Etusivu', '#etusivu'], ['Palvelut', '#palvelut'], ['Referenssit', '#referenssit'],
  ['Miksi valita meidät', '#miksi-me'], ['Ota yhteyttä', '#yhteystiedot'],
]

const paths = {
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

type IconName = keyof typeof paths
const values: { name: string; text: string; icon: IconName }[] = [
  { name: 'Aikataulut pitävät', text: 'Sovimme työvaiheet ja pidämme sinut ajan tasalla.', icon: 'clock' },
  { name: 'Kotimainen työ', text: 'Rakennamme suomalaisella ammattitaidolla.', icon: 'home' },
  { name: 'Selkeä hinnoittelu', text: 'Tiedät, mitä tarjous sisältää ennen töiden alkua.', icon: 'list' },
  { name: 'Siisti työnjälki', text: 'Viimeistelemme työn ja jätämme jälkeemme siistin kohteen.', icon: 'check' },
]

const container = 'mx-auto w-[calc(100%-2*var(--gutter))] max-w-(--content-width)'
const section = 'py-(--section-space)'
const button = 'inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full border px-5 py-2.5 font-display text-sm font-normal tracking-[.08em] uppercase transition-colors'
const textLink = 'transition-colors hover:text-white hover:underline underline-offset-4'
const input = 'w-full rounded-[3px] border border-field-edge bg-field px-4 py-3 text-sm text-heading placeholder:text-copy focus:border-white'
const imageUrl = (file: string) => `${import.meta.env.BASE_URL}images/${file}`

function Icon({ name, className = 'size-5' }: { name: IconName; className?: string }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

function LogoImage({ src, alt, className, fallback }: { src: string; alt: string; className: string; fallback: string }) {
  const [failed, setFailed] = useState(false)
  return failed ? <span className="text-sm">{fallback}</span> :
    <img src={imageUrl(src)} alt={alt} className={className} onError={() => setFailed(true)} />
}

function Brand({ visible, onLight }: { visible: boolean; onLight: boolean }) {
  return <a href="#etusivu" aria-label="Rakennus Vetoniemi Oy – Etusivu" aria-hidden={!visible} tabIndex={visible ? undefined : -1}
    className={`inline-flex size-11 items-center justify-center font-display text-lg leading-none tracking-[-.07em] transition-[opacity,translate,color] duration-300 ${onLight ? 'text-work-ink focus-visible:outline-work-ink' : 'text-heading'} ${visible ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-1 opacity-0'}`}>
    <LogoImage src="icon-on-light_3.svg" alt="" fallback="RV" className={`size-8 ${onLight ? '' : 'grayscale invert'}`} />
  </a>
}

function Action({ children, secondary = false, onClick, className = '' }: {
  children: ReactNode; secondary?: boolean; onClick?: () => void; className?: string
}) {
  const classes = `${button} ${secondary ? 'border-white/45 bg-transparent text-heading hover:bg-white/12' : 'border-transparent bg-white text-base hover:bg-button-hover'} ${className}`
  return <button type={onClick ? 'button' : 'submit'} onClick={onClick} className={classes}>{children}</button>
}

function SectionTitle({ children, id, description, onLight = false }: {
  children: ReactNode; id: string; description?: string; onLight?: boolean
}) {
  return <div className="max-w-md">
    <h2 id={id} className={`text-[clamp(1.8rem,3.4vw,3rem)] leading-tight font-light tracking-[.045em] uppercase ${onLight ? 'text-work-ink' : ''}`}>{children}</h2>
    {description && <p className={`mt-4 ${onLight ? 'text-work-copy' : 'max-w-sm'}`}>{description}</p>}
  </div>
}

function SectionDivider() {
  return <div aria-hidden="true" className={`${container} h-px bg-line`} />
}

function Photo({ src, alt, hero = false, concealed, className = '', imageClassName = '', eager = false }: {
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

function Card({ name, text, alt, image, place }: (typeof projects)[number]) {
  return <article className="group min-w-0">
    <Photo src={image} alt={alt} className="aspect-[4/3]" imageClassName="motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]" />
    <div className="border-b border-work-line pt-4 pb-5 sm:pt-5">
      <p className="mb-1.5 text-sm tracking-[.08em] text-work-copy uppercase">{place}</p>
      <h3 className="text-[clamp(1.5rem,2.5vw,2.1rem)] leading-tight font-light text-work-ink">{name}</h3>
      <p className="mt-2 text-sm text-work-copy">{text}</p>
    </div>
  </article>
}

function ServiceDetails({ service }: { service: (typeof services)[number] }) {
  return <>
    <p className="text-sm sm:text-base">{service.description}</p>
    <a href={service.href} className={`mt-1 inline-flex min-h-11 items-center gap-2 text-sm text-heading ${textLink}`}>
      Pyydä tarjous <Icon name="arrow" className="size-4" />
    </a>
  </>
}

function Services() {
  const [selected, setSelected] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(true)
  const active = services[selected]

  function activate(index: number) {
    setSelected(index)
    setMobileOpen(true)
  }

  function row(index: number, open: boolean) {
    return <>
      <span className="font-display text-[clamp(1.125rem,2.4vw,1.5rem)] leading-tight font-light tracking-normal normal-case">{services[index].title}</span>
      <span aria-hidden="true" className="w-6 shrink-0 text-center font-display text-2xl leading-none font-light">{open ? '−' : '+'}</span>
    </>
  }

  const rowClass = 'flex w-full items-center justify-between gap-4 px-2 text-left transition-colors hover:bg-panel focus-visible:outline-offset-[-2px] sm:px-4'
  return <section id="palvelut" aria-labelledby="services-heading" className={section}>
    <div className={container}>
      <SectionTitle id="services-heading" description="Rakennamme uutta ja uudistamme vanhaa – pienistä remonteista kokonaisurakoihin.">Palvelumme</SectionTitle>
      <div className="mt-8 hidden items-start gap-8 min-[769px]:grid min-[769px]:grid-cols-[minmax(0,1fr)_minmax(0,.95fr)] lg:mt-10 lg:gap-16">
        <div id="palvelu-esikatselu" role="region" aria-label={active.title}>
          <div className="relative aspect-[16/10] overflow-hidden bg-panel">
            {services.map((service, index) => <Photo key={service.id} src={service.image} alt={service.alt} concealed={selected !== index} eager
              className={`motion-safe:transition-opacity motion-safe:duration-300 ${selected === index ? 'z-10 opacity-100' : 'opacity-0'}`} />)}
          </div>
          <div className="mt-4 min-h-32"><ServiceDetails service={active} /></div>
        </div>
        <ul className="divide-y divide-line border-y border-line">
          {services.map((service, index) => <li key={service.id}>
            <button type="button" aria-pressed={selected === index} aria-controls="palvelu-esikatselu" onMouseEnter={() => activate(index)} onFocus={() => activate(index)} onClick={() => activate(index)}
              className={`${rowClass} h-18 ${selected === index ? 'text-heading' : 'text-copy'}`}>
              {row(index, selected === index)}
            </button>
          </li>)}
        </ul>
      </div>
      <ul className="mt-8 divide-y divide-line border-y border-line min-[769px]:hidden">
        {services.map((service, index) => {
          const open = selected === index && mobileOpen
          const buttonId = `palvelu-${service.id}`
          const panelId = `sisalto-${service.id}`
          return <li key={service.id}>
            <button type="button" id={buttonId} aria-expanded={open} aria-controls={panelId} className={`${rowClass} min-h-16 text-heading`}
              onClick={() => { setMobileOpen(!open); setSelected(index) }}>
              {row(index, open)}
            </button>
            <div id={panelId} role="region" aria-labelledby={buttonId} aria-hidden={!open} inert={!open}
              className={`grid motion-safe:transition-[grid-template-rows] motion-safe:duration-300 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="min-h-0 overflow-hidden">
                <div className="px-2 pt-1 pb-4 sm:px-4">
                  <Photo src={service.image} alt={service.alt} className="mb-3 aspect-[16/10]" eager={index === 0} />
                  <ServiceDetails service={service} />
                </div>
              </div>
            </div>
          </li>
        })}
      </ul>
    </div>
  </section>
}

const contactInfo: { label: string; value: string; icon: IconName; href?: string }[] = [
  { label: 'Puhelin', value: companyContact.phone, icon: 'phone', href: phoneHref },
  { label: 'Sähköposti', value: companyContact.email, icon: 'mail', href: emailHref },
  { label: 'Paikkakunta', value: companyContact.locality, icon: 'pin' },
  { label: 'Y-tunnus', value: companyContact.businessId, icon: 'list' },
]

function ContactForm({ onPrivacy }: { onPrivacy: () => void }) {
  const [submitted, setSubmitted] = useState(false)
  const fields = [
    { label: 'Nimi', name: 'name', type: 'text', autoComplete: 'name', required: true },
    { label: 'Sähköposti', name: 'email', type: 'email', autoComplete: 'email', required: true },
    { label: 'Puhelin', name: 'phone', type: 'tel', autoComplete: 'tel', required: false },
    { label: 'Aihe', name: 'subject', type: 'text', autoComplete: 'off', required: true },
  ]
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    event.currentTarget.reset()
    setSubmitted(true)
  }
  return <form onSubmit={submit} onInput={() => submitted && setSubmitted(false)} className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
    {fields.map(field => <label key={field.name} className="grid min-w-0 gap-2 text-sm font-medium text-heading">
      <span>{field.label}{field.required ? ' *' : ''}</span>
      <input className={input} name={field.name} type={field.type} autoComplete={field.autoComplete} required={field.required} />
    </label>)}
    <label className="grid gap-2 text-sm font-medium text-heading sm:col-span-2">
      Viesti *
      <textarea className={`${input} min-h-36 resize-y`} name="message" required rows={5} />
    </label>
    <p className="text-sm sm:col-span-2">Tämä on esittelylomake. Tietoja ei tallenneta eikä lähetetä. <button type="button" onClick={onPrivacy} className="inline-flex min-h-11 items-center text-heading underline underline-offset-4">Tietosuojaseloste</button></p>
    <div className="sm:col-span-2">
      <Action>Lähetä viesti <Icon name="arrow" /></Action>
      <div role="status">{submitted && <p className="mt-4 rounded-[3px] border border-edge bg-panel p-4 text-sm text-heading">Kiitos viestistäsi! Kokeilu onnistui. Viestiä ei lähetetty.</p>}</div>
    </div>
  </form>
}

type Info = { title: string; text: string; note?: string }
const privacy: Info = { title: 'Tietosuojaseloste', text: 'Tämän esittelysivun lomakkeella annettuja tietoja ei lähetetä, tallenneta eikä jaeta eteenpäin.' }
const cookies: Info = { title: 'Evästeasetukset', text: 'Tämä esittelysivu ei aseta omia evästeitä eikä käytä analytiikkaa tai mainosseurantaa.' }

function outside(event: MouseEvent<HTMLDialogElement>) {
  if (event.target === event.currentTarget) event.currentTarget.close()
}

export default function App() {
  const hero = useRef<HTMLElement>(null)
  const references = useRef<HTMLElement>(null)
  const header = useRef<HTMLElement>(null)
  const menu = useRef<HTMLDialogElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const details = useRef<HTMLDialogElement>(null)
  const [pastHero, setPastHero] = useState(false)
  const [onLight, setOnLight] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [info, setInfo] = useState<Info | null>(null)
  const dialogOpen = menuOpen || info !== null

  useEffect(() => {
    function updateHeader() {
      const heroBounds = hero.current?.getBoundingClientRect()
      const workBounds = references.current?.getBoundingClientRect()
      const headerCenter = (header.current?.offsetHeight ?? 80) / 2
      setPastHero(Boolean(heroBounds && heroBounds.bottom <= 0))
      setOnLight(Boolean(workBounds && workBounds.top <= headerCenter && workBounds.bottom > headerCenter))
    }
    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    window.addEventListener('resize', updateHeader)
    return () => {
      window.removeEventListener('scroll', updateHeader)
      window.removeEventListener('resize', updateHeader)
    }
  }, [])

  useEffect(() => {
    if (!dialogOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [dialogOpen])

  function showInfo(value: Info) {
    setInfo(value)
    details.current?.showModal()
  }

  function serviceInfo(index: number) {
    const service = services[index]
    showInfo({ title: service.title, text: service.description, note: 'Palvelun alasivu ei ole vielä käytössä.' })
  }

  return <>
    <a href="#main" className="fixed top-2 left-2 z-70 -translate-y-[150%] rounded-[3px] bg-white px-4 py-3 text-base focus:translate-y-0">Siirry sisältöön</a>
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

    <dialog id="sivuvalikko" ref={menu} aria-labelledby="menu-heading" onClick={outside} onCancel={event => { event.preventDefault(); event.currentTarget.close() }} onClose={() => { setMenuOpen(false); menuButton.current?.focus() }} className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(100%,440px)] max-w-none border-l border-edge bg-panel p-6 text-heading sm:p-9 max-[769px]:pt-[max(24px,calc(env(safe-area-inset-top)_+_12px))] max-[769px]:pr-[max(24px,env(safe-area-inset-right))] max-[769px]:pl-[max(24px,env(safe-area-inset-left))]">
      <div className="flex items-center justify-between border-b border-edge pb-4">
        <LogoImage src="icon-on-light_3.svg" alt="" fallback="RV" className="size-7 grayscale invert" />
        <h2 id="menu-heading" className="sr-only">Valikko</h2>
        <button type="button" autoFocus aria-label="Sulje valikko" onClick={() => menu.current?.close()} className="grid size-11 place-items-center hover:bg-white/12"><Icon name="close" /></button>
      </div>
      <nav aria-label="Päävalikko" className="mt-5">
        {navigation.map(([name, href]) => href === '#palvelut' ?
          <details key={href} className="group border-b border-edge">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-2 text-lg hover:bg-base [&::-webkit-details-marker]:hidden">
              {name}<Icon name="down" className="size-5 text-icon group-open:rotate-180" />
            </summary>
            <ul className="border-t border-edge pb-2 pl-3">
              {services.map(({ id, title }, index) => <li key={id}>
                <button type="button" onClick={() => { menu.current?.close(); serviceInfo(index) }} className="flex min-h-11 w-full items-center px-2 text-left text-sm font-normal tracking-normal text-heading normal-case hover:bg-base">{title}</button>
              </li>)}
            </ul>
          </details> :
          <a key={href} href={href} onClick={() => menu.current?.close()} className="flex min-h-14 items-center justify-between gap-3 border-b border-edge px-2 text-lg hover:bg-base">{name}<Icon name="arrow" className="size-5 text-icon" /></a>)}
      </nav>
      <address className="mt-4 flex flex-col text-sm not-italic">
        <a href={phoneHref} className={`inline-flex min-h-11 w-fit items-center gap-3 px-2 ${textLink}`}><Icon name="phone" className="size-4" />{companyContact.phone}</a>
        <a href={emailHref} className={`inline-flex min-h-11 w-fit items-center gap-3 px-2 ${textLink}`}><Icon name="mail" className="size-4" />{companyContact.email}</a>
      </address>
    </dialog>

    <main id="main" tabIndex={-1} className="outline-none">
      <section id="etusivu" ref={hero} aria-labelledby="hero-heading" className="relative isolate grid min-h-svh w-full items-end overflow-hidden pt-(--nav-height) pb-20 min-[769px]:pb-[clamp(44px,7.5vh,104px)]">
        <Photo hero src="hero.webp" alt="Moderni suomalainen puutalo mäntymetsän keskellä iltahämärässä" />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(18_18_18/.94),rgb(18_18_18/.78)_38%,transparent_77%)] min-[769px]:bg-[linear-gradient(to_top,rgb(8_8_8/.92),rgb(8_8_8/.59)_31%,transparent_70%)]" aria-hidden="true" />
        <div className="relative w-full px-(--gutter)">
          <h1 id="hero-heading" className="max-w-5xl text-[clamp(2.4rem,10.5vw,3.3rem)] leading-[.95] font-semibold tracking-[-.02em] text-heading uppercase min-[769px]:text-[clamp(2.2rem,5.8vw,5.5rem)] min-[769px]:tracking-[.025em]">
            Rakennus <span className="block w-fit bg-[linear-gradient(90deg,var(--color-hero-accent-start)_0%,var(--color-hero-accent-end)_100%)] bg-clip-text text-transparent forced-colors:bg-none forced-colors:text-[CanvasText]">Vetoniemi</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-heading sm:mt-5 sm:text-lg">Uudiskohteet, asennukset ja remontit Keski-Pohjanmaalla.</p>
        </div>
        <a href="#palvelut" className="absolute right-(--gutter) bottom-3 inline-flex min-h-11 items-center gap-2 text-xs tracking-[.08em] text-heading uppercase opacity-70 hover:opacity-100 focus-visible:opacity-100">
          Vieritä alas <Icon name="down" className="size-3.5" />
        </a>
      </section>

      <SectionDivider />
      <Services />

      <section id="referenssit" ref={references} aria-labelledby="references-heading" className={`${section} bg-work text-work-ink`}>
        <div className={container}>
          <SectionTitle id="references-heading" onLight description="Neljä esimerkkiä siitä, millaisia kohteita rakennamme ja remontoimme.">Referenssit.</SectionTitle>
          <div className="mt-9 grid items-start gap-x-7 gap-y-9 md:mt-12 md:grid-cols-2 lg:gap-y-14">
            {projects.map(project => <Card key={project.name} {...project} />)}
          </div>
          <div className="mt-8 flex sm:mt-10">
            <Action secondary className="border-work-ink/40! text-work-ink! hover:bg-work-ink/8! focus-visible:outline-work-ink"
              onClick={() => showInfo({ title: 'Kaikki referenssit', text: 'Laajempi referenssisivu ei ole vielä käytössä. Tällä etusivulla näet neljä esimerkkikohdetta.' })}>Katso kaikki referenssit <Icon name="arrow" className="size-4 shrink-0" /></Action>
          </div>
        </div>
      </section>

      <SectionDivider />
      <section id="miksi-me" aria-labelledby="values-heading" className={section}>
        <div className={container}>
          <SectionTitle id="values-heading">Miksi valita meidät?</SectionTitle>
          <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-8 sm:mt-11 lg:grid-cols-4 lg:gap-x-8">
            {values.map(({ name, text, icon }) => <li key={name} className="border-t border-line pt-5">
              <Icon name={icon} className="mb-4 size-7 text-icon" />
              <h3 className="text-lg leading-tight font-light sm:text-xl">{name}</h3><p className="mt-2 max-w-56 text-sm">{text}</p>
            </li>)}
          </ul>
        </div>
      </section>

      <SectionDivider />
      <section id="yhteystiedot" aria-labelledby="contact-heading" className={section}>
        <div className={`${container} grid gap-9 lg:grid-cols-[.72fr_1fr] lg:gap-16`}>
          <div>
            <SectionTitle id="contact-heading" description="Onko mielessäsi uudiskohde tai remontti? Kerro, mitä suunnittelet.">Ota yhteyttä</SectionTitle>
            <address className="mt-8 max-w-sm not-italic">
              <h3 className="text-2xl font-normal">Rakennus Vetoniemi Oy</h3>
              <p className="mt-1 text-sm">Esimerkkitiedot</p>
              <dl className="mt-5 grid gap-y-3">
                {contactInfo.map(({ label, value, icon, href }) => <div key={label} className="grid grid-cols-[20px_1fr] items-start gap-x-3 border-t border-line pt-3">
                  <Icon name={icon} className="mt-1 size-5 text-icon" />
                  <div><dt className="text-sm font-medium text-heading">{label}</dt><dd className="text-sm">{href ? <a href={href} className={`inline-flex min-h-11 items-center ${textLink}`}>{value}</a> : value}</dd></div>
                </div>)}
              </dl>
            </address>
          </div>
          <ContactForm onPrivacy={() => showInfo(privacy)} />
        </div>
      </section>
    </main>

    <footer className="border-t border-line bg-footer">
      <div className={`${container} pt-12 sm:pt-16`}>
        <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          <a href="#etusivu" className="-order-1 inline-flex min-h-11 items-start justify-self-start self-start text-heading lg:order-0 lg:col-start-2 lg:row-start-1">
            <LogoImage src="logo-stacked-on-light_2.svg" alt="Rakennus Vetoniemi Oy" fallback="Rakennus Vetoniemi Oy" className="h-auto w-27 grayscale invert sm:w-30" />
          </a>
          <div className="lg:col-start-1 lg:row-start-1">
            <h2 className="mb-2">Yhteystiedot</h2>
            <address className="grid text-sm not-italic">
              {contactInfo.map(({ label, value, href }) => href ? <a key={label} className={`inline-flex min-h-11 w-fit items-center ${textLink}`} href={href}>{value}</a> : <span key={label} className="py-1">{label === 'Y-tunnus' ? `${label}: ` : ''}{value}</span>)}
            </address>
          </div>
          <nav aria-label="Sivusto" className="lg:col-start-3 lg:row-start-1"><h2 className="mb-1">Sivusto</h2>
            <ul>{navigation.map(([name, href]) => <li key={href}><a href={href} className={`inline-flex min-h-11 items-center text-sm ${textLink}`}>{name}</a></li>)}</ul>
          </nav>
          <nav aria-label="Palvelut" className="lg:col-start-4 lg:row-start-1"><h2 className="mb-1">Palvelut</h2>
            <ul>{services.map(({ id, title }, index) => <li key={id}><a href="#palvelut" onClick={event => { event.preventDefault(); serviceInfo(index) }} className={`inline-flex min-h-11 items-center text-sm ${textLink}`}>{title}</a></li>)}</ul>
          </nav>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 border-t border-line py-3 text-sm">
          <p>© {new Date().getFullYear()} Rakennus Vetoniemi Oy</p>
          <div className="flex flex-wrap gap-x-5">
            <button type="button" onClick={() => showInfo(privacy)} className={`min-h-11 ${textLink}`}>Tietosuojaseloste</button>
            <button type="button" onClick={() => showInfo(cookies)} className={`min-h-11 ${textLink}`}>Evästeasetukset</button>
          </div>
        </div>
      </div>
    </footer>

    <dialog ref={details} aria-labelledby="info-heading" onClick={outside} onClose={() => setInfo(null)} className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-[4px] border border-field-edge bg-panel p-0 text-copy">
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-2">
          <h2 id="info-heading" className="pt-2 text-2xl leading-tight">{info?.title}</h2>
          <button type="button" autoFocus aria-label="Sulje" onClick={() => details.current?.close()} className="grid size-11 shrink-0 place-items-center text-heading hover:bg-white/12"><Icon name="close" /></button>
        </div>
        <p className="mt-3">{info?.text}</p>
        {info?.note && <p className="mt-4 text-sm">{info.note}</p>}
      </div>
    </dialog>
  </>
}
