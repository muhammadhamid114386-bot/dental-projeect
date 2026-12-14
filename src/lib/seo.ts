import type { Metadata } from 'next';

export const siteUrl = (
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://dental-projeect-itshamid-com.vercel.app')
).replace(/\/$/, '');

export const siteName = 'Lumora Dental Clinic';
export const socialImage = '/assets/lumora/clinic-featured.webp';
export const developer = {
  name: 'Muhammad Hamid',
  role: 'Independent website design and development',
  portfolioUrl: 'https://itshamid.com/',
  caseStudyUrl: 'https://itshamid.com/work/lumora-dental/',
} as const;

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const fullTitle = `${title} | ${siteName}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName,
      title: fullTitle,
      description,
      url: path,
      images: [{ url: socialImage, alt: 'Lumora dental clinic concept treatment room' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [socialImage],
    },
  };
}
