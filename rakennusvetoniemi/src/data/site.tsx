export type IconName = 'arrow' | 'down' | 'clock' | 'home' | 'list' | 'check' | 'phone' | 'mail' | 'pin' | 'close'

export const seo = {
  title: 'Rakennus Vetoniemi Oy',
  description: 'Uudiskohteet, asennukset ja remontit Keski-Pohjanmaalla.',
  ogImage: 'og-image.png',
}

export const hero = {
  titleStart: 'Rakennus',
  titleAccent: 'Vetoniemi',
  text: 'Uudiskohteet, asennukset ja remontit Keski-Pohjanmaalla.',
  image: 'hero.webp',
  alt: 'Moderni suomalainen puutalo mäntymetsän keskellä iltahämärässä',
  scrollLabel: 'Vieritä alas',
}

export const navigation = [
  { name: 'Etusivu', href: '/#etusivu' },
  { name: 'Palvelut', href: '/#palvelut' },
  { name: 'Referenssit', href: '/referenssit' },
  { name: 'Miksi valita meidät', href: '/#miksi-me' },
  { name: 'Ota yhteyttä', href: '/yhteystiedot' },
]

export const values: { name: string; text: string; icon: IconName }[] = [
  { name: 'Aikataulut pitävät', text: 'Sovimme työvaiheet ja pidämme sinut ajan tasalla.', icon: 'clock' },
  { name: 'Kotimainen työ', text: 'Rakennamme suomalaisella ammattitaidolla.', icon: 'home' },
  { name: 'Selkeä hinnoittelu', text: 'Tiedät, mitä tarjous sisältää ennen töiden alkua.', icon: 'list' },
  { name: 'Siisti työnjälki', text: 'Viimeistelemme työn ja jätämme jälkeemme siistin kohteen.', icon: 'check' },
]

export const privacy = {
  title: 'Tietosuojaseloste',
  text: 'Tämän esittelysivun lomakkeella annettuja tietoja ei lähetetä, tallenneta eikä jaeta eteenpäin.',
}

export const cookies = {
  title: 'Evästeasetukset',
  text: 'Tämä esittelysivu ei aseta omia evästeitä eikä käytä analytiikkaa tai mainosseurantaa.',
}