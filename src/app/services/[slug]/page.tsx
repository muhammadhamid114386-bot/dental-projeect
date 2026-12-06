import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ButtonLink, PageHeading } from '@/components/ui';
import { services } from '@/lib/content';
export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  return { title: service?.title || 'Dental service', description: service?.summary };
}
export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  return (
    <div className="inner-page container">
      <div className="breadcrumbs">
        <Link href="/">Home</Link> / <Link href="/services">Services</Link> / {service.title}
      </div>
      <PageHeading
        eyebrow="Explore your options"
        title={service.title}
        description={service.summary}
      />
      <div className="detail-layout">
        <div className="detail-art">
          <Image
            src={'/assets/lumora/' + service.image + '.webp'}
            width={360}
            height={360}
            alt={service.title + ' tooth illustration'}
          />
        </div>
        <div className="detail-content">
          <h2>A thoughtful starting point.</h2>
          <p>{service.description}</p>
          <h2>What to expect</h2>
          <ol>
            <li>Discuss your questions and what you would like help with.</li>
            <li>Your clinician assesses your individual needs.</li>
            <li>Review options, practical details and any proposed next steps together.</li>
          </ol>
          <p>
            Treatment suitability, costs and timelines are discussed at consultation. This preview
            does not offer individualized dental advice.
          </p>
          <ButtonLink href={'/book?service=' + service.slug}>Request an appointment</ButtonLink>
        </div>
      </div>
      <div className="faq-list">
        <details>
          <summary>
            Can I request this treatment directly?<span>+</span>
          </summary>
          <p>
            You can request a consultation for this service. A clinician must assess suitability
            before a treatment plan can be agreed.
          </p>
        </details>
        <details>
          <summary>
            How long will a visit take?<span>+</span>
          </summary>
          <p>
            Duration depends on the assessment and type of visit. Request slots are scheduling
            intervals, not treatment duration estimates. Ask the clinic when they confirm your
            request.
          </p>
        </details>
      </div>
    </div>
  );
}
