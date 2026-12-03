import { siteConfig } from '@shared/config/site';

const { lat, lng, mapsQuery } = siteConfig.location;

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(mapsQuery)}&z=16&hl=es&output=embed`;
