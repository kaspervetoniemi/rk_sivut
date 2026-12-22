import { useState } from 'react'
import ContactSection from '../components/ContactForm'
import { Action, container, Icon, Photo, ReferenceCard, section, SectionDivider, SectionTitle, textLink } from '../components/ui'
import { references } from '../data/references'
import { services, type Service } from '../data/services'
import { hero, values } from '../data/site'
import { Link } from 'react-router'

function ServiceSummary({ service }: { service: Service }) {
  return <>
    <p className="text-sm sm:text-base">{service.description}</p>
    <Link to="/#yhteystiedot" className={`mt-1 inline-flex min-h-11 items-center gap-2 text-sm text-heading ${textLink}`}>
      Pyydä tarjous <Icon name="arrow" className="size-4" />
    </Link>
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
            {services.map((service, index) => <Photo key={service.slug} src={service.image} alt={service.alt} concealed={selected !== index} eager
              className={`motion-safe:transition-opacity motion-safe:duration-300 ${selected === index ? 'z-10 opacity-100' : 'opacity-0'}`} />)}
          </div>
          <div className="mt-4 min-h-32"><ServiceSummary service={active} /></div>
        </div>
        <ul className="divide-y divide-line border-y border-line">
          {services.map((service, index) => <li key={service.slug}>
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
          const buttonId = `palvelu-${service.slug}`
          const panelId = `sisalto-${service.slug}`
          return <li key={service.slug}>
            <button type="button" id={buttonId} aria-expanded={open} aria-controls={panelId} className={`${rowClass} min-h-16 text-heading`}
              onClick={() => { setMobileOpen(!open); setSelected(index) }}>
              {row(index, open)}
            </button>
            <div id={panelId} role="region" aria-labelledby={buttonId} aria-hidden={!open} inert={!open}
              className={`grid motion-safe:transition-[grid-template-rows] motion-safe:duration-300 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="min-h-0 overflow-hidden">
                <div className="px-2 pt-1 pb-4 sm:px-4">
                  <Photo src={service.image} alt={service.alt} className="mb-3 aspect-[16/10]" eager={index === 0} />
                  <ServiceSummary service={service} />
                </div>
              </div>
            </div>
          </li>
        })}
      </ul>
    </div>
  </section>
}

export default function Home() {
  return <>
    <section id="etusivu" data-hero aria-labelledby="hero-heading" className="relative isolate grid min-h-svh w-full items-end overflow-hidden pt-(--nav-height) pb-20 min-[769px]:pb-[clamp(44px,7.5vh,104px)]">
      <Photo hero src={hero.image} alt={hero.alt} />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(18_18_18/.94),rgb(18_18_18/.78)_38%,transparent_77%)] min-[769px]:bg-[linear-gradient(to_top,rgb(8_8_8/.92),rgb(8_8_8/.59)_31%,transparent_70%)]" aria-hidden="true" />
      <div className="relative w-full px-(--gutter)">
        <h1
          id="hero-heading"
          className="max-w-5xl text-[clamp(2.45rem,12.8vw,3.6rem)] leading-[1.06] font-medium tracking-[-.01em] text-heading uppercase min-[769px]:text-[clamp(3.2rem,5.8vw,5.5rem)] min-[769px]:tracking-[.025em]"
        >
          {hero.titleStart}{' '}
          <span className="mt-[0.12em] block w-fit bg-[linear-gradient(90deg,var(--color-hero-accent-start)_0%,var(--color-hero-accent-end)_100%)] bg-clip-text font-normal tracking-[.025em] text-transparent min-[769px]:tracking-[.04em] forced-colors:bg-none forced-colors:text-[CanvasText]">
            {hero.titleAccent}
          </span>
        </h1>
        <p className="mt-4 max-w-2xl text-base text-heading sm:mt-5 sm:text-lg">{hero.text}</p>
      </div>
      <Link to="/#palvelut" className="absolute right-(--gutter) bottom-3 inline-flex min-h-11 items-center gap-2 text-xs tracking-[.08em] text-heading uppercase opacity-70 hover:opacity-100 focus-visible:opacity-100">
        {hero.scrollLabel} <Icon name="down" className="size-3.5" />
      </Link>
    </section>

    <SectionDivider />
    <Services />

    <section id="referenssit" data-light aria-labelledby="references-heading" className={`${section} bg-work text-work-ink`}>
      <div className={container}>
        <SectionTitle id="references-heading" onLight description="Neljä esimerkkiä siitä, millaisia kohteita rakennamme ja remontoimme.">Referenssit.</SectionTitle>
        <div className="mt-9 grid items-start gap-x-7 gap-y-9 md:mt-12 md:grid-cols-2 lg:gap-y-14">
          {references.slice(0, 4).map(reference => <ReferenceCard key={reference.name} {...reference} />)}
        </div>
        <div className="mt-8 flex sm:mt-10">
          <Action secondary to="/referenssit" className="border-work-ink/40! text-work-ink! hover:bg-work-ink/8! focus-visible:outline-work-ink">Katso kaikki referenssit <Icon name="arrow" className="size-4 shrink-0" /></Action>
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
    <ContactSection />
  </>
}