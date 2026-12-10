import type { APIRoute } from 'astro';
import { siteConfig } from '@shared/config/site';
import { faq } from '@features/faq';
import { clients } from '@features/clients';
import { upcomingServices } from '@features/services';

export const GET: APIRoute = ({ site }) => {
  const { name, summary, contact, location, areaServed, offers, openingHours, sameAs, yearsInBusiness, googleBusiness } = siteConfig;
  const home = new URL('/', site).href;
  const hours = [
    ...openingHours.map((slot) => `- ${slot.label}: ${slot.opens}–${slot.closes}`),
    '- Domingos: cerrado',
  ];

  const lines = [
    `# ${name}`,
    '',
    `> ${summary}`,
    '',
    '## Datos del negocio',
    '',
    `- Tipo: vivero y servicio de jardinería`,
    `- Experiencia: ${yearsInBusiness} años vendiendo plantas`,
    `- Local: uno solo, en ${location.locality}`,
    `- Dirección: ${location.address}, ${location.locality} ${location.postalCode}, Ecuador`,
    `- Coordenadas: ${location.lat}, ${location.lng}`,
    `- Entregas a domicilio y fletes: ${areaServed.join(', ')}`,
    `- WhatsApp: ${contact.whatsappDisplay} (https://wa.me/${contact.whatsapp})`,
    `- Email: ${contact.email}`,
    `- Ficha de Google: ${googleBusiness.profileUrl}`,
    ...sameAs.map((url) => `- Perfil: ${url}`),
    '',
    '## Horario',
    '',
    ...hours,
    '',
    '## Productos y servicios',
    '',
    ...offers.map((offer) => `- ${offer}`),
    '',
    '## Próximamente (aún no disponible)',
    '',
    ...upcomingServices.map((service) => `- ${service.title}: ${service.description}`),
    '',
    '## Clientes',
    '',
    `Hogares de ${location.locality} y alrededores, y empresas como ${clients.map((client) => client.name).join(', ')}.`,
    '',
    '## Preguntas frecuentes',
    '',
    ...faq.flatMap((item) => [`### ${item.question}`, '', item.answer, '']),
    '## Páginas',
    '',
    `- [Inicio](${home})`,
    `- [Servicios](${home}#servicios)`,
    `- [Preguntas frecuentes](${home}#preguntas)`,
    `- [Contacto](${home}#contacto)`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
