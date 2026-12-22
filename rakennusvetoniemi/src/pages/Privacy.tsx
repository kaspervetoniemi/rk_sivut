import { container, pageTop, section, SectionTitle } from '../components/ui'
import { privacy } from '../data/site'

export default function Privacy() {
  return <div className={pageTop}>
    <section aria-labelledby="privacy-heading" className={section}>
      <div className={container}>
        <SectionTitle id="privacy-heading" as="h1">
          <span className="break-words hyphens-auto">{privacy.title}</span>
        </SectionTitle>
        <p className="mt-6 max-w-2xl">{privacy.text}</p>
      </div>
    </section>
  </div>
}