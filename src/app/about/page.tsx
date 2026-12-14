import {
  EditorialHero,
  EditorialImage,
  InteriorCTA,
  JumpLink,
  TextLink,
  TopicList,
} from '@/components/Interior';
import { developer, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(
  'About the Lumora Website Concept',
  'See the design approach and demo features behind Lumora Dental Clinic, an independent website concept by Muhammad Hamid.',
  '/about/',
);

export default function About() {
  return (
    <div className="editorial-page">
      <EditorialHero
        current="About Us"
        title="Thoughtful care. Brighter smiles."
        description="Lumora imagines modern family dentistry with a quieter space, time to ask questions, and a plan you can follow."
        media={
          <EditorialImage
            asset="clinic-about"
            alt="A blue dental chair and digital display in the Lumora concept treatment room"
            priority
          />
        }
      >
        <JumpLink to="our-approach">Discover our approach</JumpLink>
      </EditorialHero>
      <section
        id="our-approach"
        className="interior-shell interior-section interior-split"
        data-reveal
      >
        <div data-reveal-item>
          <h2>Care at your pace</h2>
          <p>Our clinic concept is built around three things a visit should make room for.</p>
        </div>
        <TopicList
          topics={[
            [
              'Time to be heard',
              'A visit starts with what brought you in. Talk through a concern, how past appointments felt, and what would help you feel comfortable today.',
            ],
            [
              'A clear view of your options',
              'Discuss what the team finds, why an option is being considered, and what you can expect from each next step.',
            ],
            [
              'A plan for the whole family',
              'From a child’s first visit to a conversation about replacing a tooth, the plan starts with the person in the chair.',
            ],
          ]}
        />
      </section>
      <section className="interior-band" data-reveal>
        <div className="interior-shell interior-image-split">
          <div data-reveal-item>
            <EditorialImage
              asset="clinic-featured"
              alt="Concept treatment suite with dental chair, light and digital imaging display"
            />
          </div>
          <div className="interior-section-heading" data-reveal-item>
            <h2>A look inside Lumora</h2>
            <p>
              The concept treatment suite pairs a bright, open room with a chairside display, so the
              team can talk through what they see with you as the visit unfolds.
            </p>
            <TextLink href="/team">Meet the roles behind your care</TextLink>
          </div>
        </div>
      </section>
      <section className="interior-shell interior-section interior-split" data-reveal>
        <h2 data-reveal-item>Your first visit</h2>
        <div data-reveal-item>
          <p>
            Start by sharing what brought you in. After an assessment, there’s time to ask
            questions, review the options and agree on a next step at a pace that works for you.
          </p>
          <TextLink href="/patient-stories">Explore sample patient journeys</TextLink>
        </div>
      </section>
      <section className="interior-band concept-explainer" aria-labelledby="concept-heading" data-reveal>
        <div className="interior-shell interior-split">
          <div data-reveal-item>
            <h2 id="concept-heading">About this concept</h2>
            <p>An independent design and development demonstration.</p>
          </div>
          <div data-reveal-item>
            <p>
              Lumora Dental Clinic is a self-directed website concept by {developer.name} for
              portfolio demonstration. It is not an official operating dental clinic website.
            </p>
            <p>
              The blue-and-white experience uses supplied concept imagery, four treatment guides,
              responsive navigation and a four-step appointment preview. Its sample times and
              fictional patient journeys show how a visitor could explore care. The forms display a
              local thank-you message; no appointment or enquiry is sent or saved.
            </p>
            <p>
              <a className="interior-link" href={developer.caseStudyUrl} rel="nofollow">
                Read the Lumora project case study
              </a>
            </p>
          </div>
        </div>
      </section>
      <InteriorCTA
        title="Find your starting point."
        description="Try a sample booking for a general consultation or a service you’d like to explore."
      />
    </div>
  );
}
