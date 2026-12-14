import {
  EditorialHero,
  EditorialImage,
  EditorialQuestions,
  InteriorCTA,
  JumpLink,
  TopicList,
} from '@/components/Interior';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(
  'Illustrative Care Team',
  'Meet the illustrative dental care roles in the Lumora website concept. The portrait and roles do not represent verified clinic staff.',
  '/team/',
);

export default function Team() {
  return (
    <div className="editorial-page">
      <EditorialHero
        current="Our Team"
        title="Meet the Lumora team."
        description="Meet the roles that shape a Lumora visit, from the first conversation to the care you receive in the chair."
        media={
          <figure className="editorial-figure">
            <EditorialImage
              asset="team-editorial"
              alt="Illustration of three dental care professionals in a bright clinic"
              priority
            />
            <figcaption>Illustrative portrait for the Lumora demo</figcaption>
          </figure>
        }
      >
        <JumpLink to="care-team">Explore the care team</JumpLink>
      </EditorialHero>
      <section
        id="care-team"
        className="interior-shell interior-section interior-split"
        data-reveal
      >
        <div data-reveal-item>
          <h2>Who you might meet</h2>
          <p>
            Three roles, each with a different part to play in making a visit feel clear and
            comfortable.
          </p>
        </div>
        <TopicList
          topics={[
            [
              'Your dentist',
              'Listens to what brought you in, examines your teeth and gums, and talks through findings and treatment options with you.',
            ],
            [
              'Your dental hygienist',
              'Provides preventive care and professional cleaning and helps you understand which areas may need more attention at home.',
            ],
            [
              'Your care coordinator',
              'Helps you understand the appointment steps, shares practical information and makes room for any questions you want the team to know about.',
            ],
          ]}
        />
      </section>
      <section className="interior-band" data-reveal>
        <div className="interior-shell interior-split">
          <h2 data-reveal-item>Comfort starts with a conversation.</h2>
          <p data-reveal-item>
            Let the team know what would make the visit easier for you. That could mean explaining
            each step, agreeing on a way to pause, or giving you time to ask questions before moving
            ahead.
          </p>
        </div>
      </section>
      <EditorialQuestions
        title="Before you meet the team"
        questions={[
          [
            'Who should I ask about a treatment option?',
            'Your dentist can explain which options might suit you and help you compare the timing, costs and follow-up involved.',
          ],
          [
            'Who can help with appointment details?',
            'A care coordinator can help you understand what to bring and what the visit is scheduled for.',
          ],
          [
            'Can I meet the team before choosing treatment?',
            'A consultation is a place to ask questions and get familiar with the team before deciding how to proceed.',
          ],
        ]}
      />
      <InteriorCTA
        title="See how a visit begins."
        description="Explore the clinic concept and the first steps of a Lumora visit."
        href="/about"
        action="Get to know Lumora"
      />
    </div>
  );
}
