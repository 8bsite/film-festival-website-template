'use client';

import { Fragment, useState,type CSSProperties } from 'react';

type Tier = 'standard' | 'concession';

const TIERS: { tier: Tier; label: string }[] = [
  { tier: 'standard', label: 'Standard' },
  { tier: 'concession', label: 'Concession' }
];

const TICKETS = [
  {
    span: '[All seven nights]',
    title: 'Festival pass',
    included: [
      'Every screening in all three venues',
      'Opening and closing nights',
      'A seat held until five minutes before each film',
      'The printed festival catalogue'
    ],
    price: { standard: '£68', concession: '£45' },
    href: 'mailto:boxoffice@cutshort.example?subject=Festival%20pass',
    cta: 'Buy a festival pass'
  },
  {
    span: '[Any one day]',
    title: 'Day ticket',
    included: [
      'Every screening on the day you choose',
      'All three venues, first come first seated',
      'Late entry to the festival bar'
    ],
    price: { standard: '£16', concession: '£11' },
    href: 'mailto:boxoffice@cutshort.example?subject=Day%20ticket',
    cta: 'Buy a day ticket'
  }
];

/** passes: two ticket cards (Festival pass, Day ticket) with a Standard and Concession price switch (animation: scene:passes) */
export default function PassesSection() {
  const [tier, setTier] = useState<Tier>('standard');
  return (
    <section id="passes" className="ps wrap" data-8b-section="passes">
      <div className="ps__head">
        <h2 className="ps__title m-text-4" style={{ '--len': "6" } as CSSProperties} data-8b-motion="cut" data-8b-enter="90%">Passes</h2>
        <div className="ps__side">
          <p className="ps__lead m-text">Concessions for students, under-25s, over-65s, job seekers and carers. No booking fees, ever.</p>
          <div className="ps__switch" role="group" aria-label="Price type">
            {TIERS.map((item, index) => (
              <Fragment key={item.tier}>
                {index > 0 && " "}
                <button className="m-btn-2" type="button" aria-pressed={tier === item.tier} data-tier={item.tier} onClick={() => setTier(item.tier)}>
                  <span className="m-btn__label">{item.label}</span>
                </button>
              </Fragment>
            ))}
          </div>
        </div>
      </div>
      <ul className="ps__list" data-8b-items=":scope > .ps__ticket">
        {TICKETS.map(ticket => (
          <li className="ps__ticket" key={ticket.title}>
            <div className="ps__body m-surface">
              <p className="ps__span m-text-3">{ticket.span}</p>
              <h3 className="m-text-6">{ticket.title}</h3>
              <ul className="ps__incl m-text">
                {ticket.included.map(line => <li key={line}>{line}</li>)}
              </ul>
            </div>
            <div className="ps__stub m-surface">
              <p className="ps__price">
                {TIERS.map(item => (
                  <span key={item.tier} data-tier={item.tier} hidden={tier !== item.tier}>{ticket.price[item.tier]}</span>
                ))}
              </p>
              {" "}
              <a data-8b-placeholder="email" className="m-btn" href={ticket.href}>
                <span className="m-btn__label">{ticket.cta}</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
