export const siteConfig = {
  name: 'Vivero Campoverde',
  description: 'Vivero Campoverde: plantas cultivadas con cuidado para tu hogar y tu jardín.',
  lang: 'es',
  nav: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Contacto', href: '#contacto' },
  ],
  contact: {
    email: 'contacto@example.com',
    phone: '',
  },
} as const;

export type SiteConfig = typeof siteConfig;
