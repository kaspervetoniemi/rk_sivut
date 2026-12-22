import { Action, container, pageTop, section, SectionTitle } from '../components/ui'

export default function NotFound() {
  return <div className={pageTop}>
    <section aria-labelledby="notfound-heading" className={section}>
      <div className={container}>
        <SectionTitle id="notfound-heading" as="h1" description="Etsimääsi sivua ei ole.">Sivua ei löytynyt</SectionTitle>
        <div className="mt-8 flex">
          <Action to="/">Etusivulle</Action>
        </div>
      </div>
    </section>
  </div>
}