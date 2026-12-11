'use client';

import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#selection', label: 'Programme' },
  { href: '#strands', label: 'Strands' },
  { href: '#jury', label: 'Jury' },
  { href: '#venues', label: 'Venues' },
  { href: '#submit', label: 'Submit' }
];

/** navigation: fixed top bar: wordmark, five section links, Get a pass button; hides on scroll down; full-screen phone menu */
export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  const change = (next: boolean) => {
    setOpen(next);
    if (next) window.motionKit?.wheel?.stop(); else window.motionKit?.wheel?.start();
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { change(false); toggle.current?.focus(); }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    let last = scrollY, travel = 0;
    const onScroll = () => {
      const y = scrollY, delta = y - last;
      last = y;
      if (delta && Math.sign(delta) !== Math.sign(travel)) travel = 0;
      travel += delta;
      setScrolled(y > 40);
      if (y < 120) setHidden(false);
      else if (travel > 40) setHidden(true);
      else if (travel < -40) setHidden(false);
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => removeEventListener('scroll', onScroll);
  }, []);

  const className = ['nav', open && 'is-open', scrolled && 'is-scrolled', hidden && 'is-hidden'].filter(Boolean).join(' ');

  return (
    <header id="site-nav" className={className} data-8b-section="navigation">
      <a className="nav__logo" href="#opening">Cut Short</a>
      {" "}
      <nav aria-label="Main">
        <ul className="nav__list" id="nav-list">
          {LINKS.map(link => (
            <li className="nav__item" key={link.href}>
              <a className="m-link m-text-3" href={link.href} onClick={() => change(false)}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      {" "}
      <a className="m-btn nav__cta" href="#passes">
        <span className="m-btn__label">Get a pass</span>
      </a>
      {" "}
      <button className="m-btn-2 nav__menu" type="button" aria-expanded={open} aria-controls="nav-list" ref={toggle} onClick={() => change(!open)}>
        <span className="m-btn__label" data-open-label="Close">{open ? 'Close' : 'Menu'}</span>
      </button>
    </header>
  );
}
