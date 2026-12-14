import type { MetadataRoute } from 'next';
export const dynamic = 'force-static';
export default function robots(): MetadataRoute.Robots {
  // Search crawlers can read noindex; OpenAI search and training remain opted out.
  return {
    rules: [
      { userAgent: 'OAI-SearchBot', disallow: '/' },
      { userAgent: 'GPTBot', disallow: '/' },
      { userAgent: '*', allow: '/' },
    ],
  };
}
