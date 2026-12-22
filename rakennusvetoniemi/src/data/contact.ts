// Korvaa sähköposti ja Y-tunnus oikeilla tiedoilla ennen julkaisua.
export const companyContact = {
  phone: '044 087 0253',
  email: 'info@example.com',
  businessId: '0000000-0',
  locality: 'Kannus, Keski-Pohjanmaa',
}

export const phoneHref = `tel:${companyContact.phone.replace(/\s/g, '')}`
export const emailHref = `mailto:${companyContact.email}`
