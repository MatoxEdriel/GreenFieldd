export const siteConfig = {
  name: 'Campoverde',
  description: 'Landing page de Campoverde.',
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
