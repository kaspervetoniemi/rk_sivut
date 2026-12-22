import type { IconName } from './site'

// Korvaa sähköposti ja Y-tunnus oikeilla tiedoilla ennen julkaisua.
export const companyContact = {
  phone: '044 087 0253',
  email: 'info@example.com',
  businessId: '0000000-0',
  locality: 'Kannus, Keski-Pohjanmaa',
}

export const phoneHref = `tel:${companyContact.phone.replace(/\s/g, '')}`
export const emailHref = `mailto:${companyContact.email}`

export const contactInfo: { label: string; value: string; icon: IconName; href?: string }[] = [
  { label: 'Puhelin', value: companyContact.phone, icon: 'phone', href: phoneHref },
  { label: 'Sähköposti', value: companyContact.email, icon: 'mail', href: emailHref },
  { label: 'Paikkakunta', value: companyContact.locality, icon: 'pin' },
  { label: 'Y-tunnus', value: companyContact.businessId, icon: 'list' },
]