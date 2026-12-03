import type { ImageMetadata } from 'astro';

export interface Client {
  name: string;
  logo: ImageMetadata;
  logoColor: ImageMetadata;
}
