import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import {
  EditorialHero,
  EditorialImage,
  EditorialQuestions,
  InteriorCTA,
  JumpLink,
} from '@/components/Interior';
import { services } from '@/lib/content';
import { serviceDetails } from '@/lib/service-details';

export const metadata = { title: 'Our Services' };

export default function Services() {
  return (
    <div className="editorial-page">
      <EditorialHero
        current="Services"
        title="Dental care for every smile."
        description="From preventive visits to restoring a tooth, find a place to start and see what the first conversation could look like."
        media={
          <EditorialImage
            asset="clinic-featured"
            alt="Blue dental chair in the Lumora concept clinic"
            priority
          />
        }
      >
        <JumpLink to="treatments">Explore treatments</JumpLink>
      </EditorialHero>
      <section id="treatments" className="interior-shell interior-section" data-reveal>
        <div className="interior-section-heading" data-reveal-item>
          <h2>Explore our treatments</h2>
          <p>
            Each guide covers the purpose of the visit, what to expect and questions you can bring
            along.
          </p>
        </div>
        <ul className="treatment-directory">
          {services.map((service) => (
            <li key={service.slug} data-reveal-item>
              <Link href={'/services/' + service.slug}>
                <EditorialImage asset={service.image} kind="tooth" />
                <div>
                  <h3>{service.title}</h3>
                  <p className="interior-label">{serviceDetails[service.slug].category}</p>
                  <p>{service.summary}</p>
                </div>
                <span className="directory-arrow">
                  <ArrowUpRight size={21} aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="interior-band" data-reveal>
        <div className="interior-shell interior-split">
          <h2 data-reveal-item>Where should I start?</h2>
          <div data-reveal-item>
            <p>
              Start with what you’ve noticed or what you’d like to change. A consultation gives you
              room to discuss your priorities before choosing a treatment.
            </p>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- The browser opens the enclosing disclosure when it navigates to this fragment. */}
            <a className="interior-link" href="/#first-visit-heading">
              Read the first-visit guide
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
      <EditorialQuestions
        title="Choosing a service"
        questions={[
          [
            'What if I’m unsure which service fits?',
            'Start with a general consultation. You can talk through what brought you in and ask what should be assessed first.',
          ],
          [
            'Does choosing a service commit me to treatment?',
            'A consultation is an opportunity to ask about suitable options, timing and costs before making a decision.',
          ],
          [
            'How does the appointment demo work?',
            'Choose a service or general consultation and try the sample booking flow. The demo shows a thank-you message.',
          ],
        ]}
      />
      <InteriorCTA
        title="Try planning a visit."
        description="Choose a sample service and time in the appointment demo."
      />
    </div>
  );
}
