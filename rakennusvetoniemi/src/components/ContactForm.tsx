import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router'
import { contactInfo } from '../data/contact'
import { privacy } from '../data/site'
import { Action, container, Icon, section, SectionTitle, textLink } from './ui'

const input = 'w-full rounded-[3px] border border-field-edge bg-field px-4 py-3 text-sm text-heading placeholder:text-copy focus:border-white'

const fields = [
  { label: 'Nimi', name: 'name', type: 'text', autoComplete: 'name', required: true },
  { label: 'Sähköposti', name: 'email', type: 'email', autoComplete: 'email', required: true },
  { label: 'Puhelin', name: 'phone', type: 'tel', autoComplete: 'tel', required: false },
  { label: 'Aihe', name: 'subject', type: 'text', autoComplete: 'off', required: true },
]

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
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
    <p className="text-sm sm:col-span-2">Tämä on esittelylomake. Tietoja ei tallenneta eikä lähetetä. <Link to="/tietosuoja" className="inline-flex min-h-11 items-center text-xs font-medium tracking-[.08em] text-heading uppercase underline underline-offset-4">{privacy.title}</Link></p>
    <div className="sm:col-span-2">
      <Action>Lähetä viesti <Icon name="arrow" /></Action>
      <div role="status">{submitted && <p className="mt-4 rounded-[3px] border border-edge bg-panel p-4 text-sm text-heading">Kiitos viestistäsi! Kokeilu onnistui. Viestiä ei lähetetty.</p>}</div>
    </div>
  </form>
}

// Yhteystietolohko + lomake: käytössä etusivulla ja Yhteystiedot-sivulla.
export default function ContactSection({ headingLevel = 'h2' }: { headingLevel?: 'h1' | 'h2' }) {
  return <section id="yhteystiedot" aria-labelledby="contact-heading" className={section}>
    <div className={`${container} grid gap-9 lg:grid-cols-[.72fr_1fr] lg:gap-16`}>
      <div>
        <SectionTitle id="contact-heading" as={headingLevel} description="Onko mielessäsi uudiskohde tai remontti? Kerro, mitä suunnittelet.">Ota yhteyttä</SectionTitle>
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
      <ContactForm />
    </div>
  </section>
}