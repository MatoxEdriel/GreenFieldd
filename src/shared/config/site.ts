export const siteConfig = {
  name: 'Vivero Campoverde',
  description: 'Vivero Campoverde: plantas cultivadas con cuidado para tu hogar y tu jardín.',
  lang: 'es',
  themeColor: '#f4f1ea',
  nav: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Tienda', href: '#tienda' },
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Visítanos', href: '#ubicacion' },
    { label: 'Contacto', href: '#contacto' },
  ],
  contact: {
    email: 'contacto@example.com',
    phone: '' as string,
    whatsapp: '593900000000',
  },
  shop: {
    url: 'https://tienda.example.com',
  },
  location: {
    address: 'Mz. 1 Villa 1, Coop. Quisquis',
    city: 'Guayaquil, Ecuador',
    postalCode: '090507',
    mapsQuery: 'Vivero Campoverde Campoverde Sixto Ivan',
    lat: -2.1613101,
    lng: -79.9193013,
    mapsUrl:
      'https://www.google.com/maps/place/Vivero+Campoverde+Campoverde+Sixto+Ivan/@-2.1613101,-79.9193013,17z/data=!4m6!3m5!1s0x902d7277e1ddaedf:0x5b7fa0fa13c4e7bd!8m2!3d-2.1613101!4d-79.9193013!16s%2Fg%2F11h2b3089_',
  },
} as const;

export type SiteConfig = typeof siteConfig;
