import {
  EditorialHero,
  EditorialImage,
  InteriorCTA,
  JumpLink,
  TextLink,
} from '@/components/Interior';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(
  'Fictional Patient Journeys',
  'Explore fictional patient journeys that illustrate the Lumora dental website concept. They are not real reviews or clinical outcomes.',
  '/patient-stories/',
);

const journeys = [
  {
    title: 'A gentler first visit',
    detail:
      'A visitor who feels uneasy about the chair starts by telling the team what made previous visits difficult. The first conversation covers how to pause, what the dentist would check, and how much time there is for questions.',
    asset: 'teeth-cleaning',
    slug: 'teeth-cleaning',
    link: 'Explore preventive care',
  },
  {
    title: 'Making sense of a sensitive tooth',
    detail:
      'A visitor notices that one tooth feels different when drinking something cold. They use the consultation to explain when it started, understand what the dentist checks, and discuss how each option would affect their next visit.',
    asset: 'cavity-treatment',
    slug: 'cavity-treatment',
    link: 'Explore cavity treatment',
  },
  {
    title: 'Finding an alignment option',
    detail:
      'A visitor balancing work and family wants to understand how orthodontic care could fit their routine. They ask how braces and aligners differ, what follow-ups involve, and what to expect after treatment.',
    asset: 'orthodontics',
    slug: 'orthodontics',
    link: 'Explore orthodontics',
  },
];

export default function Stories() {
  return (
    <div className="editorial-page">
      <EditorialHero
        current="Patient Stories"
        title="Every visit starts somewhere."
        description="Fictional journeys for the Lumora demo, inspired by common questions people bring to a dental visit."
        media={<EditorialImage asset="hero-tooth" kind="tooth" priority />}
      >
        <JumpLink to="journeys">Read the sample journeys</JumpLink>
      </EditorialHero>
      <section id="journeys" className="interior-shell interior-section" data-reveal>
        <div className="interior-section-heading" data-reveal-item>
          <h2>Three reasons to start a conversation</h2>
          <p>Each scenario gives you a few questions to bring to a visit of your own.</p>
        </div>
        <div className="journey-list">
          {journeys.map((journey) => (
            <article key={journey.slug} data-reveal-item>
              <EditorialImage asset={journey.asset} kind="tooth" />
              <div>
                <h3>{journey.title}</h3>
                <p>{journey.detail}</p>
                <TextLink href={'/services/' + journey.slug}>{journey.link}</TextLink>
              </div>
            </article>
          ))}
        </div>
      </section>
      <InteriorCTA
        title="What would you like to ask?"
        description="There’s room for any question, from what a visit involves to where to start."
        href="/contact"
        action="Explore the contact demo"
      />
    </div>
  );
}
