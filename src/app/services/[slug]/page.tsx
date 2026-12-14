import { notFound } from 'next/navigation';
import {
  EditorialHero,
  EditorialImage,
  EditorialQuestions,
  InteriorCTA,
  JumpLink,
  TextLink,
  TopicList,
} from '@/components/Interior';
import { ButtonLink } from '@/components/ui';
import { services } from '@/lib/content';
import { serviceDetails } from '@/lib/service-details';
import { pageMetadata } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return pageMetadata('Dental Service Guide', 'Explore Lumora dental service guides.', '/services/');
  return pageMetadata(
    `${service.title} Guide`,
    `${service.title} guide for the Lumora dental website concept. ${service.summary} No real clinic appointments are offered.`,
    `/services/${slug}/`,
  );
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  const detail = serviceDetails[service.slug];
  const booking = '/book?service=' + service.slug;

  return (
    <div className="editorial-page">
      <EditorialHero
        current={service.title}
        parent={['Services', '/services']}
        description={detail.intro}
        media={<EditorialImage asset={service.image} kind="tooth" priority />}
      >
        <ButtonLink href={booking}>Try booking</ButtonLink>
        <JumpLink to="visit">What to expect</JumpLink>
      </EditorialHero>
      <section className="interior-shell interior-section interior-split" data-reveal>
        <div data-reveal-item>
          <h2>{detail.overviewTitle}</h2>
        </div>
        <div data-reveal-item>
          <p>{detail.overview}</p>
          <p className="interior-source">
            Further reading from the <a href={detail.resource}>American Dental Association</a>.
          </p>
        </div>
      </section>
      <section id="visit" className="interior-band" data-reveal>
        <div className="interior-shell interior-split visit-outline">
          <div data-reveal-item>
            <h2>What to expect</h2>
            <p>A typical conversation about {service.title.toLowerCase()}.</p>
          </div>
          <TopicList topics={detail.visit} ordered />
        </div>
      </section>
      <EditorialQuestions title="Common questions" questions={detail.questions} />
      <section className="interior-shell related-treatments" data-reveal>
        <h2 data-reveal-item>Explore other services</h2>
        <ul>
          {services
            .filter((item) => item.slug !== slug)
            .map((item) => (
              <li key={item.slug} data-reveal-item>
                <TextLink href={'/services/' + item.slug}>{item.title}</TextLink>
              </li>
            ))}
        </ul>
      </section>
      <InteriorCTA
        title={`Explore ${service.title.toLowerCase()} booking.`}
        description="The demo opens with this service selected. Choose a sample time and see the confirmation screen."
        href={booking}
      />
    </div>
  );
}
