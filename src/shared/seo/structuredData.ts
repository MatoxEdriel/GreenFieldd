import { siteConfig } from '@shared/config/site';

const dayNames: Record<string, string> = {
  lunes: 'Monday',
  martes: 'Tuesday',
  miércoles: 'Wednesday',
  jueves: 'Thursday',
  viernes: 'Friday',
  sábado: 'Saturday',
  domingo: 'Sunday',
};

export function buildWebSite(site: URL) {
  const { name, alternateName, lang } = siteConfig;
  const url = new URL('/', site).href;

  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${url}#sitio`,
    name,
    alternateName,
    url,
    inLanguage: lang,
  };
}

export function buildLocalBusiness(site: URL) {
  const { name, summary, contact, location, areaServed, openingHours, offers, sameAs, googleBusiness } = siteConfig;
  const url = new URL('/', site).href;

  return {
    '@context': 'https://schema.org',
    '@type': 'GardenStore',
    '@id': `${url}#negocio`,
    name,
    description: summary,
    url,
    logo: new URL('/icon-512.png', site).href,
    image: new URL('/og-image.png', site).href,
    telephone: `+${contact.whatsapp}`,
    email: contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: location.address,
      addressLocality: location.locality,
      addressRegion: location.region,
      postalCode: location.postalCode,
      addressCountry: location.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: location.lat,
      longitude: location.lng,
    },
    hasMap: location.mapsUrl,
    areaServed: areaServed.map((place) => ({ '@type': 'Place', name: place })),
    openingHoursSpecification: openingHours.map((slot) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: slot.days.map((day) => dayNames[day] ?? day),
      opens: slot.opens,
      closes: slot.closes,
    })),
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: `+${contact.whatsapp}`,
      email: contact.email,
      availableLanguage: 'es',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Productos y servicios',
      itemListElement: offers.map((offer) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: offer, areaServed: areaServed.join(', ') },
      })),
    },
    sameAs: [googleBusiness.profileUrl, ...sameAs],
  };
}

export function buildFaqPage(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}
