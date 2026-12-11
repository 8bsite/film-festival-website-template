import type { CSSProperties } from 'react';

/** contact: a panel with four contact lines: tickets, submissions, press and partners, office (all placeholders) */
export default function Contact() {
  return (
    <section id="contact" className="ct wrap" data-8b-section="contact">
      <div className="ct__panel m-surface" data-8b-motion="gate">
        <h2 className="ct__title m-text-4" style={{ '--len': "11" } as CSSProperties} data-8b-motion="cut" data-8b-enter="90%">Write to us</h2>
        <div className="ct__grid">
          <p className="ct__line m-text-2">Got something short to say? We read everything, usually within two days.</p>
          <dl className="ct__list">
            <div>
              <dt className="m-text-3">Tickets</dt>
              <dd>
                <a data-8b-placeholder="email" className="m-link" href="mailto:boxoffice@cutshort.example">boxoffice@cutshort.example</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-3">Submissions</dt>
              <dd>
                <a data-8b-placeholder="email" className="m-link" href="mailto:films@cutshort.example">films@cutshort.example</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-3">Press and partners</dt>
              <dd>
                <a data-8b-placeholder="email" className="m-link" href="mailto:press@cutshort.example">press@cutshort.example</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-3">Office</dt>
              <dd className="m-text">1 Example Street, Glasgow G1 0ZZ<br /><a data-8b-placeholder="phone" className="m-link" href="tel:+441410000000">+44 141 000 0000</a></dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
