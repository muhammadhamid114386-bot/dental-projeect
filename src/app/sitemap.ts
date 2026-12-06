import type { MetadataRoute } from 'next';
import { initialServices } from '@/lib/content';
export default function sitemap(): MetadataRoute.Sitemap {
  if (!process.env.SITE_URL || process.env.DEMO_MODE !== 'false') return [];
  return [
    '',
    '/about',
    '/services',
    '/team',
    '/patient-stories',
    '/book',
    '/contact',
    '/privacy',
    '/terms',
    ...initialServices.map((s) => '/services/' + s.slug),
  ].map((p) => ({ url: process.env.SITE_URL + p }));
}
