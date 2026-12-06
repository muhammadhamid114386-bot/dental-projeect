'use client';
import { useId, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { services } from '@/lib/content';
import { ButtonLink } from './ui';

const choices = [
  {
    label: 'A fresher smile',
    topics: ['Everyday oral care', 'Cleaning your teeth', 'Keeping a care routine'],
  },
  {
    label: 'Protect a tooth',
    topics: ['Understanding a concern', 'Restorative options', 'Looking after natural teeth'],
  },
  {
    label: 'Replace a missing tooth',
    topics: ['Your individual needs', 'Replacement options', 'Planning the next steps'],
  },
  {
    label: 'Explore straighter teeth',
    topics: ['Tooth alignment', 'Suitable options', 'What the process involves'],
  },
];

export default function TreatmentExplorer() {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  function moveTab(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown')
      next = (index + 1) % choices.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp')
      next = (index - 1 + choices.length) % choices.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = choices.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    buttons.current[next]?.focus();
  }

  return (
    <section className="treatment-explorer container" aria-labelledby={`${id}-heading`} data-reveal>
      <div className="explorer-heading" data-reveal-item>
        <div>
          <span className="eyebrow">Find your starting point</span>
          <h2 id={`${id}-heading`}>
            A little guidance for <em>your smile.</em>
          </h2>
        </div>
        <p>Explore what matters to you, then take a closer look at the care options.</p>
      </div>
      <div
        className="treatment-tabs"
        role="tablist"
        aria-label="Explore care by your goal"
        data-reveal-item
      >
        {choices.map((choice, index) => (
          <button
            key={choice.label}
            ref={(element) => {
              buttons.current[index] = element;
            }}
            id={`${id}-tab-${index}`}
            role="tab"
            type="button"
            aria-selected={active === index}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => moveTab(event, index)}
          >
            {choice.label}
          </button>
        ))}
      </div>
      <div className="treatment-panels" data-reveal-item>
        {services.map((service, index) => (
          <div
            key={service.slug}
            className="treatment-panel"
            role="tabpanel"
            id={`${id}-panel-${index}`}
            aria-labelledby={`${id}-tab-${index}`}
            hidden={active !== index}
            tabIndex={0}
          >
            <div className="treatment-art">
              <Image
                src={`/assets/lumora/${service.image}.webp`}
                width={320}
                height={340}
                alt={`${service.title} porcelain tooth illustration`}
                sizes="(max-width: 767px) 220px, 320px"
              />
              <span>A thoughtful next step</span>
            </div>
            <div className="treatment-copy">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <h4>Helpful to discuss</h4>
              <ul>
                {choices[index].topics.map((topic) => (
                  <li key={topic}>
                    <Check size={17} aria-hidden="true" />
                    {topic}
                  </li>
                ))}
              </ul>
              <div className="treatment-actions">
                <ButtonLink href={`/services/${service.slug}`}>Explore this treatment</ButtonLink>
                <Link className="explorer-demo-link" href={`/book?service=${service.slug}`}>
                  Try the appointment demo <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="explorer-note">
        A guide to the treatment concepts in this demo. Your individual care would be discussed with
        a dental clinician.
      </p>
    </section>
  );
}
