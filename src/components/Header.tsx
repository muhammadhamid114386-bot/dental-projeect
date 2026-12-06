'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { CalendarDays, ChevronDown, Menu, Phone, Search, X } from 'lucide-react';
import { Brand } from './ui';
import type { Service } from '@/lib/content';
const links = [
  ['Our Team', '/team'],
  ['About Us', '/about'],
  ['Patient Stories', '/patient-stories'],
  ['Contact', '/contact'],
];
function trapFocus(e: React.KeyboardEvent<HTMLDialogElement>) {
  if (e.key !== 'Tab') return;
  const nodes = [
    ...e.currentTarget.querySelectorAll<HTMLElement>(
      'a[href],button:not(:disabled),input:not(:disabled)',
    ),
  ];
  const first = nodes[0],
    last = nodes[nodes.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last?.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first?.focus();
  }
}
export default function Header({ services, phone }: { services: Service[]; phone: string }) {
  const [menu, setMenu] = useState(false),
    [search, setSearch] = useState(false),
    [query, setQuery] = useState('');
  const drawer = useRef<HTMLDialogElement>(null),
    searchDialog = useRef<HTMLDialogElement>(null),
    dropdown = useRef<HTMLDetailsElement>(null),
    dropdownInput = useRef<'pointer' | 'keyboard'>('pointer');
  useEffect(() => {
    const d = drawer.current;
    if (menu) d?.showModal();
    else d?.close();
  }, [menu]);
  useEffect(() => {
    const d = searchDialog.current;
    if (search) d?.showModal();
    else d?.close();
  }, [search]);
  useEffect(() => {
    if (menu || search) {
      const old = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = old;
      };
    }
  }, [menu, search]);
  useEffect(() => {
    const close = (e: PointerEvent) => {
      if (dropdown.current && !dropdown.current.contains(e.target as Node))
        dropdown.current.open = false;
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && dropdown.current?.open) {
        dropdown.current.open = false;
        if (dropdown.current.contains(document.activeElement))
          dropdown.current.querySelector('summary')?.focus();
      }
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', escape);
    };
  }, []);
  const destinations = [
    ...services.map((s) => [s.title, '/services/' + s.slug]),
    ...links,
    ['Book Appointment', '/book'],
    ['All Services', '/services'],
  ];
  return (
    <>
      <header className="header">
        <Brand />
        <div className="nav-divider" />
        <nav className="desktop-nav" aria-label="Main navigation">
          <details
            ref={dropdown}
            className="service-dropdown"
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse' && window.matchMedia('(hover: hover)').matches) {
                dropdownInput.current = 'pointer';
                if (dropdown.current) dropdown.current.open = true;
              }
            }}
            onPointerLeave={(e) => {
              if (
                e.pointerType === 'mouse' &&
                dropdownInput.current === 'pointer' &&
                dropdown.current
              )
                dropdown.current.open = false;
            }}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null) && dropdown.current)
                dropdown.current.open = false;
            }}
            onKeyDown={(e) => {
              dropdownInput.current = 'keyboard';
              if (e.key === 'Escape' && dropdown.current) {
                e.preventDefault();
                dropdown.current.open = false;
                dropdown.current.querySelector('summary')?.focus();
              }
              if (
                e.key === 'ArrowDown' &&
                e.target instanceof HTMLElement &&
                e.target.tagName === 'SUMMARY'
              ) {
                e.preventDefault();
                if (dropdown.current) {
                  dropdown.current.open = true;
                  dropdown.current.querySelector<HTMLAnchorElement>('.dropdown-links a')?.focus();
                }
              }
            }}
          >
            <summary
              onClick={(e) => {
                if (
                  e.detail > 0 &&
                  window.matchMedia('(hover: hover) and (pointer: fine)').matches
                ) {
                  e.preventDefault();
                  if (dropdown.current) dropdown.current.open = true;
                }
              }}
            >
              Services <ChevronDown size={14} />
            </summary>
            <div className="dropdown-links">
              <Link
                href="/services"
                onClick={() => {
                  if (dropdown.current) dropdown.current.open = false;
                }}
              >
                All services
              </Link>
              {services.map((s) => (
                <Link
                  key={s.slug}
                  href={'/services/' + s.slug}
                  onClick={() => {
                    if (dropdown.current) dropdown.current.open = false;
                  }}
                >
                  {s.title}
                </Link>
              ))}
            </div>
          </details>
          {links.map(([title, href]) => (
            <Link key={href} href={href}>
              {title}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="icon-button search-trigger"
            onClick={() => setSearch(true)}
            aria-label="Search website"
          >
            <Search size={20} />
          </button>
          {phone && (
            <a
              className="icon-button"
              href={'tel:' + phone.replace(/[^+\d]/g, '')}
              aria-label="Call the clinic"
            >
              <Phone size={19} />
            </a>
          )}
          <Link className="button header-book" href="/book" aria-label="Book Appointment">
            <CalendarDays size={19} />
            <span className="header-book-full">Book Appointment</span>
            <span className="header-book-short">Book</span>
          </Link>
          <button
            className="icon-button menu-trigger"
            onClick={() => setMenu(true)}
            aria-label="Open menu"
            aria-expanded={menu}
          >
            <Menu />
          </button>
        </div>
      </header>
      <dialog
        ref={drawer}
        className="mobile-dialog"
        aria-label="Menu"
        onKeyDown={trapFocus}
        onCancel={() => setMenu(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setMenu(false);
        }}
      >
        <div className="dialog-top">
          <Brand />
          <button className="icon-button" aria-label="Close menu" onClick={() => setMenu(false)}>
            <X />
          </button>
        </div>
        <nav aria-label="Mobile navigation">
          {[['Services', '/services'], ...links, ['Book Appointment', '/book']].map(
            ([title, href]) => (
              <Link key={href} href={href} onClick={() => setMenu(false)}>
                {title}
              </Link>
            ),
          )}
        </nav>
      </dialog>
      <dialog
        ref={searchDialog}
        className="search-dialog"
        aria-label="Site search"
        onKeyDown={trapFocus}
        onCancel={() => setSearch(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setSearch(false);
        }}
      >
        <div className="dialog-top">
          <h2>Find your way</h2>
          <button
            className="icon-button"
            aria-label="Close search"
            onClick={() => setSearch(false)}
          >
            <X />
          </button>
        </div>
        <label htmlFor="site-search">Search services and pages</label>
        <input
          id="site-search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Try teeth cleaning…"
        />
        <div className="search-results">
          {destinations
            .filter(([title]) => title.toLowerCase().includes(query.toLowerCase()))
            .map(([title, href]) => (
              <Link key={href} href={href} onClick={() => setSearch(false)}>
                {title}
              </Link>
            ))}
          {!destinations.some(([title]) => title.toLowerCase().includes(query.toLowerCase())) && (
            <p>No results. Try a treatment name.</p>
          )}
        </div>
      </dialog>
    </>
  );
}
