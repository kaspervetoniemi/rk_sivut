import { container, pageTop, ReferenceCard, section, SectionTitle } from '../components/ui'
import { references } from '../data/references'

export default function References() {
  return <div data-light className={`${pageTop} bg-work text-work-ink`}>
    <section aria-labelledby="references-heading" className={section}>
      <div className={container}>
        <SectionTitle id="references-heading" as="h1" onLight description="Neljä esimerkkiä siitä, millaisia kohteita rakennamme ja remontoimme.">Referenssit.</SectionTitle>
        <div className="mt-9 grid items-start gap-x-7 gap-y-9 md:mt-12 md:grid-cols-2 lg:gap-y-14">
          {references.map(reference => <ReferenceCard key={reference.name} {...reference} />)}
        </div>
      </div>
    </section>
  </div>
}