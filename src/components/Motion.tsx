'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
export default function Motion() {
  const path = usePathname(),
    intro = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const animations: Animation[] = [];
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            [e.target, ...e.target.querySelectorAll('h2,.service-card,.visit-steps li')].forEach(
              (el, i) =>
                animations.push(
                  el.animate(
                    [
                      { opacity: 0, transform: 'translateY(14px)' },
                      { opacity: 1, transform: 'translateY(0)' },
                    ],
                    {
                      duration: 650,
                      delay: Math.min(i * 60, 240),
                      easing: 'cubic-bezier(.2,.7,.2,1)',
                    },
                  ),
                ),
            );
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.08 },
    );
    const observed = new WeakSet<Element>();
    const observeSections = () =>
      document.querySelectorAll('[data-reveal]').forEach((el) => {
        if (!observed.has(el)) {
          observed.add(el);
          observer.observe(el);
        }
      });
    observeSections();
    // App Router can stream later sections after the layout effect has mounted.
    const streamedContent = new MutationObserver(observeSections);
    streamedContent.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      streamedContent.disconnect();
      animations.forEach((a) => a.cancel());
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
  );
}
