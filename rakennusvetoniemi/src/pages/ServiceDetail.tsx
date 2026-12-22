import { useParams } from 'react-router'
import { Action, container, Icon, pageTop, Photo, section, SectionTitle } from '../components/ui'
import { services } from '../data/services'
import NotFound from './NotFound'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = services.find(item => item.slug === slug)
  if (!service) return <NotFound />
  const { intro, paragraphs, highlights } = service.details

  return <div className={pageTop}>
    <section aria-labelledby="service-heading" className={section}>
      <div className={container}>
        <SectionTitle id="service-heading" as="h1" description={service.description}>
          <span className="break-words hyphens-auto">{service.title}</span>
        </SectionTitle>
        <Photo key={service.slug} src={service.image} alt={service.alt} eager className="mt-8 aspect-[16/10] max-w-3xl" />
        <div className="mt-8 max-w-2xl space-y-4">
          {intro && <p className="text-heading">{intro}</p>}
          {paragraphs.map(text => <p key={text}>{text}</p>)}
          {highlights.length > 0 && <ul className="list-disc pl-5">{highlights.map(text => <li key={text}>{text}</li>)}</ul>}
        </div>
        <div className="mt-8 flex">
          <Action to="/yhteystiedot">Pyydä tarjous <Icon name="arrow" className="size-4 shrink-0" /></Action>
        </div>
      </div>
    </section>
  </div>
}