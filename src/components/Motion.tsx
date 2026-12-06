'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
export default function Motion() {
  const path = usePathname();
  const intro = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const main = document.querySelector('main');
    if (!main || !('IntersectionObserver' in window)) return;

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const seen = new WeakSet<Element>();
    let observed = new WeakSet<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        const groupIndex = new Map<Element, number>();
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          seen.add(target);
          if (
            preference.matches ||
            target.matches(':focus-within, :target') ||
            target.querySelector(':target')
          )
            continue;

          const group = target.closest('[data-reveal]') ?? target;
          const index = groupIndex.get(group) ?? 0;
          groupIndex.set(group, index + 1);
          target.setAttribute('data-reveal-delay', String(Math.min(index, 3)));
        }
      },
      { rootMargin: '0px 0px -3% 0px' },
    );

    const observeContent = () => {
      if (preference.matches) return;
      for (const target of main.querySelectorAll('[data-reveal-item]')) {
        if (seen.has(target) || observed.has(target)) continue;
        const bounds = target.getBoundingClientRect();
        if (bounds.height > 0 && bounds.top < window.innerHeight) {
          // Keep the restored viewport and content already on-screen steady.
          seen.add(target);
        } else if (bounds.height > 0) {
          observed.add(target);
          observer.observe(target);
        }
      }
    };
    const cancelMotion = () => {
      observer.disconnect();
      observed = new WeakSet<Element>();
      main.querySelectorAll('[data-reveal-delay]').forEach((target) => {
        target.removeAttribute('data-reveal-delay');
      });
    };
    const onPreferenceChange = () => {
      if (preference.matches) cancelMotion();
      else observeContent();
    };
    const endReveal = (event: AnimationEvent) => {
      if (event.animationName === 'section-arrival' && event.target instanceof Element) {
        event.target.removeAttribute('data-reveal-delay');
      }
    };
    const streamedContent = new MutationObserver((changes) => {
      // Static App Router transitions can insert a page after the layout effect.
      if (
        changes.some((change) =>
          Array.from(change.addedNodes).some(
            (node) =>
              node instanceof Element &&
              (node.matches('[data-reveal-item]') || node.querySelector('[data-reveal-item]')),
          ),
        )
      ) {
        observeContent();
      }
    });

    observeContent();
    streamedContent.observe(main, { childList: true, subtree: true });
    main.addEventListener('toggle', observeContent, true);
    preference.addEventListener('change', onPreferenceChange);
    main.addEventListener('animationend', endReveal);
    main.addEventListener('animationcancel', endReveal);
    return () => {
      cancelMotion();
      streamedContent.disconnect();
      main.removeEventListener('toggle', observeContent, true);
      preference.removeEventListener('change', onPreferenceChange);
      main.removeEventListener('animationend', endReveal);
      main.removeEventListener('animationcancel', endReveal);
    };
  }, [path]);
  useEffect(() => {
    const d = intro.current;
    if (
      path !== '/' ||
      !d ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.innerWidth < 768
    )
      return;
    let timer: ReturnType<typeof setTimeout>;
    // Defer the session marker until the effect survives StrictMode's setup/cleanup pass.
    const start = setTimeout(() => {
      try {
        if (sessionStorage.getItem('lumora-intro')) return;
        sessionStorage.setItem('lumora-intro', 'seen');
      } catch {
        return;
      }
      d.showModal();
      timer = setTimeout(() => d.close(), 5200);
    }, 0);
    return () => {
      clearTimeout(start);
      clearTimeout(timer);
      d.close();
    };
  }, [path]);
  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <dialog ref={intro} className="intro" aria-label="Welcome to Lumora">
        <div className="intro-actions">
          <a href="/book" onClick={() => intro.current?.close()}>
            Book an appointment
          </a>
          <button onClick={() => intro.current?.close()}>Skip intro</button>
        </div>
        <svg className="smile-trace" viewBox="0 0 180 60" aria-hidden="true">
          <path d="M15 12 Q90 80 165 12" fill="none" stroke="white" strokeWidth="2" />
        </svg>
        <div className="intro-word">Lumora</div>
        <Image
          src="/assets/lumora/hero-tooth.webp"
          width={420}
          height={420}
          alt=""
          className="intro-tooth"
        />
        <p>Thoughtful care. Brighter smiles.</p>
      </dialog>
    </>
  );
}
