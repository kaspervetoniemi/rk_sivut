export type ServiceDetails = {
  intro: string
  paragraphs: string[]
  highlights: string[]
}

export type Service = {
  slug: string
  title: string
  description: string
  image: string
  alt: string
  details: ServiceDetails
}

// Alasivujen tekstit täydennetään myöhemmin.
const emptyDetails = (): ServiceDetails => ({ intro: '', paragraphs: [], highlights: [] })

export const services: Service[] = [
  { slug: 'uudisrakentaminen', title: 'Uudisrakentaminen', description: 'Rakennamme omakotitalot ja muut uudiskohteet huolella ja sovitussa aikataulussa.', image: 'kohde-1.webp', alt: 'Moderni puuverhoiltu omakotitalo', details: emptyDetails() },
  { slug: 'elementtiasennukset', title: 'Elementtiasennukset', description: 'Asennamme elementit nopeasti ja mittatarkasti, jotta kohde saadaan pian säältä suojaan.', image: 'elementtiasennukset.webp', alt: 'Nosturi siirtää seinäelementtiä rakennustyömaalla', details: emptyDetails() },
  { slug: 'vesikattoasennukset', title: 'Vesikattoasennukset', description: 'Toteutamme uudet vesikatot ja kattoremontit viimeistellysti pohjatöistä pellityksiin.', image: 'vesikattoasennukset.webp', alt: 'Modernin puutalon tumma saumapeltikatto', details: emptyDetails() },
  { slug: 'kalusteasennukset', title: 'Kalusteasennukset', description: 'Asennamme keittiöt, kaapistot ja muut kiintokalusteet siististi paikoilleen.', image: 'kalusteasennukset.webp', alt: 'Asentaja kiinnittää keittiön kaapin ovea', details: emptyDetails() },
  { slug: 'laatoitus', title: 'Laatoitus- ja sisustustyöt', description: 'Teemme laatoitukset sekä sisäpintojen viimeistelytyöt kestävästi ja siistillä työnjäljellä.', image: 'laatoitus.webp', alt: 'Vaaleaksi laatoitettu kylpyhuone', details: emptyDetails() },
  { slug: 'korjausrakentaminen', title: 'Korjausrakentaminen', description: 'Uudistamme ja kunnostamme olemassa olevia tiloja pienistä remonteista laajempiin peruskorjauksiin.', image: 'kohde-2.webp', alt: 'Huoneen seinäpintojen kunnostustyöt', details: emptyDetails() },
]