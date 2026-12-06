import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CalendarDays,
  HeartHandshake,
  Heart,
  Leaf,
  ShieldCheck,
  UsersRound,
  MessageCircle,
  ClipboardCheck,
} from 'lucide-react';
import { ButtonLink, ToothLogo } from './ui';
import { faqs, visitSteps, type Service } from '@/lib/content';
export function Hero() {
  return (
    <section className="hero">
      <div className="hero-curve left" />
      <div className="hero-curve right" />
      <div className="hero-inner container">
        <div className="hero-word" aria-hidden="true">
          Lumora
        </div>
        <div className="hero-copy">
          <h1>
            <span>Advanced</span> <span>Dental Care</span>
          </h1>
          <p>Comprehensive, gentle and modern dental treatments for a healthier, brighter smile.</p>
          <div className="hero-buttons">
            <ButtonLink href="/book" variant="white">
              Book Appointment
            </ButtonLink>
            <a href="#home-services" className="button outline">
              Our Services
            </a>
          </div>
        </div>
        <div className="hero-sculpture">
          <div className="pedestal" />
          <Image
            className="hero-tooth"
            src="/assets/lumora/hero-tooth.webp"
            width={1000}
            height={1000}
            alt="White porcelain tooth with a dental scaler and mirror"
            priority
            sizes="(max-width: 767px) 90vw, 42vw"
          />
        </div>
        <Link className="featured-card" href="/services/teeth-cleaning">
          <Image
            src="/assets/lumora/clinic-featured.webp"
            width={160}
            height={180}
            alt="Blue and white dental room concept"
            sizes="150px"
          />
          <div>
            <span className="pill">Featured Service</span>
            <h2>Teeth Cleaning</h2>
            <p>Keep your smile healthy and fresh with professional cleaning.</p>
            <span className="round-arrow">
              <ArrowRight size={19} />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
export function TrustRibbon() {
  const items = [
    { Icon: UsersRound, title: 'Attentive Dental Care', text: 'Considered & caring' },
    { Icon: ToothLogo, title: 'Modern Technology', text: 'Thoughtfully chosen tools' },
    { Icon: Heart, title: 'Patient Focused', text: 'Comfort & trust' },
    { Icon: CalendarDays, title: 'Easy Scheduling', text: 'Request in minutes' },
  ];
  return (
    <div className="trust-ribbon container">
      {items.map(({ Icon, title, text }) => (
        <div className="trust-item" key={title}>
          <div className="icon-tile">
            <Icon />
          </div>
          <div>
            <strong>{title}</strong>
            <span>{text}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
export function AboutSection() {
  return (
    <section className="about-section container" data-reveal>
      <Image
        className="about-image"
        data-reveal-item
        src="/assets/lumora/clinic-about.webp"
        width={900}
        height={720}
        alt="Concept visual of a blue dental chair in a bright treatment room"
        sizes="(max-width: 767px) 90vw, 42vw"
      />
      <div className="about-copy">
        <span className="pill">About Us</span>
        <h2 data-reveal-item>
          A Modern Dental Clinic for the <em>Whole Family.</em>
        </h2>
        <p data-reveal-item>
          Lumora Dental Clinic is dedicated to providing personalized, high-quality dental
          treatments in a comfortable and welcoming environment. With thoughtful technology and an
          attentive team, we aim to make dental care simple and stress-free.
        </p>
        <div className="about-features" data-reveal-item>
          <div>
            <span className="icon-tile">
              <Leaf />
            </span>
            <strong>Gentle & Comfortable Care</strong>
          </div>
          <div>
            <span className="icon-tile">
              <ToothLogo />
            </span>
            <strong>Comprehensive Dental Services</strong>
          </div>
          <div>
            <span className="icon-tile">
              <UsersRound />
            </span>
            <strong>Care Built Around You</strong>
          </div>
        </div>
        <ButtonLink href="/about">Learn More About Us</ButtonLink>
      </div>
    </section>
  );
}
export function ServiceCards({ services }: { services: Service[] }) {
  return (
    <div className="service-grid">
      {services.map((s) => (
        <Link key={s.slug} className="service-card" href={'/services/' + s.slug} data-reveal-item>
          <Image
            src={'/assets/lumora/' + s.image + '.webp'}
            width={100}
            height={100}
            alt=""
            sizes="100px"
          />
          <div>
            <h3>{s.title}</h3>
            <p>{s.summary}</p>
          </div>
          <span className="round-arrow light">
            <ArrowRight size={19} />
          </span>
        </Link>
      ))}
    </div>
  );
}
export function ServicesSection({ services }: { services: Service[] }) {
  return (
    <section id="home-services" className="services-section" data-reveal>
      <svg
        className="section-wave"
        viewBox="0 0 1440 42"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 26C130-10 260 12 440 6S840 0 1050 20 1310-4 1440 8V42H0Z" fill="currentColor" />
      </svg>
      <div className="wide-container">
        <div className="section-heading" data-reveal-item>
          <span className="eyebrow ruled">Our services</span>
          <h2>
            Complete Dental Care in <em>One Place.</em>
          </h2>
          <p>From routine checkups to advanced treatments, we&apos;ve got your smile covered.</p>
        </div>
        <ServiceCards services={services} />
      </div>
    </section>
  );
}
export function WhySection() {
  return (
    <section className="why-section container" data-reveal>
      <div className="section-heading" data-reveal-item>
        <span className="eyebrow">The Lumora approach</span>
        <h2>
          Good care starts with <em>you.</em>
        </h2>
        <p>A considered approach to every conversation, every question, every visit.</p>
      </div>
      <div className="values-grid">
        {[
          [
            HeartHandshake,
            'Space to feel comfortable',
            'A welcoming approach, with time to talk about what matters to you.',
          ],
          [
            ShieldCheck,
            'Clarity at every step',
            'Understand your options and ask questions before making a decision.',
          ],
          [
            UsersRound,
            'Care that feels personal',
            'A care conversation shaped around your needs, preferences and smile.',
          ],
        ].map(([Icon, title, text]) => {
          const I = Icon as typeof HeartHandshake;
          return (
            <article key={String(title)} data-reveal-item>
              <I />
              <h3>{String(title)}</h3>
              <p>{String(text)}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
export function Experience() {
  return (
    <section className="experience container" data-reveal>
      <div data-reveal-item>
        <span className="eyebrow">A little more at ease</span>
        <h2>
          A comfortable
          <br />
          dental experience.
        </h2>
        <p>Bright spaces. Considered details. A vision for a more welcoming kind of dental care.</p>
        <ButtonLink href="/about" variant="text-button">
          Discover Lumora
        </ButtonLink>
        <small>Clinic concept visual</small>
      </div>
      <Image
        data-reveal-item
        src="/assets/lumora/clinic-featured.webp"
        width={900}
        height={650}
        alt="Concept of a light-filled blue and white dental treatment space"
        sizes="(max-width: 767px) 90vw, 55vw"
      />
    </section>
  );
}
export function VisitSteps() {
  return (
    <section className="visit-section container" data-reveal>
      <div className="section-heading" data-reveal-item>
        <span className="eyebrow">Your next step</span>
        <h2>
          Your visit, <em>made simple.</em>
        </h2>
      </div>
      <ol className="visit-steps">
        {visitSteps.map(([title, text], i) => (
          <li key={title} data-reveal-item>
            <span>{String(i + 1).padStart(2, '0')}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
export function FaqSection() {
  return (
    <section className="faq-section container" data-reveal>
      <div data-reveal-item>
        <span className="eyebrow">A little clarity</span>
        <h2>
          Questions,
          <br />
          <em>answered.</em>
        </h2>
        <p>We want your next step to feel simple.</p>
        <ButtonLink href="/contact" variant="text-button">
          Ask us a question
        </ButtonLink>
      </div>
      <div className="faq-list">
        {faqs.map(([q, a]) => (
          <details key={q} data-reveal-item>
            <summary>
              {q}
              <span aria-hidden="true">+</span>
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function FirstVisitGuide() {
  const tips = [
    {
      Icon: MessageCircle,
      title: 'Bring your questions',
      text: 'Think about what you would like to understand, from care options to the next steps.',
    },
    {
      Icon: HeartHandshake,
      title: 'Share what helps you',
      text: 'A quieter pace, a clear explanation or time to pause. Your preferences are worth discussing.',
    },
    {
      Icon: ClipboardCheck,
      title: 'Leave with a clear plan',
      text: 'Ask about the proposed approach, practical details and what to expect before deciding.',
    },
  ];
  return (
    <section
      className="first-visit-guide container"
      aria-labelledby="first-visit-heading"
      data-reveal
    >
      <div className="visit-guide-intro" data-reveal-item>
        <span className="eyebrow">Before your first visit</span>
        <h2 id="first-visit-heading">
          A little preparation.
          <br /> <em>A little more at ease.</em>
        </h2>
        <p>
          Good conversations make the next step feel easier. Here are a few useful starting points.
        </p>
        <ButtonLink href="/contact" variant="text-button">
          Explore the contact demo
        </ButtonLink>
      </div>
      <div className="visit-guide-list">
        {tips.map(({ Icon, title, text }) => (
          <article key={title} data-reveal-item>
            <Icon aria-hidden="true" />
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
