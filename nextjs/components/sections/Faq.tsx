import type { CSSProperties } from 'react';

/** faq: five questions in native details elements */
export default function Faq() {
  return (
    <section id="faq" className="fq wrap" data-8b-section="faq">
      <h2 className="fq__title m-text-4" style={{ '--len': "9" } as CSSProperties} data-8b-motion="cut" data-8b-enter="90%">Questions</h2>
      <div className="fq__body">
        <p className="fq__note m-text-3">[Before you come]</p>
        <div className="fq__list" data-8b-items=":scope > .fq__item">
          <details className="fq__item ruled" data-8b-motion="rule" data-8b-enter="95%">
            <summary className="fq__q">
              <span className="m-text-6">Are the screenings accessible?</span>
            </summary>
            <p className="fq__a m-text">All three venues have step-free access and hearing loops. Every programme has one captioned screening, and the Thursday matinees are relaxed screenings with the lights half up.</p>
          </details>
          <details className="fq__item ruled" data-8b-motion="rule" data-8b-enter="95%">
            <summary className="fq__q">
              <span className="m-text-6">Is there an age limit?</span>
            </summary>
            <p className="fq__a m-text">Most programmes are for 15 and over. After Dark is 18 and over, and Sunday morning Animation is open to anyone aged eight or older.</p>
          </details>
          <details className="fq__item ruled" data-8b-motion="rule" data-8b-enter="95%">
            <summary className="fq__q">
              <span className="m-text-6">Are films subtitled?</span>
            </summary>
            <p className="fq__a m-text">Every film not in English has English subtitles. Captioned screenings are marked in the printed programme and on each ticket.</p>
          </details>
          <details className="fq__item ruled" data-8b-motion="rule" data-8b-enter="95%">
            <summary className="fq__q">
              <span className="m-text-6">Can I get a refund?</span>
            </summary>
            <p className="fq__a m-text">Passes can be refunded until 1 November. Day tickets can be moved to another day up to an hour before the first screening.</p>
          </details>
          <details className="fq__item ruled" data-8b-motion="rule" data-8b-enter="95%">
            <summary className="fq__q">
              <span className="m-text-6">Will the filmmakers be there?</span>
            </summary>
            <p className="fq__a m-text">Most screenings end with a short conversation with the people who made the films, and the festival bar at Trongate is where everyone ends up afterwards.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
