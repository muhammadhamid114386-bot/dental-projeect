import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ChevronRight, Plus } from 'lucide-react';
import { ButtonLink } from './ui';

export type Topic = readonly [title: string, description: string];

export function Breadcrumbs({
  current,
  parent,
}: {
  current: string;
  parent?: readonly [label: string, href: string];
}) {
  return (
    <nav className="interior-breadcrumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <ChevronRight aria-hidden="true" />
      {parent && (
        <>
          <Link href={parent[1]}>{parent[0]}</Link>
          <ChevronRight aria-hidden="true" />
        </>
      )}
      <span aria-current="page">{current}</span>
    </nav>
  );
}

export function JumpLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <a className="interior-link" href={'#' + to}>
      {children}
      <ArrowDown size={18} aria-hidden="true" />
    </a>
  );
}

export function EditorialImage({
  asset,
  alt = '',
  kind = 'photo',
  priority = false,
}: {
  asset: string;
  alt?: string;
  kind?: 'photo' | 'tooth';
  priority?: boolean;
}) {
  const tooth = kind === 'tooth';
  return (
    <div className={`editorial-image editorial-image--${kind}`}>
      <Image
        src={`/assets/lumora/${asset}.webp`}
        width={tooth ? 500 : 1200}
        height={tooth ? 500 : 900}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
      />
    </div>
  );
}

export function EditorialHero({
  current,
  title = current,
  description,
  parent,
  media,
  children,
}: {
  current: string;
  title?: string;
  description: string;
  parent?: readonly [label: string, href: string];
  media?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="editorial-hero">
      <div className={`interior-shell editorial-hero-inner${media ? ' has-media' : ''}`}>
        <div className="editorial-hero-copy">
          <Breadcrumbs current={current} parent={parent} />
          <h1>{title}</h1>
          <p>{description}</p>
          {children && <div className="interior-actions">{children}</div>}
        </div>
        {media}
      </div>
    </header>
  );
}

export function TopicList({
  topics,
  ordered = false,
}: {
  topics: readonly Topic[];
  ordered?: boolean;
}) {
  const List = ordered ? 'ol' : 'ul';
  return (
    <List className="topic-list">
      {topics.map(([title, description]) => (
        <li key={title} data-reveal-item>
          <h3>{title}</h3>
          <p>{description}</p>
        </li>
      ))}
    </List>
  );
}

export function EditorialQuestions({
  title,
  description,
  questions,
}: {
  title: string;
  description?: string;
  questions: readonly Topic[];
}) {
  return (
    <section className="interior-shell interior-section question-section" data-reveal>
      <div data-reveal-item>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      <div className="interior-questions">
        {questions.map(([question, answer]) => (
          <details key={question} data-reveal-item>
            <summary>
              {question}
              <Plus size={20} aria-hidden="true" />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function InteriorCTA({
  title,
  description,
  href = '/book',
  action = 'Try appointment booking',
}: {
  title: string;
  description: string;
  href?: string;
  action?: string;
}) {
  return (
    <section className="interior-cta interior-shell" data-reveal>
      <div data-reveal-item>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <div data-reveal-item>
        <ButtonLink href={href} variant="white">
          {action}
        </ButtonLink>
      </div>
    </section>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link className="interior-link" href={href}>
      {children}
      <ArrowRight size={18} aria-hidden="true" />
    </Link>
  );
}
