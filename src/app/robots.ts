import type { MetadataRoute } from 'next';
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      ...(process.env.DEMO_MODE === 'false'
        ? { allow: '/', disallow: ['/admin', '/api'] }
        : { disallow: '/' }),
    },
    ...(process.env.SITE_URL && process.env.DEMO_MODE === 'false'
      ? { sitemap: process.env.SITE_URL + '/sitemap.xml' }
      : {}),
  };
}
